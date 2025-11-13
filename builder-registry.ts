"use client";
import { builder, Builder, withChildren } from "@builder.io/react";
import {
  ActionBar,
  Alert,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Checkbox,
  Column,
  DataGrid,
  Dropdown,
  DropdownButton,
  Icon,
  Input,
  Label,
  Link,
  Navigation,
  NavigationSection,
  Option,
  PageHeader,
  PageHeaderAlerts,
  PageHeaderUtilityLinks,
  Radiobutton,
  Row,
  SectionHeader,
  Tab,
  Tabs,
} from "./components/components";
import Counter from "./components/Counter/Counter";
import { forwardProps } from "./components/lib/forward-props";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

Builder.registerComponent(Counter, {
  name: "Counter",
  inputs: [
    {
      name: "initialCount",
      type: "number",
    },
  ],
});

Builder.registerComponent(Badge, {
  name: "Badge",
});

Builder.registerComponent(Icon, {
  name: "Icon",
});

Builder.registerComponent(DropdownButton, {
  name: "DropdownButton",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "expanded",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "options",
      type: "string",
      meta: {
        ts: "any",
      },
    },
    {
      name: "responsive",
      type: "boolean",
    },
    {
      name: "singleTarget",
      type: "boolean",
    },
    {
      name: "singleTargetIcon",
      type: "string",
    },
    {
      name: "singleTargetLabel",
      type: "string",
    },
    {
      name: "size",
      type: "string",
      enum: ["base", "small"],
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "variant",
      type: "string",
      enum: ["primary", "secondary"],
    },
  ],
});

Builder.registerComponent(Input, {
  name: "Input",
  inputs: [
    {
      name: "autocomplete",
      type: "string",
    },
    {
      name: "className",
      type: "string",
    },
    {
      name: "constraintEmphasis",
      type: "string",
    },
    {
      name: "constraintLabel",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "katAriaLabel",
      type: "string",
    },
    {
      name: "katSpellcheck",
      type: "boolean",
    },
    {
      name: "label",
      type: "string",
    },
    {
      name: "max",
      type: "string",
      meta: {
        ts: "string | number",
      },
    },
    {
      name: "maxlength",
      type: "string",
      meta: {
        ts: "string | number",
      },
    },
    {
      name: "min",
      type: "string",
      meta: {
        ts: "string | number",
      },
    },
    {
      name: "name",
      type: "string",
    },
    {
      name: "pattern",
      type: "string",
    },
    {
      name: "placeholder",
      type: "string",
    },
    {
      name: "readonly",
      type: "boolean",
    },
    {
      name: "required",
      type: "boolean",
    },
    {
      name: "showClear",
      type: "boolean",
    },
    {
      name: "size",
      type: "string",
      enum: ["large", "small"],
    },
    {
      name: "state",
      type: "string",
      enum: ["error"],
    },
    {
      name: "stateEmphasis",
      type: "string",
    },
    {
      name: "stateLabel",
      type: "string",
    },
    {
      name: "step",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "tooltipPosition",
      type: "string",
    },
    {
      name: "tooltipText",
      type: "string",
    },
    {
      name: "tooltipTriggerIcon",
      type: "string",
    },
    {
      name: "type",
      type: "string",
      enum: ["email", "number", "password", "search", "text", "url"],
    },
    {
      name: "uniqueId",
      type: "string",
    },
    {
      name: "value",
      type: "string",
    },
  ],
});

Builder.registerComponent(Label, {
  name: "Label",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "emphasis",
      type: "string",
    },
    {
      name: "for",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "state",
      type: "string",
      enum: ["default", "error"],
    },
    {
      name: "text",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "tooltipPosition",
      type: "string",
    },
    {
      name: "tooltipText",
      type: "string",
    },
    {
      name: "tooltipTriggerIcon",
      type: "string",
    },
    {
      name: "uniqueId",
      type: "string",
    },
    {
      name: "variant",
      type: "string",
      enum: ["constraint", "default"],
    },
  ],
});

