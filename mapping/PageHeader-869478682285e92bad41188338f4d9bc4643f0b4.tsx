/* eslint-disable */
// @ts-nocheck
import { BaseFigmaProps, ReactNode, falseToUndefined } from './types';

interface PageHeaderProps {
  className?: string;
  header?: string;
  hidden?: boolean;
  id?: string;
  subheader?: string;
  title?: string;
}
declare const PageHeader: React.FunctionComponent<PageHeaderProps>;


/**
 * Interface that exposes the figma properties of the "Page Header" component and its children.
 *
 * https://www.builder.io/c/docs/vcp-mapping-functions
 */
interface FigmaPageHeaderProps extends BaseFigmaProps {
  breakpoint: 'large' | 'small';
}
/*===LLM INPUT START===

// Component registry: ActionBar, Alert, Badge, Breadcrumb, BreadcrumbItem, Button, Checkbox, Column, Counter, DataGrid, Dropdown, DropdownButton, Grid, GridItem, Icon, Input, KatColumn, KatRow, Label, Link, Navigation, NavigationSection, Option, PageHeader, PageHeaderAlerts, PageHeaderPageActions, PageHeaderUtilityActions, PageHeaderUtilityLinks, Radiobutton, ReactNode, Row, SectionHeader, Tab, TableCell, TableHead, Tabs
  // Docs: https://katal.amazon.dev/design-system/components/page-header/
// Component: <PageHeader>
interface PageHeaderProps {
  header?: string;
  subheader?: string;
  title?: string;
}

/*
figma.$children
  <Alert name="Alert"/>
  <hframe name="Frame 10">
    <text name="Product Recommendations">
      Product Recommendations
    </text>
    <hframe name="Frame 127">
      <text name="Learn more">
        Learn more
      </text>
      <text name="Watch Tutorial">
        Watch Tutorial
      </text>
      <text name="Rate this page">
        Rate this page
      </text>
    </hframe>
    <hframe name="Frame 128">
      <ButtonUtilityLink name="Button/Utility Link"/>
      <ButtonUtilityLink name="Button/Utility Link"/>
    </hframe>
  </hframe>
  <text name="Discover programs and view personalized recommendations to help you prioritize the right actions to grow your business on Amazon.">
    Discover programs and view personalized recommendations to help you prioritize the right actions to grow your business on Amazon.
  </text>
  <Slot name="Slot"/>
  <hframe name="Frame 173">
    <ButtonSecondary name="Button/Secondary"/>
    <ButtonPrimary name="Button/Primary"/>
    <Slot name="Slot"/>
  </hframe>
*/
interface FigmaPageHeaderProps extends BaseFigmaProps {
  breakpoint?: 'large' | 'small';
}

/*===LLM INPUT END===*/

// Customize this to map Figma properties and layers to your React props
// https://www.builder.io/c/docs/vcp-mapping-functions
function Mapper(figma: FigmaPageHeaderProps) {
  return (
    <PageHeader
      header={figma.$findOneByName("Product Recommendations")?.$textContent}
    >
      <PageHeaderAlerts>
        {figma.$findOneByName('Alert')}
      </PageHeaderAlerts>
      <PageHeaderUtilityLinks>
        {figma.$findOneByName('Frame 127')?.$children.map((c) => {
          return (<Link label={c.$textContent} />)
         })}
      </PageHeaderUtilityLinks>
      {figma.$findOneByName("Shipment name")}
    </PageHeader>
  )
}
