/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface InputProps {
  autocomplete?: string;
  className?: string;
  constraintEmphasis?: string;
  constraintLabel?: string;
  disabled?: boolean;
  hidden?: boolean;
  id?: string;
  katAriaLabel?: string;
  katSpellcheck?: boolean;
  label?: string;
  max?: string;
  maxlength?: string;
  min?: string;
  name?: string;
  pattern?: string;
  placeholder?: string;
  readonly?: boolean;
  required?: boolean;
  showClear?: boolean;
  size?: string;
  state?: string;
  stateEmphasis?: string;
  stateLabel?: string;
  step?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  type?: string;
  uniqueId?: string;
  value?: string;
}
declare const Input: React.FunctionComponent<InputProps>;


/**
 * Interface that exposes the figma properties of the "Input" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaInputProps extends BaseFigmaProps {
  state: 'default' | 'active' | 'disabled' | 'error';
  "placeholder-text": 'true' | 'false';
  size: 'large' | 'small (beta)';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/input/
// Component: <Input>
interface InputProps {
  autocomplete?: string;
  constraintEmphasis?: string;
  constraintLabel?: string;
  disabled?: boolean;
  katAriaLabel?: string;
  katSpellcheck?: boolean;
  label?: string;
  max?: string | number;
  maxlength?: string | number;
  min?: string | number;
  name?: string;
  pattern?: string;
  placeholder?: string;
  readonly?: boolean;
  required?: boolean;
  showClear?: boolean;
  size?: 'large' | 'small';
  state?: 'error';
  stateEmphasis?: string;
  stateLabel?: string;
  step?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  type?: 'email' | 'number' | 'password' | 'search' | 'text' | 'url';
  uniqueId?: string;
  value?: string;
}

/*
figma.$children
  <Label name="Label"/>
  <_ElementsInputTextField name="_Elements/Input/Text Field"/>
  <text name="constraint">
    Constraint text
  </text>
*/
interface FigmaInputProps extends BaseFigmaProps {
  state?: 'default' | 'active' | 'disabled' | 'error';
  "placeholder-text"?: 'true' | 'false';
  size?: 'large' | 'small (beta)';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaInputProps) {
  return (
    <Input
      disabled={figma.state === 'disabled'}
      placeholder={figma["placeholder-text"] === 'true' ? 'Placeholder' : undefined}
      size={figma.size === 'small (beta)' ? 'small' : 'large'}
      label={figma.$children[0].$textContent}
    />
  )
}
