import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import docgen from 'react-docgen-typescript';
import { Application } from 'typedoc';

const APP_ROOT = fileURLToPath(new URL('..', import.meta.url));
const REPO_ROOT = path.resolve(APP_ROOT, '../..');
const OUTPUT_DIRECTORY = path.join(APP_ROOT, 'generated');
const RAW_OUTPUT_DIRECTORY = path.join(OUTPUT_DIRECTORY, 'typedoc');
const PACKAGE_INPUTS = {
  components: 'react-components',
  hooks: 'react-hooks',
  icons: 'icons',
  utils: 'utils'
};
const INHERITED_PROPS = new Set([
  'aria-label',
  'aria-labelledby',
  'children',
  'className',
  'disabled',
  'href',
  'id',
  'name',
  'onClick',
  'ref',
  'role',
  'style',
  'tabIndex',
  'title',
  'type',
  'value'
]);

function getSummary(comment) {
  return (comment?.summary ?? [])
    .map(part => part.text)
    .join('')
    .trim();
}

function serializeType(type) {
  if (!type) {
    return 'unknown';
  }
  if (type.name && type.type === 'intrinsic') {
    return type.name;
  }
  if (type.type === 'literal') {
    return typeof type.value === 'string' ? JSON.stringify(type.value) : String(type.value);
  }
  if (type.type === 'reference') {
    const argumentsText = (type.typeArguments ?? []).map(serializeType).join(', ');
    return `${type.name ?? 'unknown'}${argumentsText ? `<${argumentsText}>` : ''}`;
  }
  if (type.type === 'union' || type.type === 'intersection') {
    const separator = type.type === 'union' ? ' | ' : ' & ';
    return (type.types ?? []).map(serializeType).join(separator);
  }
  if (type.type === 'array') {
    return `${serializeType(type.elementType)}[]`;
  }
  if (type.type === 'tuple') {
    return `[${(type.elements ?? []).map(serializeType).join(', ')}]`;
  }
  if (type.type === 'typeOperator') {
    return `${type.operator} ${serializeType(type.target)}`;
  }
  if (type.type === 'query') {
    return `typeof ${type.queryType?.name ?? 'unknown'}`;
  }
  if (type.type === 'reflection') {
    const signatures = type.declaration?.signatures ?? [];
    return signatures.length > 0 ? serializeSignatureType(signatures[0]) : '{ ... }';
  }
  return type.name ?? type.type ?? 'unknown';
}

function serializeSignatureType(signature) {
  const parameters = (signature.parameters ?? [])
    .map(parameter => `${parameter.name}: ${serializeType(parameter.type)}`)
    .join(', ');
  return `(${parameters}) => ${serializeType(signature.type)}`;
}

function getProperties(reflection, reflectionsById) {
  const targetId = typeof reflection?.type?.target === 'number' ? reflection.type.target : null;
  const referencedReflection = targetId === null ? null : reflectionsById.get(targetId);

  return (referencedReflection?.children ?? []).map(property => ({
    name: property.name,
    type: serializeType(property.type),
    required: !property.flags?.isOptional,
    description: getSummary(property.comment),
    defaultValue: null
  }));
}

function serializeSignature(signature, reflectionsById) {
  return {
    name: signature.name,
    description: getSummary(signature.comment),
    parameters: (signature.parameters ?? []).map(parameter => ({
      name: parameter.name === '__namedParameters' ? 'props' : parameter.name,
      type: serializeType(parameter.type),
      description: getSummary(parameter.comment),
      properties: getProperties(parameter, reflectionsById)
    })),
    returnType: serializeType(signature.type)
  };
}

function getSource(reflection) {
  const source = reflection?.sources?.[0];
  return source ? { file: source.fileName, line: source.line } : null;
}

function normalizeReflection(reflection, reflectionsById, componentDocsByName) {
  const componentDoc = componentDocsByName.get(reflection.name);
  const members = (reflection.children ?? [])
    .filter(member => member.name !== 'displayName' && member.signatures?.length)
    .map(member => {
      const compoundDoc = componentDocsByName.get(`${reflection.name}.${member.name}`);

      return {
        name: member.name,
        description: compoundDoc?.description || getSummary(member.signatures[0]?.comment),
        signatures: member.signatures.map(signature =>
          serializeSignature(signature, reflectionsById)
        ),
        props: compoundDoc?.props ?? [],
        source: getSource(member)
      };
    });

  return {
    name: reflection.name,
    description:
      componentDoc?.description ||
      getSummary(reflection.signatures?.[0]?.comment) ||
      getSummary(reflection.comment),
    signatures: (reflection.signatures ?? []).map(signature =>
      serializeSignature(signature, reflectionsById)
    ),
    members,
    props: componentDoc?.props ?? [],
    source: getSource(reflection)
  };
}

