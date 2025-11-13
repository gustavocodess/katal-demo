/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface IconProps {

}
declare const Icon: React.FunctionComponent<IconProps>;


/**
 * Interface that exposes the figma properties of the "Actions/help_outline/large" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaActionsHelp_outlineLargeProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <Icon>
interface IconProps {

}

/*
figma.$children
  <group name="Icon/Actions/ZZZ_Assets/help_outline_24px">
    <vector name="Path"/>
    <boolean_operation name="Shape"/>
  </group>
*/
interface FigmaActionsHelp_outlineLargeProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaActionsHelp_outlineLargeProps) {
  return (
    <Icon name="help_outline" size="tiny"/>
  )
}