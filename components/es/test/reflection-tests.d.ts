declare type TypeConstructor = StringConstructor | NumberConstructor | BooleanConstructor | ArrayConstructor;
declare type PropsConfig = Record<string, TypeConstructor | {
    type: TypeConstructor;
    attribute: string;
    value?: any;
}>;
interface TestReflectionProps {
    hiddenInputProps?: string[];
}
export declare function testReflection(tagName: string, props: PropsConfig, opts?: TestReflectionProps): void;
export {};