async function findComponentFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async entry => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        return findComponentFiles(entryPath);
      }
      const isComponent =
        entry.name.endsWith('.tsx') &&
        !entry.name.endsWith('.stories.tsx') &&
        !entry.name.endsWith('.test.tsx') &&
        entry.name !== 'index.tsx';
      return isComponent ? [entryPath] : [];
    })
  );

  return nestedFiles.flat();
}

function isInheritedComponentProp(prop) {
  return (
    prop.declarations?.some(declaration => declaration.fileName.includes('node_modules')) ??
    prop.parent?.fileName.includes('node_modules') ??
    false
  );
}

function normalizeComponentProp(prop) {
  return {
    name: prop.name,
    type: prop.type.name,
    required: prop.required,
    description: prop.description,
    defaultValue: prop.defaultValue?.value ?? null,
    isInherited: isInheritedComponentProp(prop)
  };
}

function getComponentDocs(packageSlug, packageRoot) {
  if (packageSlug !== 'components' && packageSlug !== 'icons') {
    return Promise.resolve([]);
  }

  const sourceDirectory =
    packageSlug === 'icons'
      ? path.join(packageRoot, 'src', 'Icon.tsx')
      : path.join(packageRoot, 'src', 'components');
  const parser = docgen.withCustomConfig(path.join(packageRoot, 'tsconfig.json'), {
    savePropValueAsString: true
  });

  if (packageSlug === 'icons') {
    return Promise.resolve(parser.parse(sourceDirectory));
  }

  return findComponentFiles(sourceDirectory).then(files => parser.parse(files));
}

async function generatePackageApi(packageSlug, packageDirectory) {
  const packageRoot = path.join(REPO_ROOT, 'packages', packageDirectory);
  const application = await Application.bootstrapWithPlugins({
    entryPoints: [path.join(packageRoot, 'src', 'index.ts')],
    tsconfig: path.join(packageRoot, 'tsconfig.json'),
    excludeExternals: true,
    excludePrivate: true,
    excludeProtected: true
  });
  const project = await application.convert();

  if (!project) {
    throw new Error(`TypeDoc could not convert ${packageSlug}`);
  }

  const rawOutputPath = path.join(RAW_OUTPUT_DIRECTORY, `${packageSlug}.json`);
  await application.generateJson(project, rawOutputPath);
  const rawProject = JSON.parse(await readFile(rawOutputPath, 'utf8'));
  const reflections = rawProject.children ?? [];
  const reflectionsById = new Map(reflections.map(reflection => [reflection.id, reflection]));
  const publicNames = new Set(reflections.map(reflection => reflection.name));
  const componentDocs = await getComponentDocs(packageSlug, packageRoot);
  const componentDocsByName = new Map(
    componentDocs
      .filter(document => {
        const parentName = document.displayName.split('.')[0];
        return publicNames.has(parentName);
      })
      .map(document => [
        document.displayName,
        {
          description: document.description,
          props: Object.values(document.props)
            .filter(prop => !isInheritedComponentProp(prop) || INHERITED_PROPS.has(prop.name))
            .map(normalizeComponentProp)
        }
      ])
  );

  return Object.fromEntries(
    reflections.map(reflection => [
      reflection.name,
      normalizeReflection(reflection, reflectionsById, componentDocsByName)
    ])
  );
}

await mkdir(RAW_OUTPUT_DIRECTORY, { recursive: true });
const requestedPackages = process.env.DOCS_PACKAGE
  ? [process.env.DOCS_PACKAGE]
  : Object.keys(PACKAGE_INPUTS);
const packages = {};

// Sequential conversion keeps failures attributable to one package and bounds TypeScript program memory.
for (const packageSlug of requestedPackages) {
  const packageDirectory = PACKAGE_INPUTS[packageSlug];
  if (!packageDirectory) {
    throw new Error(`Unknown documentation package: ${packageSlug}`);
  }
  packages[packageSlug] = await generatePackageApi(packageSlug, packageDirectory);
}

if (!process.env.DOCS_PACKAGE) {
  await writeFile(
    path.join(OUTPUT_DIRECTORY, 'api.json'),
    `${JSON.stringify({ packages }, null, 2)}\n`
  );
}
