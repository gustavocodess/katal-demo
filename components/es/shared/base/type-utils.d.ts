/**
 * Convert any value to a boolean. The string literal "false" converts to
 * `false`. All other string values coerce to `true`. For other types, use the
 * truthiness of the value.
 * @param val Any value to coerce.
 * @return A boolean value.
 */
export declare function coerceToBoolean(val: any): boolean;
export declare function coerceToDate(value: any): Date;
/**
 * Coerces the given `value` to a number using `parseFloat`.
 * If the parsed value is `NaN`, then 0 is returned.
 * @param value The value to coerce to a number.
 * @return A number value.
 */
export declare function coerceToNumber(value: unknown): number;
/**
 * A converter object that can be used to reflect booleans in a lit-element
 * component. Use as the value of the `converter` field of a property.
 */
export declare const booleanConverter: {
    fromAttribute(val: any): boolean;
    toAttribute(val: any): string;
};
/**
 * A converter object that can be used to reflect (date | string) in a lit-element
 * component. Use as the value of the `converter` field of a property.
 */
export declare const dateToStringConverter: {
    fromAttribute(val: any): any;
    toAttribute(val: any): any;
};
