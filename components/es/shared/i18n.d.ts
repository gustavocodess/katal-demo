/**
 * Traditionally, Panther expects translations to be hosted at a separate endpoint that can be retrieved at runtime.
 * https://w.amazon.com/bin/view/I18N-Eng/Products/AmazonResourceBundle/JS_UserGuide/
 *
 * Instead, using `bb convert-puffj-to-ast`, we can convert PUFF-J files into Amazon String Translator style single files
 * that can be bundled at build time and exported with the component.
 */
interface PantherPlural {
    param: string;
    pluralItems?: {
        one?: string;
        few?: string;
        many?: string;
        other?: string;
    };
}
declare type Translations = Record<string, Record<string, string> | Record<string, PantherPlural>>;
export declare const getLocale: () => string;
/**
 * Takes into account user specified locale override.
 * If none is specified, detects the locale from HTML tag -> browser navigator
 * and returns the translation in the detected locale.
 *
 * If no translation is found in any of the specified locales,
 * returns string in en-US as the last resort.
 *
 * For Panther-originated strings with plurals, a `pluralOptions` object must be passed with the desired quantity and
 * a list of two-value arrays for which param to target, and what to replace it with.
 * e.g. replacer: [['0', 'Zero'], ['1', 'ten']] would change the string
 * "{0,number,integer} items selected out of {1,number,integer}." to "Zero items selected out of ten."
 *
 * If after all attempts en-US does not exist either, returns undefined
 */
export declare const katTranslator: <T extends Translations>(strings: T) => (stringId: keyof T, options?: Record<string, string>, locale?: string, pluralOptions?: {
    quantity: 'one' | 'few' | 'many' | 'other';
    replacers: [string, string][];
}) => any;
export {};
