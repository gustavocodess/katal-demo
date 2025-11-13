/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface CheckboxProps {
  checked?: boolean;
  className?: string;
  constraintLabel?: string;
  disabled?: boolean;
  hidden?: boolean;
  id?: string;
  indeterminate?: boolean;
  katAriaLabel?: string;
  katAriaLabelledby?: string;
  label?: string;
  name?: string;
  title?: string;
  value?: string;
}
declare const Checkbox: React.FunctionComponent<CheckboxProps>;


/**
 * Interface that exposes the figma properties of the "Checkbox/Box" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaCheckboxBoxProps extends BaseFigmaProps {
  checked: 'false' | 'true' | 'indeterminate';
  state: 'default' | 'hover' | 'focus' | 'disabled';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <Checkbox>
interface CheckboxProps {
  checked?: boolean;
  constraintLabel?: string;
  disabled?: boolean;
  indeterminate?: boolean;
  katAriaLabel?: string;
  katAriaLabelledby?: string;
  label?: string;
  name?: string;
  title?: string;
  value?: string;
}

/*
figma.$children
*/
interface FigmaCheckboxBoxProps extends BaseFigmaProps {
  checked?: 'false' | 'true' | 'indeterminate';
  state?: 'default' | 'hover' | 'focus' | 'disabled';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaCheckboxBoxProps) {
  return (
    <Checkbox
      checked={figma.checked === 'true'}
      indeterminate={figma.checked === 'indeterminate'}
      disabled={figma.state === 'disabled'}
    />
  )
}