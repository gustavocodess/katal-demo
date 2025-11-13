/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface TabProps {
  className?: string;
  hidden?: boolean;
  id?: string;
  label?: React.ReactNode;
  metric?: string;
  overflowTabSelected?: boolean;
  secondaryLabel?: string;
  selected?: boolean;
  status?: React.ReactNode;
  tabId: string;
  title?: string;
  trend?: string;
  trendPolarity?: string;
}
declare const Tab: React.FunctionComponent<TabProps>;


/**
 * Interface that exposes the figma properties of the "Tabs/Tab" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaTabsTabProps extends BaseFigmaProps {
  type: 'default' | 'overflow' | 'complex';
  state: 'selected' | 'default' | 'hover' | 'pressed' | 'focus' | 'active';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/components/tabs/
// Component: <Tab>
interface TabProps {
  label?: ReactNode;
  metric?: string;
  overflowTabSelected?: boolean;
  secondaryLabel?: string;
  selected?: boolean;
  status?: ReactNode;
  tabId: string;
  title?: string;
  trend?: 'decrease' | 'increase' | 'missing' | 'neutral';
  trendPolarity?: 'negative' | 'neutral' | 'positive';
}

/*
figma.$children
  <rectangle name="Rectangle"/>
  <NavigationMore_horizSmall name="Navigation/more_horiz/small"/>
*/
interface FigmaTabsTabProps extends BaseFigmaProps {
  type?: 'default' | 'overflow' | 'complex';
  state?: 'selected' | 'default' | 'hover' | 'pressed' | 'focus' | 'active';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaTabsTabProps) {
  const label = figma.$textContent;
  return (
    <Tab
      label={label}
      tabId={label}
      selected={figma.state === 'selected'}
      overflowTabSelected={figma.type === 'overflow'}
    />
  )
}