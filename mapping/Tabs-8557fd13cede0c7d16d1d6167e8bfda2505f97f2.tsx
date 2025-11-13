/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface TabsProps {
  className?: string;
  fullWidthTabs?: boolean;
  hidden?: boolean;
  id?: string;
  selected?: string;
  tabsBeforeOverflow?: number;
  title?: string;
}
declare const Tabs: React.FunctionComponent<TabsProps>;


/**
 * Interface that exposes the figma properties of the "Tabs/Example/Basic" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaTabsExampleBasicProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <Tabs>
interface TabsProps {
  fullWidthTabs?: boolean;
  selected?: string;
  tabsBeforeOverflow?: number;
  title?: string;
}

/*
figma.$children
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
  <TabsTab name="Tabs/Tab"/>
*/
interface FigmaTabsExampleBasicProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaTabsExampleBasicProps) {
  return (
    <Tabs>
      {figma.$children}
    </Tabs>
  )
}