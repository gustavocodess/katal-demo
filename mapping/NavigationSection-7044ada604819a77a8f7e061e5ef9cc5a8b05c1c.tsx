/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface NavigationSectionProps {
  className?: string;
  hidden?: boolean;
  id?: string;
  title?: string;
}
declare const NavigationSection: React.FunctionComponent<NavigationSectionProps>;


/**
 * Interface that exposes the figma properties of the "Navigation/Top/Item" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaNavigationTopItemProps extends BaseFigmaProps {
  State: 'default' | 'focus' | 'active' | 'hover';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  
// Component: <NavigationSection>
interface NavigationSectionProps {
  title?: string;
}

/*
figma.$children
  <hframe name="Frame 1">
    <text name="Listing Quality Dash">
      Link
    </text>
    <BadgeDefault name="Badge/Default"/>
    <frame name="Frame 8">
      <NavigationExpand_moreSmall name="Navigation/expand_more/small">
        <NavigationExpand_moreLarge name="Icon/Navigation/expand_more/Small">
          <group name="Icons/Navigation/ZZZ_Assets/expand_more">
            <vector name="Path"/>
            <vector name="Path"/>
          </group>
        </NavigationExpand_moreLarge>
      </NavigationExpand_moreSmall>
    </frame>
  </hframe>
*/
interface FigmaNavigationTopItemProps extends BaseFigmaProps {
  State?: 'default' | 'focus' | 'active' | 'hover';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaNavigationTopItemProps) {
  return (
    <a {...figma.State === "active" ? { "data-active": true} : {}}>
      {figma.$textContent}
    </a>
  )
}