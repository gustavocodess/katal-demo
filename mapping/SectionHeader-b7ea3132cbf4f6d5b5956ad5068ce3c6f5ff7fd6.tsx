/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface SectionHeaderProps {
  actionIcon?: string;
  actionLabel?: string;
  className?: string;
  collapsed?: boolean;
  expandable?: boolean;
  header?: string;
  hidden?: boolean;
  id?: string;
  locale?: string;
  status?: string;
  statusType?: string;
  title?: string;
}
declare const SectionHeader: React.FunctionComponent<SectionHeaderProps>;


/**
 * Interface that exposes the figma properties of the "Section Header/Medium" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaSectionHeaderMediumProps extends BaseFigmaProps {
  action: 'button' | 'expand-more' | 'expand_less';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <SectionHeader>
interface SectionHeaderProps {
  actionIcon?: string;
  actionLabel?: string;
  collapsed?: boolean;
  expandable?: boolean;
  header?: string;
  locale?: string;
  status?: string;
  statusType?: 'danger' | 'default' | 'info' | 'success' | 'tag' | 'warning';
  title?: string;
}

/*
figma.$children
  <hframe name="Frame 10">
    <hframe name="Frame 189">
      <text name="Section or module title">
        Section or module title
      </text>
      <BadgeDefault name="Badge/Default"/>
    </hframe>
    <Button_Utility name="Button/_Utility"/>
    <Button_UtilityLink name="Button/_Utility Link"/>
  </hframe>
*/
interface FigmaSectionHeaderMediumProps extends BaseFigmaProps {
  action?: 'button' | 'expand-more' | 'expand_less';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaSectionHeaderMediumProps) {
  return (
    <SectionHeader
      header={figma.$textContent}
    />
  )
}