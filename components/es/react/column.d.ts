import * as React from 'react';
import { SimpleBaseProps } from '@amzn/katal-wc-react-wrapper';
export declare const KatColumn: React.FC<KatColumn.Props>;
export declare namespace KatColumn {
    interface Props extends SimpleBaseProps {
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        children?: React.ReactNode;
    }
}