Builder.registerComponent(Checkbox, {
  name: "Checkbox",
  inputs: [
    {
      name: "checked",
      type: "boolean",
    },
    {
      name: "className",
      type: "string",
    },
    {
      name: "constraintLabel",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "indeterminate",
      type: "boolean",
    },
    {
      name: "katAriaLabel",
      type: "string",
    },
    {
      name: "katAriaLabelledby",
      type: "string",
    },
    {
      name: "label",
      type: "string",
    },
    {
      name: "name",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "value",
      type: "string",
    },
  ],
});

Builder.registerComponent(withChildren(forwardProps(Dropdown)), {
  name: "Dropdown",
  noWrap: true,
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "constraintEmphasis",
      type: "string",
    },
    {
      name: "constraintLabel",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "expanded",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "katAriaLabel",
      type: "string",
    },
    {
      name: "label",
      type: "string",
    },
    {
      name: "locale",
      type: "string",
    },
    {
      name: "maxHeight",
      type: "string",
    },
    {
      name: "mobileLabel",
      type: "string",
    },
    {
      name: "multiple",
      type: "boolean",
    },
    {
      name: "multipleHideSelect",
      type: "boolean",
    },
    {
      name: "multipleShowApply",
      type: "boolean",
    },
    {
      name: "multipleStickyApply",
      type: "boolean",
    },
    {
      name: "name",
      type: "string",
    },
    {
      name: "options",
      type: "string",
      meta: {
        ts: "any",
      },
    },
    {
      name: "placeholder",
      type: "string",
    },
    {
      name: "richSelectionLabel",
      type: "boolean",
    },
    {
      name: "searchable",
      type: "boolean",
    },
    {
      name: "selectionSummaryOverride",
      type: "object",
      hideFromUI: true,
      meta: {
        ts: "(option: any) => string",
      },
    },
    {
      name: "showClear",
      type: "boolean",
    },
    {
      name: "size",
      type: "string",
      enum: ["large", "small"],
    },
    {
      name: "state",
      type: "string",
      enum: ["error"],
    },
    {
      name: "stateEmphasis",
      type: "string",
    },
    {
      name: "stateLabel",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "tooltipPosition",
      type: "string",
    },
    {
      name: "tooltipText",
      type: "string",
    },
    {
      name: "tooltipTriggerIcon",
      type: "string",
    },
    {
      name: "value",
      type: "string",
    },
    {
      name: "values",
      type: "string",
      meta: {
        ts: "any",
      },
    },
  ],
});

Builder.registerComponent(withChildren(Breadcrumb), {
  name: "Breadcrumb",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "homeHref",
      type: "string",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(forwardProps(BreadcrumbItem), {
  name: "BreadcrumbItem",
  noWrap: true,
  inputs: [
    {
      name: "label",
      type: "string",
    },
  ],
});

Builder.registerComponent(withChildren(Link), {
  name: "Link",
});

Builder.registerComponent(withChildren(Alert), {
  name: "Alert",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "cta",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "description",
      type: "string",
    },
    {
      name: "dismissed",
      type: "boolean",
    },
    {
      name: "header",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "persistent",
      type: "boolean",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "variant",
      type: "string",
      enum: ["danger", "info", "success", "warning"],
    },
  ],
});

Builder.registerComponent(withChildren(forwardProps(Option)), {
  name: "Option",
  noWrap: true,
  inputs: [
    {
      name: "value",
      type: "string",
    },
  ],
});

