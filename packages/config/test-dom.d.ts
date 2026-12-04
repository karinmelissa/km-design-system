/* eslint-disable @typescript-eslint/no-explicit-any -- test helpers: Atomico vnodes and fixture elements are untyped, specs narrow them */
/** Renders a vnode into the per-test container and returns the rendered element. */
export declare function fixture<E = any>(vnode: any): E;
