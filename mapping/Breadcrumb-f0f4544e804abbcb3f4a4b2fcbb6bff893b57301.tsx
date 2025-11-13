/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface BreadcrumbProps {
  className?: string;
  hidden?: boolean;
  homeHref?: string;
  id?: string;
  title?: string;
}
declare const Breadcrumb: React.FunctionComponent<BreadcrumbProps>;


/**
 * Interface that exposes the figma properties of the "Breadcrumb/Breadcrumb" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaBreadcrumbBreadcrumbProps extends BaseFigmaProps {

}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/breadcrumb/
// Component: <Breadcrumb>
interface BreadcrumbProps {
  homeHref?: string;
  title?: string;
}

/*
figma.$children
  <ActionsHomeXsmall name="Actions/home/xsmall"/>
  <NavigationChevron_rightXsmall name="Navigation/chevron_right/xsmall"/>
  <ZZZ_ElementsBreadcrumbLink name="Link"/>
  <ZZZ_AssetsBreadcrumbArrow name="Icon/Hardware/keyboard_arrow_right/Large"/>
  <ZZZ_ElementsBreadcrumbLink name="Link Copy"/>
  <ZZZ_AssetsBreadcrumbArrow name="Icon/Hardware/keyboard_arrow_right/Large Copy"/>
  <ZZZ_ElementsBreadcrumbLink name="Link Copy 2"/>
  <ZZZ_AssetsBreadcrumbArrow name="Icon/Hardware/keyboard_arrow_right/Large Copy 2"/>
  <ZZZ_ElementsBreadcrumbLink name="Link Copy 3"/>
*/
interface FigmaBreadcrumbBreadcrumbProps extends BaseFigmaProps {

}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaBreadcrumbBreadcrumbProps) {
  return (
    <Breadcrumb homeHref="/">
      {figma.$children.map(child => {
        if (child.name.includes("Link")) {
          return <BreadcrumbItem label={child.$textContent} />;
        }
      })}
    </Breadcrumb>
  )
}