Builder.registerComponent(withChildren(PageHeader), {
  name: "PageHeader",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "header",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "subheader",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(forwardProps(withChildren(PageHeaderUtilityLinks)), {
  name: "PageHeaderUtilityLinks",
  noWrap: true,
});

Builder.registerComponent(forwardProps(withChildren(PageHeaderAlerts)), {
  name: "PageHeaderAlerts",
  noWrap: true,
});

Builder.registerComponent(forwardProps(withChildren(Button)), {
  name: "Button",
  noWrap: true,
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "icon",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "katAriaLabel",
      type: "string",
    },
    {
      name: "label",
      type: "string",
    },
    {
      name: "loading",
      type: "boolean",
    },
    {
      name: "name",
      type: "string",
    },
    {
      name: "size",
      type: "string",
      enum: ["base", "small"],
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "type",
      type: "string",
      enum: ["button", "reset", "submit"],
    },
    {
      name: "value",
      type: "string",
    },
    {
      name: "variant",
      type: "string",
      enum: ["danger", "link", "primary", "secondary", "tertiary", "warning"],
    },
  ],
});

Builder.registerComponent(forwardProps(withChildren(Tab)), {
  name: "Tab",
  noWrap: true,
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "label",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "metric",
      type: "string",
    },
    {
      name: "overflowTabSelected",
      type: "boolean",
    },
    {
      name: "secondaryLabel",
      type: "string",
    },
    {
      name: "selected",
      type: "boolean",
    },
    {
      name: "status",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "tabId",
      type: "string",
      required: true,
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "trend",
      type: "string",
      enum: ["decrease", "increase", "missing", "neutral"],
    },
    {
      name: "trendPolarity",
      type: "string",
      enum: ["negative", "neutral", "positive"],
    },
  ],
});

Builder.registerComponent(withChildren(Tabs), {
  name: "Tabs",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "fullWidthTabs",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "selected",
      type: "string",
    },
    {
      name: "tabsBeforeOverflow",
      type: "number",
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(withChildren(Row), {
  name: "Row",
});

Builder.registerComponent(forwardProps(withChildren(Column)), {
  name: "Column",
  noWrap: true,
});

Builder.registerComponent(withChildren(SectionHeader), {
  name: "SectionHeader",
  inputs: [
    {
      name: "actionIcon",
      type: "string",
    },
    {
      name: "actionLabel",
      type: "string",
    },
    {
      name: "className",
      type: "string",
    },
    {
      name: "collapsed",
      type: "boolean",
    },
    {
      name: "expandable",
      type: "boolean",
    },
    {
      name: "header",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "locale",
      type: "string",
    },
    {
      name: "status",
      type: "string",
    },
    {
      name: "statusType",
      type: "string",
      enum: ["danger", "default", "info", "success", "tag", "warning"],
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(Radiobutton, {
  name: "Radiobutton",
  inputs: [
    {
      name: "checked",
      type: "boolean",
    },
    {
      name: "className",
      type: "string",
    },
    {
      name: "constraintLabel",
      type: "string",
    },
    {
      name: "disabled",
      type: "boolean",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "katAriaLabel",
      type: "string",
    },
    {
      name: "katAriaLabelledby",
      type: "string",
    },
    {
      name: "label",
      type: "string",
    },
    {
      name: "name",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "uniqueId",
      type: "string",
    },
    {
      name: "value",
      type: "string",
      required: true,
    },
  ],
});

Builder.registerComponent(DataGrid, {
  name: "DataGrid",
});

Builder.registerComponent(withChildren(forwardProps(ActionBar)), {
  name: "ActionBar",
  noWrap: true,
  inputs: [
    {
      name: "actions",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "className",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(withChildren(forwardProps(Navigation)), {
  name: "Navigation",
  noWrap: true,
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "label",
      type: "string",
      hideFromUI: true,
      meta: {
        ts: "ReactNode",
      },
    },
    {
      name: "mode",
      type: "string",
      enum: ["horizontal", "responsive", "vertical"],
    },
    {
      name: "title",
      type: "string",
    },
  ],
});

Builder.registerComponent(NavigationSection, {
  name: "NavigationSection",
  inputs: [
    {
      name: "className",
      type: "string",
    },
    {
      name: "hidden",
      type: "boolean",
    },
    {
      name: "id",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
  ],
});
