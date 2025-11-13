
export type { ReactNode } from 'react';
export interface FigmaComponentInput {
  id: string;
  name: string;
  value?: any;
  type: string;
  ref?: string;
}

export declare function falseToUndefined(value: boolean): boolean | undefined;
export declare function explicitFalse(value: boolean): boolean;

export interface FigmaNode {
  id: string;
  name: string;
  type: string;
  inputs: FigmaComponentInput[];
  componentName?: string;
  $rawNode: SceneNode;
  $textContent: string;
  $imageUrl: string;
  $children: FigmaNode[];

  /** Recursively finds the first figma child with the given name */
  $findOneByName(name: string): FigmaNode | undefined;

  /** Recursively finds the first node that matches the callback */
  $findOne(callback: (node: SceneNode) => boolean): FigmaNode | undefined;
}


export interface BaseFigmaProps {
  $textContent: string;
  $css: Readonly<Record<string, string>>;
  $imageUrl: string;

  /** Visits recursively all the descendants of the figma component, and allows to map them to a different node */
  $visit(mapper: (node: Readonly<FigmaNode>) => any): React.ReactNode | null;

  /** Direct children of the root component node or instance */
  $children: Readonly<FigmaNode>[];

  /** Maps the figma child with the given id */
  $childById(id: string): React.ReactNode | null;

  /**
  * Recursively finds the first figma child with the given name.
  * @deprecated
  */
  $childByName(name: string): FigmaNode | undefined;

  /** Recursively finds the first figma child with the given name */
  $findOneByName(name: string): FigmaNode | undefined;

  /** Recursively finds the first node that matches the callback */
  $findOne(callback: (node: SceneNode) => boolean): FigmaNode | undefined;
}
