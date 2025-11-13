export interface Constructor<T> {
    new (...args: any[]): T;
}
/**
 * From the Decorators proposal supported by babel.
 *
 * @see https://babeljs.io/docs/en/babel-plugin-proposal-decorators
 * @see https://github.com/wycats/javascript-decorators/blob/master/README.md
 *
 * NOTE: TC39 has come up with a new decorators proposal,
 * https://github.com/tc39/proposal-decorators. This scraps the experimental
 * proposal currently implemented by babel. They recommend sticking with the
 * legacy implementation for now, but, unfortunately, lit doesn't support the
 * legacy implementation. So we're stuck in this limbo of using a deprecated
 * form of decorators until either lit supports legacy, or babel implements the
 * new proposal.
 */
export interface ClassElement {
    kind: 'field' | 'method';
    key: PropertyKey;
    placement: 'static' | 'prototype' | 'own';
    initializer?: (...args: any[]) => any;
    extras?: ClassElement[];
    finisher?: <T>(clazz: Constructor<T>) => undefined | Constructor<T>;
    descriptor?: PropertyDescriptor;
}
export declare type Decorator = (descriptor: ClassElement | Object, name?: PropertyKey) => any;
