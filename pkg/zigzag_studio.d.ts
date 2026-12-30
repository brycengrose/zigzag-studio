/* tslint:disable */
/* eslint-disable */

/**
 * Starts the studio on a page's canvas (see `web/index.html`).
 */
export function start(canvas: HTMLCanvasElement): void;

/**
 * Read everything saved in the browser's storage before the studio starts.
 */
export function zigzag_preload_session(): Promise<any>;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly hypot: (a: number, b: number) => number;
    readonly start: (a: any) => void;
    readonly zigzag_preload_session: () => any;
    readonly main: (a: number, b: number) => number;
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke___js_sys_5c7fc5f0749a6522___Function_fn_wasm_bindgen_45717fb1075a396c___JsValue_____wasm_bindgen_45717fb1075a396c___sys__Undefined___js_sys_5c7fc5f0749a6522___Function_fn_wasm_bindgen_45717fb1075a396c___JsValue_____wasm_bindgen_45717fb1075a396c___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke___wasm_bindgen_45717fb1075a396c___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_45717fb1075a396c___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke___core_6a51abefd5362b2___result__Result_____wasm_bindgen_45717fb1075a396c___JsValue___true_: (a: number, b: number) => [number, number];
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke___js_sys_5c7fc5f0749a6522___Array______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke___js_sys_5c7fc5f0749a6522___Array______true__5: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_45717fb1075a396c___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly __wbindgen_malloc_command_export: (a: number, b: number) => number;
    readonly __wbindgen_realloc_command_export: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free_command_export: (a: number, b: number, c: number) => void;
    readonly __externref_table_alloc_command_export: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_exn_store_command_export: (a: number) => void;
    readonly __wbindgen_destroy_closure_command_export: (a: number, b: number) => void;
    readonly __externref_table_dealloc_command_export: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
