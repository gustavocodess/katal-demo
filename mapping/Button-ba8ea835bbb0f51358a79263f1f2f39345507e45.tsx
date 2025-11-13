/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface ButtonProps {
  className?: string;
  disabled?: boolean;
  hidden?: boolean;
  icon?: React.ReactNode;
  id?: string;
  katAriaLabel?: string;
  label?: string;
  loading?: boolean;
  name?: string;
  size?: string;
  title?: string;
  type?: string;
  value?: string;
  variant?: string;
}
declare const Button: React.FunctionComponent<ButtonProps>;


/**
 * Interface that exposes the figma properties of the "Button/_Utility Link" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaButton_UtilityLinkProps extends BaseFigmaProps {
  size: 'base' | 'small';
  state: 'default' | 'hover' | 'pressed' | 'focused' | 'disabled';
  icon: 'false' | 'true';
  label: 'true' | 'false';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/button/
// Component: <Button>
interface ButtonProps {
  disabled?: boolean;
  icon?: ReactNode;
  katAriaLabel?: string;
  label?: string;
  loading?: boolean;
  name?: string;
  size?: 'base' | 'small';
  title?: string;
  type?: 'button' | 'reset' | 'submit';
  value?: string;
  variant?: 'danger' | 'link' | 'primary' | 'secondary' | 'tertiary' | 'warning';
}

/*
figma.$children
  <text name="Button Label">
    Button Label
  </text>
*/
interface FigmaButton_UtilityLinkProps extends BaseFigmaProps {
  size?: 'base' | 'small';
  state?: 'default' | 'hover' | 'pressed' | 'focused' | 'disabled';
  icon?: 'false' | 'true';
  label?: 'true' | 'false';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaButton_UtilityLinkProps) {
  return (
    <Button
      variant={"link"}
      disabled={figma.state === 'disabled'}
      size={figma.size}
      icon={figma.icon === 'true' ? <Icon name="more_horiz"/> : undefined}
      label={figma.label === 'true' ? figma.$children[0].$textContent : undefined}
    />
  )
}