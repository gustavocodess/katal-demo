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
 * Interface that exposes the figma properties of the "ZZZ_Elements/Dropdown/Standard/Closed" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaZZZ_ElementsDropdownStandardClosedProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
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
  <hframe name="text">
    <text name="Placeholder text">
      Placeholder text
    </text>
    <text name="User input text">
      User input text
    </text>
    <NavigationCloseSmall name="Navigation/close/small"/>
    <NavigationExpand_moreSmall name="Navigation/expand_more/small"/>
  </hframe>
*/
interface FigmaZZZ_ElementsDropdownStandardClosedProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaZZZ_ElementsDropdownStandardClosedProps) {
  const text = figma.$textContent;
  return (
    <Dropdown
      value={text}
    >
      <Option value={text}>
        {text}
      </Option>
    </Dropdown>
  )
}