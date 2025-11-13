/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface RadiobuttonProps {
  checked?: boolean;
  className?: string;
  constraintLabel?: string;
  disabled?: boolean;
  hidden?: boolean;
  id?: string;
  katAriaLabel?: string;
  katAriaLabelledby?: string;
  label?: string;
  name?: string;
  title?: string;
  uniqueId?: string;
  value: string;
}
declare const Radiobutton: React.FunctionComponent<RadiobuttonProps>;


/**
 * Interface that exposes the figma properties of the "Radio Button/Radio Button" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaRadioButtonRadioButtonProps extends BaseFigmaProps {
  state: 'default' | 'hover' | 'disabled' | 'focus';
  selected: 'false' | 'true';
  constraint: 'true' | 'false';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/radiobutton/
// Component: <Radiobutton>
interface RadiobuttonProps {
  checked?: boolean;
  constraintLabel?: string;
  disabled?: boolean;
  katAriaLabel?: string;
  katAriaLabelledby?: string;
  label?: string;
  name?: string;
  title?: string;
  uniqueId?: string;
  value: string;
}

/*
figma.$children
  <_ElementsRadioButton name="_Elements/Radio Button"/>
  <text name="Option label">
    Option label
  </text>
*/
interface FigmaRadioButtonRadioButtonProps extends BaseFigmaProps {
  state?: 'default' | 'hover' | 'disabled' | 'focus';
  selected?: 'false' | 'true';
  constraint?: 'true' | 'false';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaRadioButtonRadioButtonProps) {
  return (
    <Radiobutton
      checked={figma.selected === 'true'}
      disabled={figma.state === 'disabled'}
      constraintLabel={figma.constraint === 'true' ? 'Constraint' : undefined}
      label={figma.$findOneByName("Option label").$textContent}
      value="value"
    />
  )
}