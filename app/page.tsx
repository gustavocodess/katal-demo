"use client";
import { ActionBar, Badge, Breadcrumb, BreadcrumbItem, Button, Column, DataGrid, Dropdown, DropdownButton, Grid, Option, Row, SectionHeader, Tab, Tabs } from "@/components/components";
import Script from "next/script";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-4">
      <h1>
        Test Page
      </h1>
      <SectionHeader
        header="Select Inventory"
      />

      <Badge type="caution" label="Test badge" variant="default"/>
      <Button label="Test button" variant="link" size="base" type="button"/>
      <DropdownButton options={["!", "BX", "C"]} size="base" variant="secondary" mobile-emulated-modal=""/>
      <Breadcrumb homeHref="/">
        <BreadcrumbItem label="Parent" />
        <BreadcrumbItem label="Group" />
        <BreadcrumbItem label="Category" />
        <BreadcrumbItem label="Current page" />
      </Breadcrumb>
      <Row>
        <Column sm={6}>
          <ActionBar>
            <Button label="Action 1" variant="primary" size="base" type="button"/>
            <Button label="Action 2" variant="secondary" size="base" type="button" slot="low-priority"/>
          </ActionBar>
          <div>
            <h1>Grid Test</h1>
            <DataGrid
              autoHeight
              clientSideData
              columns={[
                { field: 'id', },
                { field: 'domainName', },
              ]}
              rowData={[
                {
                  id: 'CMRVMLFVHDVHU0',
                  domainName: 'abcdef01234567890.cloudfront.net',
                },
                {
                  id: 'MHXUWVPLDTKTU1',
                  domainName: '021345abcdef6789.cloudfront.net',
                },
              ]}
            />
          </div>
        </Column>
        <Column sm={6}>
          <Tabs>
            <Tab
              label="All FBA SKUs "
              tabId="All FBA SKUs "
            />
            <Tab
              label="Pre-selected SKUs (4)"
              tabId="Pre-selected SKUs (4)"
              selected
            />
            <Tab
              label="SKUs ready to send (0)"
              tabId="SKUs ready to send (0)"
            />
            <Tab
              label="Tab 5"
              tabId="Tab 5"
            />
            <Tab
              label="Tab 6"
              tabId="Tab 6"
            />
          </Tabs>
          <Dropdown value="50 Units">
            <Option value="50 Units">50 Units</Option>
          </Dropdown>
        </Column>
      </Row>
    </main>
  );
}
