import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

import { AppShellExample } from './examples/app_shell_example';
import { ModalExample } from './examples/modal_example';

/** Public component documentation aggregated into the central docs registry. */
export const COMPONENT_DOCS_MANIFEST: IPackageDocsManifest = {
  package: 'components',
  entries: [
    {
      slug: 'accordion',
      title: 'Accordion',
      apiName: 'MntAccordion',
      kind: 'component',
      summary: 'Collapsible content panels with animated height transitions.',
      useCases: ['expandable-sections'],
      related: [],
      examples: []
    },
    {
      slug: 'alert',
      title: 'Alert',
      apiName: 'MntAlert',
      kind: 'component',
      summary: 'Callout box with info, success, warning, or danger severity.',
      useCases: ['notifications', 'status-messages'],
      related: [],
      examples: []
    },
    {
      slug: 'app-shell',
      title: 'AppShell',
      apiName: 'MntAppShell',
      kind: 'component',
      summary: 'Application layout with header, navigation, main content, footer, and a skip link.',
      useCases: ['application-navigation'],
      related: ['components/modal'],
      examples: [
        {
          slug: 'application-shell',
          title: 'Application shell',
          description: 'Compose navigation, header, footer, and scrolling content in one layout.',
          sourcePath: 'packages/react-components/docs/examples/app_shell_example.tsx',
          component: AppShellExample
        }
      ]
    },
    {
      slug: 'breadcrumbs',
      title: 'Breadcrumbs',
      apiName: 'MntBreadcrumbs',
      kind: 'component',
      summary: 'Hierarchical navigation trails showing the current location.',
      useCases: ['site-navigation'],
      related: [],
      examples: []
    },
    {
      slug: 'button',
      title: 'Button',
      apiName: 'MntButton',
      kind: 'component',
      summary: 'Action trigger with solid, shade, outline, gradient, link, and text variants.',
      useCases: ['primary-actions'],
      related: [],
      examples: []
    },
    {
      slug: 'checkbox',
      title: 'Checkbox',
      apiName: 'MntCheckbox',
      kind: 'component',
      summary: 'Boolean input with indeterminate state and accessible labeling.',
      useCases: ['form-selection'],
      related: [],
      examples: []
    },
    {
      slug: 'code',
      title: 'Code',
      apiName: 'MntCode',
      kind: 'component',
      summary: 'Inline code formatting with theme-aware colors.',
      useCases: ['code-snippets'],
      related: [],
      examples: []
    },
    {
      slug: 'code-block',
      title: 'CodeBlock',
      apiName: 'MntCodeBlock',
      kind: 'component',
      summary: 'Syntax-highlighted code blocks with line numbers and copy support.',
      useCases: ['documentation-examples'],
      related: [],
      examples: []
    },
    {
      slug: 'confirm-dialog',
      title: 'ConfirmDialog',
      apiName: 'MntConfirmDialog',
      kind: 'component',
      summary: 'Modal confirmation with destructive and cancel actions.',
      useCases: ['destructive-actions'],
      related: ['components/modal'],
      examples: []
    },
    {
      slug: 'container',
      title: 'Container',
      apiName: 'MntContainer',
      kind: 'component',
      summary: 'Centered content wrapper with configurable max-width.',
      useCases: ['layout-constraint'],
      related: [],
      examples: []
    },
    {
      slug: 'description-list',
      title: 'DescriptionList',
      apiName: 'MntDescriptionList',
      kind: 'component',
      summary: 'Term and definition pairs for metadata and property listings.',
      useCases: ['metadata-display'],
      related: [],
      examples: []
    },
    {
      slug: 'empty-state',
      title: 'EmptyState',
      apiName: 'MntEmptyState',
      kind: 'component',
      summary: 'Placeholder UI shown when no content is available.',
      useCases: ['no-results'],
      related: [],
      examples: []
    },
    {
      slug: 'field',
      title: 'Field',
      apiName: 'MntField',
      kind: 'component',
      summary: 'Form field wrapper with label, caption, and error messaging.',
      useCases: ['form-layout'],
      related: [],
      examples: []
    },
    {
      slug: 'grid',
      title: 'Grid',
      apiName: 'MntGrid',
      kind: 'component',
      summary: 'CSS Grid-based layout with configurable columns and alignment.',
      useCases: ['page-layout'],
      related: [],
      examples: []
    },
    {
      slug: 'heading',
      title: 'Heading',
      apiName: 'MntHeading',
      kind: 'component',
      summary: 'Section headings at levels h1 through h6 with responsive sizing.',
      useCases: ['page-titles'],
      related: [],
      examples: []
    },
    {
      slug: 'input',
      title: 'Input',
      apiName: 'MntInput',
      kind: 'component',
      summary: 'Text input with status variants and accessible labeling.',
      useCases: ['text-entry'],
      related: [],
      examples: []
    },
    {
      slug: 'list',
      title: 'List',
      apiName: 'MntList',
      kind: 'component',
      summary: 'Semantic ordered and unordered lists with item components.',
      useCases: ['itemized-content'],
      related: [],
      examples: []
    },
    {
      slug: 'log-view',
      title: 'LogView',
      apiName: 'MntLogView',
      kind: 'component',
      summary: 'Scrollable log stream with follow and timed append behavior.',
      useCases: ['streaming-logs'],
      related: [],
      examples: []
    },
    {
      slug: 'modal',
      title: 'Modal',
      apiName: 'MntModal',
      kind: 'component',
      summary: 'Controlled native dialog with accessible naming and keyboard-friendly dismissal.',
      useCases: ['focused-interaction'],
      related: ['components/app-shell'],
      examples: [
        {
          slug: 'controlled-modal',
          title: 'Controlled modal',
          description: 'Drive the dialog with useBoolean and the public Modal component.',
          sourcePath: 'packages/react-components/docs/examples/modal_example.tsx',
          component: ModalExample
        }
      ]
    },
    {
      slug: 'paragraph',
      title: 'Paragraph',
      apiName: 'MntParagraph',
      kind: 'component',
      summary: 'Body text with responsive sizing and theme-aware colors.',
      useCases: ['body-copy'],
      related: [],
      examples: []
    },
    {
      slug: 'range-input',
      title: 'RangeInput',
      apiName: 'MntRangeInput',
      kind: 'component',
      summary: 'Slider input with thumb, track, and value display.',
      useCases: ['numeric-selection'],
      related: [],
      examples: []
    },
    {
      slug: 'select',
      title: 'Select',
      apiName: 'MntSelect',
      kind: 'component',
      summary: 'Native select dropdown with single and multiple selection.',
      useCases: ['single-choice'],
      related: [],
      examples: []
    },
    {
      slug: 'spinner',
      title: 'Spinner',
      apiName: 'MntSpinner',
      kind: 'component',
      summary: 'Loading indicator for asynchronous operations.',
      useCases: ['loading-states'],
      related: [],
      examples: []
    },
    {
      slug: 'table',
      title: 'Table',
      apiName: 'MntTable',
      kind: 'component',
      summary: 'Semantic data table with captions, alignment, and busy states.',
      useCases: ['data-display'],
      related: [],
      examples: []
    },
    {
      slug: 'tag',
      title: 'Tag',
      apiName: 'MntTag',
      kind: 'component',
      summary: 'Small label for status, category, or metadata.',
      useCases: ['status-labels'],
      related: [],
      examples: []
    },
    {
      slug: 'text',
      title: 'Text',
      apiName: 'MntText',
      kind: 'component',
      summary: 'Inline text with bold, underline, truncate, and gradient options.',
      useCases: ['inline-copy'],
      related: [],
      examples: []
    },
    {
      slug: 'textarea',
      title: 'Textarea',
      apiName: 'MntTextarea',
      kind: 'component',
      summary: 'Multi-line text input with status variants and accessible labeling.',
      useCases: ['long-form-entry'],
      related: [],
      examples: []
    },
    {
      slug: 'toast',
      title: 'Toast',
      apiName: 'MntToastProvider',
      kind: 'component',
      summary: 'Timed notifications with four color variants and sticky behavior.',
      useCases: ['notifications'],
      related: [],
      examples: []
    },
    {
      slug: 'visually-hidden',
      title: 'VisuallyHidden',
      apiName: 'MntVisuallyHidden',
      kind: 'component',
      summary: 'Content hidden visually but available to assistive technologies.',
      useCases: ['screen-reader-only'],
      related: [],
      examples: []
    }
  ]
};
