/* eslint-disable @typescript-eslint/no-explicit-any -- test helpers: Atomico vnodes and fixture elements are untyped, specs narrow them */
/** `h` that keeps positional children (Atomico 2.2.0's drops them). */
export declare const h: (type: any, props?: any, ...children: any[]) => any;
/** Tagged template that builds Atomico virtual nodes (htm bound to `h`). */
export declare const html: (strings: TemplateStringsArray, ...values: unknown[]) => any;
