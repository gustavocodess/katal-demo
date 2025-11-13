/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface LabelProps {
  className?: string;
  emphasis?: string;
  for?: string;
  hidden?: boolean;
  id?: string;
  state?: string;
  text?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  uniqueId?: string;
  variant?: string;
}
declare const Label: React.FunctionComponent<LabelProps>;


/**
 * Interface that exposes the figma properties of the "Label" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaLabelProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/label/
// Component: <Label>
interface LabelProps {
  emphasis?: string;
  for?: string;
  state?: 'default' | 'error';
  text?: string;
  title?: string;
  tooltipPosition?: string;
  tooltipText?: string;
  tooltipTriggerIcon?: string;
  uniqueId?: string;
  variant?: 'constraint' | 'default';
}

/*
figma.$children
  <text name="Label">
    Input label
  </text>
  <ActionsHelp_outlineXsmall name="Actions/help_outline/Tiny"/>
*/
interface FigmaLabelProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaLabelProps) {
  return (
    <Label
      text={figma.$children[0].$textContent}
      tooltipTriggerIcon={figma.$children[1] ? "Actions/help_outline/Tiny" : undefined}
    />
  )
}