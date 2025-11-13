/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface DropdownProps {
  className?: string;
  constraintEmphasis?: string;
  constraintLabel?: string;
  disabled?: boolean;
  expanded?: boolean;
  hidden?: boolean;
  id?: string;
  katAriaLabel?: string;
  label?: string;
  locale?: string;
  maxHeight?: string;
  mobileLabel?: string;
  multiple?: boolean;
  multipleHideSelect?: boolean;
  multipleShowApply?: boolean;
  multipleStickyApply?: boolean;
  name?: string;
  options?: string;
  placeholder?: string;
  richSelectionLabel?: boolean;
  searchable?: boolean;
  selectionSummaryOverride?: object;
  showClear?: boolean;
  size?: string;
  state?: string;
  stateEmphasis?: string;
  stateLabel?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  value?: string;
  values?: string;
}
declare const Dropdown: React.FunctionComponent<DropdownProps>;


/**
 * Interface that exposes the figma properties of the "Dropdown/Dropdown" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaDropdownDropdownProps extends BaseFigmaProps {
  size: 'large' | 'small';
  expanded: 'false' | 'true';
  state: 'default' | 'focus' | 'hover' | 'selected';
  error: 'true' | 'false';
  country: 'false' | 'true';
  disabled: 'false' | 'true';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/dropdown/ 
// Component: <Dropdown>
interface DropdownProps {
  constraintEmphasis?: string;
  constraintLabel?: string;
  disabled?: boolean;
  expanded?: boolean;
  katAriaLabel?: string;
  label?: string;
  locale?: string;
  maxHeight?: string;
  mobileLabel?: string;
  multiple?: boolean;
  multipleHideSelect?: boolean;
  multipleShowApply?: boolean;
  multipleStickyApply?: boolean;
  name?: string;
  options?: any;
  placeholder?: string;
  richSelectionLabel?: boolean;
  searchable?: boolean;
  showClear?: boolean;
  size?: 'large' | 'small';
  state?: 'error';
  stateEmphasis?: string;
  stateLabel?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  value?: string;
  values?: any;
}

/*
figma.$children
  <Label name="Label"/>
  <ZZZ_ElementsDropdownStandardClosed name="ZZZ_Elements/Dropdown/Standard/Closed"/>
  <text name="constraint">
    Constraint text
  </text>
*/
interface FigmaDropdownDropdownProps extends BaseFigmaProps {
  size?: 'large' | 'small';
  expanded?: 'false' | 'true';
  state?: 'default' | 'focus' | 'hover' | 'selected';
  error?: 'true' | 'false';
  country?: 'false' | 'true';
  disabled?: 'false' | 'true';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaDropdownDropdownProps) {
  const text = figma.$textContent;
  return (
    <Dropdown
      label={figma.$findOneByName("Label")?.$textContent}
      constraintLabel={figma.$findOneByName("constraint")?.$textContent}
      size={figma.size}
      expanded={figma.expanded === 'true'}
      state={figma.error === 'true' ? 'error' : undefined}
      disabled={figma.disabled === 'true'}
      value={text}
    >
      <Option value={text}>
        {text}
      </Option>
    </Dropdown>
  )
}