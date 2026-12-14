import type { IPackageDocsManifest } from '@mountain-ui/docs-manifest';

import { AccordionExample } from './examples/accordion_example';
import { AlertExample } from './examples/alert_example';
import { AppShellExample } from './examples/app_shell_example';
import { BreadcrumbsExample } from './examples/breadcrumbs_example';
import { BoxExample } from './examples/box_example';
import { ButtonExample } from './examples/button_example';
import { CheckboxExample } from './examples/checkbox_example';
import { CodeExample } from './examples/code_example';
import { CodeBlockExample } from './examples/code_block_example';
import { ConfirmDialogExample } from './examples/confirm_dialog_example';
import { ContainerExample } from './examples/container_example';
import { DescriptionListExample } from './examples/description_list_example';
import { EmptyStateExample } from './examples/empty_state_example';
import { FieldExample } from './examples/field_example';
import { GridExample } from './examples/grid_example';
import { HeadingExample } from './examples/heading_example';
import { InputExample } from './examples/input_example';
import { ListExample } from './examples/list_example';
import { LogViewExample } from './examples/log_view_example';
import { ModalExample } from './examples/modal_example';
import { ParagraphExample } from './examples/paragraph_example';
import { SelectExample } from './examples/select_example';
import { SpinnerExample } from './examples/spinner_example';
import { TagExample } from './examples/tag_example';
import { TextExample } from './examples/text_example';
import { TextareaExample } from './examples/textarea_example';
import { ToastExample } from './examples/toast_example';
import { VisuallyHiddenExample } from './examples/visually_hidden_example';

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
      examples: [
        {
          slug: 'accordion',
          title: 'Accordion',
          description: 'Collapsible content panels with animated height transitions.',
          sourcePath: 'packages/react-components/docs/examples/accordion_example.tsx',
          component: AccordionExample
        }
      ]
    },
    {
      slug: 'alert',
      title: 'Alert',
      apiName: 'MntAlert',
      kind: 'component',
      summary: 'Callout box with info, success, warning, or danger severity.',
      useCases: ['notifications', 'status-messages'],
      related: [],
      examples: [
        {
          slug: 'alert',
          title: 'Alert',
          description: 'Severity-colored callout boxes for informational and status messages.',
          sourcePath: 'packages/react-components/docs/examples/alert_example.tsx',
          component: AlertExample
        }
      ]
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
      examples: [
        {
          slug: 'breadcrumbs',
          title: 'Breadcrumbs',
          description: 'Hierarchical navigation trails showing the current location.',
          sourcePath: 'packages/react-components/docs/examples/breadcrumbs_example.tsx',
          component: BreadcrumbsExample
        }
      ]
    },
    {
      slug: 'box',
      title: 'Box',
      apiName: 'MntBox',
      kind: 'component',
      summary: 'Generic layout container with flexible styling.',
      useCases: ['layout-wrapper'],
      related: [],
      examples: [
        {
          slug: 'box',
          title: 'Box',
          description: 'Generic layout container with flexible styling.',
          sourcePath: 'packages/react-components/docs/examples/box_example.tsx',
          component: BoxExample
        }
      ]
    },
    {
      slug: 'button',
      title: 'Button',
      apiName: 'MntButton',
      kind: 'component',
      summary: 'Action trigger with solid, shade, outline, gradient, link, and text variants.',
      useCases: ['primary-actions'],
      related: [],
      examples: [
        {
          slug: 'button',
          title: 'Button',
          description: 'Action trigger with multiple variants and states.',
          sourcePath: 'packages/react-components/docs/examples/button_example.tsx',
          component: ButtonExample
        }
      ]
    },
    {
      slug: 'checkbox',
      title: 'Checkbox',
      apiName: 'MntCheckbox',
      kind: 'component',
      summary: 'Boolean input with indeterminate state and accessible labeling.',
      useCases: ['form-selection'],
      related: [],
      examples: [
        {
          slug: 'checkbox',
          title: 'Checkbox',
          description: 'Checkbox input with checked, unchecked, and indeterminate states.',
          sourcePath: 'packages/react-components/docs/examples/checkbox_example.tsx',
          component: CheckboxExample
        }
      ]
    },
    {
      slug: 'code',
      title: 'Code',
      apiName: 'MntCode',
      kind: 'component',
      summary: 'Inline code formatting with theme-aware colors.',
      useCases: ['code-snippets'],
      related: [],
      examples: [
        {
          slug: 'code',
          title: 'Code',
          description: 'Inline code formatting with theme-aware colors.',
          sourcePath: 'packages/react-components/docs/examples/code_example.tsx',
          component: CodeExample
        }
      ]
    },
    {
      slug: 'code-block',
      title: 'CodeBlock',
      apiName: 'MntCodeBlock',
      kind: 'component',
      summary: 'Syntax-highlighted code blocks with line numbers and copy support.',
      useCases: ['documentation-examples'],
      related: [],
      examples: [
        {
          slug: 'code-block',
          title: 'CodeBlock',
          description: 'Syntax-highlighted code block with copy support.',
          sourcePath: 'packages/react-components/docs/examples/code_block_example.tsx',
          component: CodeBlockExample
        }
      ]
    },
    {
      slug: 'confirm-dialog',
      title: 'ConfirmDialog',
      apiName: 'MntConfirmDialog',
      kind: 'component',
      summary: 'Modal confirmation with destructive and cancel actions.',
      useCases: ['destructive-actions'],
      related: ['components/modal'],
      examples: [
        {
          slug: 'confirm-dialog',
          title: 'ConfirmDialog',
          description: 'Modal confirmation with destructive and cancel actions.',
          sourcePath: 'packages/react-components/docs/examples/confirm_dialog_example.tsx',
          component: ConfirmDialogExample
        }
      ]
    },
    {
      slug: 'container',
      title: 'Container',
      apiName: 'MntContainer',
      kind: 'component',
      summary: 'Centered content wrapper with configurable max-width.',
      useCases: ['layout-constraint'],
      related: [],
      examples: [
        {
          slug: 'container',
          title: 'Container',
          description: 'Centered content wrapper with configurable max-width.',
          sourcePath: 'packages/react-components/docs/examples/container_example.tsx',
          component: ContainerExample
        }
      ]
    },
    {
      slug: 'description-list',
      title: 'DescriptionList',
      apiName: 'MntDescriptionList',
      kind: 'component',
      summary: 'Term and definition pairs for metadata and property listings.',
      useCases: ['metadata-display'],
      related: [],
      examples: [
        {
          slug: 'description-list',
          title: 'DescriptionList',
          description: 'Term and definition pairs for metadata and property listings.',
          sourcePath: 'packages/react-components/docs/examples/description_list_example.tsx',
          component: DescriptionListExample
        }
      ]
    },
    {
      slug: 'empty-state',
      title: 'EmptyState',
      apiName: 'MntEmptyState',
      kind: 'component',
      summary: 'Placeholder UI shown when no content is available.',
      useCases: ['no-results'],
      related: [],
      examples: [
        {
          slug: 'empty-state',
          title: 'EmptyState',
          description: 'Placeholder UI shown when no content is available.',
          sourcePath: 'packages/react-components/docs/examples/empty_state_example.tsx',
          component: EmptyStateExample
        }
      ]
    },
    {
      slug: 'field',
      title: 'Field',
      apiName: 'MntField',
      kind: 'component',
      summary: 'Form field wrapper with label, caption, and error messaging.',
      useCases: ['form-layout'],
      related: [],
      examples: [
        {
          slug: 'field',
          title: 'Field',
          description: 'Form field wrapper with label, caption, and error messaging.',
          sourcePath: 'packages/react-components/docs/examples/field_example.tsx',
          component: FieldExample
        }
      ]
    },
    {
      slug: 'grid',
      title: 'Grid',
      apiName: 'MntGrid',
      kind: 'component',
      summary: 'CSS Grid-based layout with configurable columns and alignment.',
      useCases: ['page-layout'],
      related: [],
      examples: [
        {
          slug: 'grid',
          title: 'Grid',
          description: 'CSS Grid-based layout with configurable columns and alignment.',
          sourcePath: 'packages/react-components/docs/examples/grid_example.tsx',
          component: GridExample
        }
      ]
    },
    {
      slug: 'heading',
      title: 'Heading',
      apiName: 'MntHeading',
      kind: 'component',
      summary: 'Section headings at levels h1 through h6 with responsive sizing.',
      useCases: ['page-titles'],
      related: [],
      examples: [
        {
          slug: 'heading',
          title: 'Heading',
          description: 'Section headings at levels h1 through h6 with responsive sizing.',
          sourcePath: 'packages/react-components/docs/examples/heading_example.tsx',
          component: HeadingExample
        }
      ]
    },
    {
      slug: 'input',
      title: 'Input',
      apiName: 'MntInput',
      kind: 'component',
      summary: 'Text input with status variants and accessible labeling.',
      useCases: ['text-entry'],
      related: [],
      examples: [
        {
          slug: 'input',
          title: 'Input',
          description: 'Text input with status variants and accessible labeling.',
          sourcePath: 'packages/react-components/docs/examples/input_example.tsx',
          component: InputExample
        }
      ]
    },
    {
      slug: 'list',
      title: 'List',
      apiName: 'MntList',
      kind: 'component',
      summary: 'Semantic ordered and unordered lists with item components.',
      useCases: ['itemized-content'],
      related: [],
      examples: [
        {
          slug: 'list',
          title: 'List',
          description: 'Semantic ordered and unordered lists with item components.',
          sourcePath: 'packages/react-components/docs/examples/list_example.tsx',
          component: ListExample
        }
      ]
    },
    {
      slug: 'log-view',
      title: 'LogView',
      apiName: 'MntLogView',
      kind: 'component',
      summary: 'Scrollable log stream with follow and timed append behavior.',
      useCases: ['streaming-logs'],
      related: [],
      examples: [
        {
          slug: 'log-view',
          title: 'LogView',
          description: 'Scrollable log stream with follow and timed append behavior.',
          sourcePath: 'packages/react-components/docs/examples/log_view_example.tsx',
          component: LogViewExample
        }
      ]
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
      examples: [
        {
          slug: 'paragraph',
          title: 'Paragraph',
          description: 'Body text with responsive sizing and theme-aware colors.',
          sourcePath: 'packages/react-components/docs/examples/paragraph_example.tsx',
          component: ParagraphExample
        }
      ]
    },
    {
      slug: 'select',
      title: 'Select',
      apiName: 'MntSelect',
      kind: 'component',
      summary: 'Native select dropdown with single and multiple selection.',
      useCases: ['single-choice'],
      related: [],
      examples: [
        {
          slug: 'select',
          title: 'Select',
          description: 'Native select dropdown with single selection.',
          sourcePath: 'packages/react-components/docs/examples/select_example.tsx',
          component: SelectExample
        }
      ]
    },
    {
      slug: 'spinner',
      title: 'Spinner',
      apiName: 'MntSpinner',
      kind: 'component',
      summary: 'Loading indicator for asynchronous operations.',
      useCases: ['loading-states'],
      related: [],
      examples: [
        {
          slug: 'spinner',
          title: 'Spinner',
          description: 'Loading indicator for asynchronous operations.',
          sourcePath: 'packages/react-components/docs/examples/spinner_example.tsx',
          component: SpinnerExample
        }
      ]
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
      examples: [
        {
          slug: 'tag',
          title: 'Tag',
          description: 'Small label for status, category, or metadata.',
          sourcePath: 'packages/react-components/docs/examples/tag_example.tsx',
          component: TagExample
        }
      ]
    },
    {
      slug: 'text',
      title: 'Text',
      apiName: 'MntText',
      kind: 'component',
      summary: 'Inline text with bold, underline, truncate, and gradient options.',
      useCases: ['inline-copy'],
      related: [],
      examples: [
        {
          slug: 'text',
          title: 'Text',
          description: 'Inline text with bold, underline, truncate, and gradient options.',
          sourcePath: 'packages/react-components/docs/examples/text_example.tsx',
          component: TextExample
        }
      ]
    },
    {
      slug: 'textarea',
      title: 'Textarea',
      apiName: 'MntTextarea',
      kind: 'component',
      summary: 'Multi-line text input with status variants and accessible labeling.',
      useCases: ['long-form-entry'],
      related: [],
      examples: [
        {
          slug: 'textarea',
          title: 'Textarea',
          description: 'Multi-line text input with status variants and accessible labeling.',
          sourcePath: 'packages/react-components/docs/examples/textarea_example.tsx',
          component: TextareaExample
        }
      ]
    },
    {
      slug: 'toast',
      title: 'Toast',
      apiName: 'MntToastProvider',
      kind: 'component',
      summary: 'Timed notifications with four color variants and sticky behavior.',
      useCases: ['notifications'],
      related: [],
      examples: [
        {
          slug: 'toast',
          title: 'Toast',
          description: 'Timed notifications with four color variants and sticky behavior.',
          sourcePath: 'packages/react-components/docs/examples/toast_example.tsx',
          component: ToastExample
        }
      ]
    },
    {
      slug: 'visually-hidden',
      title: 'VisuallyHidden',
      apiName: 'MntVisuallyHidden',
      kind: 'component',
      summary: 'Content hidden visually but available to assistive technologies.',
      useCases: ['screen-reader-only'],
      related: [],
      examples: [
        {
          slug: 'visually-hidden',
          title: 'VisuallyHidden',
          description: 'Content hidden visually but available to assistive technologies.',
          sourcePath: 'packages/react-components/docs/examples/visually_hidden_example.tsx',
          component: VisuallyHiddenExample
        }
      ]
    }
  ]
};
