# Amazon Katal VCP Demo

Builder's Visual Copilot transforms your Figma designs into functional code. This guide will help you set up and use the code and configurations prepared specifically for the Amazon Katal team.

## Setup Instructions

### Initial Setup
1. Add `@amzn/katal-wc-react` to your `package.json`.
3. Execute `npm i` in the repository to install dependencies.
4. Run `npm run dev` to start the Next.js application along with Builder DevTools.

## Trying It Out

### Figma Plugin Installation
- Install the [Builder.io Figma to Code plugin](https://www.figma.com/community/plugin/747985167520967365).

### Generating Code from Figma
- Open the Figma file and navigate to the “Mockups” page.
- Select the “Workflow” design within this page.
- Click "Generate Code" in the "Export" tab of the plugin (it may take several seconds)

## Repository Structure
- `/builder-registry.ts`: Registers components with the Builder SDK for rendering on the page to preview after exporting components from Figma.
- `/components/components.tsx`: Contains re-exported Katal components which populate the mapping dropdown list in the Figma plugin.
- `/mappings`: Stores Figma mappings that are exported from the Builder.io Figma Plugin. These mappings are critical for linking your Figma designs with the correct code components.

## Common Issues and Solutions

### General Mapping Guidance
- **Multiple Component Mapping**:
Sometimes a single Figma component could be mapped to one of multiple code components depending on its properties. Just pick one to map to in the dropdown, then after the code is generated you can add a conditional and return another component in the mapping function JSX.
  ```typescript
  if (figma.Link) {
      return <Link>{figma.$textContent}</Link>;
  } else {
      return <Button>{figma.$textContent}</Button>;
  }
  ```

### Specific Issues
- **Styles Breaking Due to Wrapping**:
  - **Problem**: Sometimes the styles are broken due to components being wrapped.
  - **Solution**: Add `noWrap: true` in the builder registry. The component needs to be able to accept `className` and `builder-id` attributes. A `forwardProps` helper HOC can make this easier.
- **Components Rendering Empty**:
  - **Problem**: A component is just empty when it should have contents.
  - **Solution**: Make sure the component is registered with `withChildren` in the builder component registry. This is necessary for components that take `children` as well as components that have slots that accept JSX `<Component header={…} cta={…} />`
- **Component Detection Issues**:
  - **Problem**: Figma plugin isn’t detecting my components automatically.
  - **Solution**: Some components may have a type that isn’t clear that it’s a component. As a workaround you can import then re-export it like this:

    ```tsx
    export const Breadcrumb = (props: MyBreadcrumb.Props) => <MyBreadcrumb {...props} />;
    ```
  Let us know which components aren’t being detected and we can improve the tool.

- **Inaccurate AI Generated Mapping**:
  - **Problem**: The AI didn’t generate a good mapping function.
  - **Solution**: Sometimes this happens. You can try generating again or use what was generated as a starting point for a more correct mapping.
