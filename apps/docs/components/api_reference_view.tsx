import { MntHeading, MntParagraph } from '@mountain-ui/react-components';

import type { IApiReference, IApiSignature } from '../lib/api_reference';
import { ApiPropertyTable } from './api_property_table';
import { CodeBlock } from './code_block';

interface IApiReferenceViewProps {
  reference: IApiReference;
}

function formatSignature(signature: IApiSignature): string {
  const parameters = signature.parameters
    .map(parameter => `${parameter.name}: ${parameter.type}`)
    .join(', ');

  return `${signature.name}(${parameters}): ${signature.returnType}`;
}

interface ISignatureDetailsProps {
  signature: IApiSignature;
}

function SignatureDetails({ signature }: ISignatureDetailsProps) {
  return (
    <div className='docs-api-signature'>
      <CodeBlock syntax='tsx' ariaLabel={`${signature.name} signature`}>
        {formatSignature(signature)}
      </CodeBlock>
      {Boolean(signature.description) && <MntParagraph>{signature.description}</MntParagraph>}
      {signature.parameters.map(parameter => (
        <div key={parameter.name}>
          {Boolean(parameter.description) && (
            <MntParagraph>
              <strong>{parameter.name}:</strong> {parameter.description}
            </MntParagraph>
          )}
          {parameter.properties.length > 0 && (
            <ApiPropertyTable
              caption={`${parameter.name} options`}
              properties={parameter.properties}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/** Displays generated signatures, props, options, and compound members. */
export function ApiReferenceView({ reference }: IApiReferenceViewProps) {
  const ownProps = reference.props.filter(property => !property.isInherited);
  const inheritedProps = reference.props.filter(property => property.isInherited);

  return (
    <div className='docs-api-reference' data-testid='api-reference'>
      {Boolean(reference.description) && <MntParagraph>{reference.description}</MntParagraph>}

      {reference.signatures.map(signature => (
        <SignatureDetails key={`${signature.name}-${signature.returnType}`} signature={signature} />
      ))}

      {ownProps.length > 0 && (
        <section>
          <MntHeading variant='h2'>Props</MntHeading>
          <ApiPropertyTable caption={`${reference.name} props`} properties={ownProps} />
        </section>
      )}

      {inheritedProps.length > 0 && (
        <section>
          <MntHeading variant='h2'>Inherited DOM props</MntHeading>
          <ApiPropertyTable
            caption={`${reference.name} inherited props`}
            properties={inheritedProps}
          />
        </section>
      )}

      {reference.members.map(member => (
        <section key={member.name}>
          <MntHeading variant='h2'>{`${reference.name}.${member.name}`}</MntHeading>
          {Boolean(member.description) && <MntParagraph>{member.description}</MntParagraph>}
          {member.signatures.map(signature => (
            <SignatureDetails key={signature.name} signature={signature} />
          ))}
          {member.props.length > 0 && (
            <ApiPropertyTable
              caption={`${reference.name}.${member.name} props`}
              properties={member.props}
            />
          )}
        </section>
      ))}

      {Boolean(reference.source) && (
        <p className='docs-source-location'>
          Source: {reference.source.file}:{reference.source.line}
        </p>
      )}
    </div>
  );
}
