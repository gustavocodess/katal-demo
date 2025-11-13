import * as React from 'react';
import { SimpleBaseProps } from '@amzn/katal-wc-react-wrapper';

function getClasses(props: Record<string, number | undefined>) {
  const classes = [];
  for (const bp in props) {
    const size = props[bp];
    if (size) {
      classes.push(`kat-col-${bp}-${size}`);
    }
  }

  if (classes.length === 0) {
    throw new Error(
      'KatColumn requires at least one break point (xs, sm, md, lg)'
    );
  }

  return classes;
}

// eslint-disable-next-line import/export
export const KatColumn: React.FC<KatColumn.Props> = props => {
  const { id, className, children, xs, sm, md, lg, ...delegated } = props;
  const bps = getClasses({ xs, sm, md, lg });
  const cn = `${className || ''} ${bps.join(' ')}`;
  return (
    <div id={id} className={cn} {...(delegated as any)}>
      {children}
    </div>
  );
};

KatColumn.displayName = 'KatColumn';

// eslint-disable-next-line @typescript-eslint/no-namespace, import/export
export namespace KatColumn {
  export interface Props extends SimpleBaseProps {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    children?: React.ReactNode;
  }
}
