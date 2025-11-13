/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface ActionBarProps {
  actions?: React.ReactNode;
  className?: string;
  hidden?: boolean;
  id?: string;
  title?: string;
}
declare const ActionBar: React.FunctionComponent<ActionBarProps>;


/**
 * Interface that exposes the figma properties of the "Action Bar/Large" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaActionBarLargeProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <ActionBar>
interface ActionBarProps {
  actions?: ReactNode;
  title?: string;
}

/*
figma.$children
  <hframe name="Low Priority">
    <ButtonSecondary name="Button/Secondary"/>
    <ButtonTertiary name="Button/Tertiary"/>
  </hframe>
  <hframe name="Default Priority">
    <ButtonSecondary name="Button/Secondary"/>
    <ButtonSecondary name="Button/Secondary"/>
    <ButtonPrimary name="Button/Primary"/>
  </hframe>
*/
interface FigmaActionBarLargeProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaActionBarLargeProps) {
  return (
    <ActionBar>
      {figma.$findOneByName("Low Priority")?.$children.map((c) => { 
        return (<Button
          label={c.$textContent}
          variant={c.$rawNode.name.split('/')[1].toLowerCase()}
          slot="low-priority"
        />)
      })}
      {figma.$findOneByName("Default Priority")?.$children.map((c) => {
        return (<Button
          label={c.$textContent}
          variant={c.$rawNode.name.split('/')[1].toLowerCase()}
        />)
      })}
    </ActionBar>
  )
}