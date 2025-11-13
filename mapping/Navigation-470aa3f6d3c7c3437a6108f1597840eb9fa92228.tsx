/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface NavigationProps {
  className?: string;
  hidden?: boolean;
  id?: string;
  label?: React.ReactNode;
  mode?: string;
  title?: string;
}
declare const Navigation: React.FunctionComponent<NavigationProps>;


/**
 * Interface that exposes the figma properties of the "Navigation/Desktop/Top/Example" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaNavigationDesktopTopExampleProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <Navigation>
interface NavigationProps {
  label?: ReactNode;
  mode?: 'horizontal' | 'responsive' | 'vertical';
  title?: string;
}

/*
figma.$children
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationTopItem name="Navigation/Top/Item"/>
  <NavigationMore_horizSmall name="Navigation/more_horiz/small"/>
*/
interface FigmaNavigationDesktopTopExampleProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaNavigationDesktopTopExampleProps) {
  return (
    <Navigation mode="horizontal">
      {figma.$children}
    </Navigation>
  )
}