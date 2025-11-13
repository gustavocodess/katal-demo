import * as React from 'react';
import { SimpleBaseProps } from '@amzn/katal-wc-react-wrapper';

// eslint-disable-next-line import/export
export const KatRow: React.FC<KatRow.Props> = ({
  id,
  children,
  className,
  noGutters,
  ...delegated
}) => {
  const gutters = noGutters ? 'kat-no-gutters' : '';
  const cn = `kat-row ${gutters} ${className || ''}`;
  return (
    <div id={id} className={cn} {...(delegated as any)}>
      {children}
    </div>
  );
};

KatRow.displayName = 'KatRow';

// eslint-disable-next-line @typescript-eslint/no-namespace, import/export
export namespace KatRow {
  export interface Props extends SimpleBaseProps {
    noGutters?: boolean;
    children?: React.ReactNode;
  }
}
