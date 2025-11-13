/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface AlertProps {
  className?: string;
  cta?: React.ReactNode;
  description?: string;
  dismissed?: boolean;
  header?: React.ReactNode;
  hidden?: boolean;
  id?: string;
  persistent?: boolean;
  title?: string;
  variant?: string;
}
declare const Alert: React.FunctionComponent<AlertProps>;


/**
 * Interface that exposes the figma properties of the "Alert" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaAlertProps extends BaseFigmaProps {
  variant: 'danger' | 'informational' | 'successful' | 'warning';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/alert/
// Component: <Alert>
interface AlertProps {
  cta?: ReactNode;
  description?: string;
  dismissed?: boolean;
  header?: ReactNode;
  persistent?: boolean;
  title?: string;
  variant?: 'danger' | 'info' | 'success' | 'warning';
}

/*
figma.$children
  <rectangle name="Rectangle 1"/>
  <hframe name="Frame 2">
    <hframe name="Frame 3">
      <ActionsInfo_outlineSmall name="Actions/info_outline/small"/>
      <vframe name="Frame 1">
        <text name="Header">
          Informational Alert
        </text>
        <text name="Description">
          A neutral update that conveys general information.
        </text>
      </vframe>
    </hframe>
    <hframe name="Frame 4">
      <ButtonLink name="Button/Link"/>
      <Button_UtilityLink name="Button/_Utility Link"/>
    </hframe>
  </hframe>
*/
interface FigmaAlertProps extends BaseFigmaProps {
  variant?: 'danger' | 'informational' | 'successful' | 'warning';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaAlertProps) {
  return (
    <Alert
      variant={figma.variant === 'informational' ? 'info' : figma.variant}
      title={figma.$findOneByName("Header").$textContent}
      description={figma.$findOneByName("Description").$textContent}
      cta={figma.$findOneByName("Button/Link")}
    />
  )
}