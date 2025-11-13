export interface CustomElement extends HTMLElement {
    detail: {
        values: [];
    };
    values?: any[];
}
interface RadioCheckboxFilterRendererProps {
    type: 'kat-radiobutton' | 'kat-checkbox';
    filterId: string;
    label: string;
    onClick: (e: any) => void;
}
interface DropDownFilterRendererProps {
    type: 'kat-dropdown';
    label: string;
    placeholder: string;
    inlineStyle: string;
    uniqueKey: string;
    onChange: (e: any) => void;
    checkbox: {
        name: string;
        filterId: string;
    }[];
}
interface CustomFilterRendererProps {
    filterId: string;
    renderer: () => HTMLDivElement;
}
export declare type AdvancedFilterRendererProps = (RadioCheckboxFilterRendererProps | DropDownFilterRendererProps | CustomFilterRendererProps)[];
export {};
