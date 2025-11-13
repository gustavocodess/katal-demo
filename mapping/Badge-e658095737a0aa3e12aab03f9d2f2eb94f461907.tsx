/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface BadgeProps {

}
declare const Badge: React.FunctionComponent<BadgeProps>;


/**
 * Interface that exposes the figma properties of the "Badge/Default" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaBadgeDefaultProps extends BaseFigmaProps {
  type: 'default' | 'info' | 'success' | 'danger' | 'tag' | 'caution';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/badge/
// Component: <Badge>
interface BadgeProps {

}

/*
figma.$children
  <text name="Text">
    label
  </text>
*/
interface FigmaBadgeDefaultProps extends BaseFigmaProps {
  type?: 'default' | 'info' | 'success' | 'danger' | 'tag' | 'caution';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaBadgeDefaultProps) {
  return (
    <Badge type={figma.type} label={figma.$textContent} />
  )
}