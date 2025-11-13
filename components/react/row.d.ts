import * as React from 'react';
import { SimpleBaseProps } from '@amzn/katal-wc-react-wrapper';
export declare const KatRow: React.FC<KatRow.Props>;
export declare namespace KatRow {
    interface Props extends SimpleBaseProps {
        noGutters?: boolean;
        children?: React.ReactNode;
    }
}
