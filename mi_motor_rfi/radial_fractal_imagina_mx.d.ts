/* tslint:disable */
/* eslint-disable */

export class PointXYZ {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    x: number;
    y: number;
    z: number;
}

export class RfiCloud {
    free(): void;
    [Symbol.dispose](): void;
    add_point(x: number, y: number, z: number, cx: number, cy: number, cz: number, r_max: number, bits: number): void;
    apply_security_key(key: Uint8Array): void;
    compute_resonance(): void;
    count_points(): number;
    static from_bytes(bytes: Uint8Array): RfiCloud;
    get_point_at(i: number, cx: number, cy: number, cz: number, r_max: number, bits: number): PointXYZ;
    constructor();
    to_bytes(): Uint8Array;
    resonance_base: number;
}

export function get_author_info(): string;

export function pfr_decode_point(hash: bigint, cx: number, cy: number, cz: number, r_max: number, bits: number): PointXYZ;

export function pfr_encode_point(x: number, y: number, z: number, cx: number, cy: number, cz: number, r_max: number, bits: number): bigint;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_get_pointxyz_x: (a: number) => number;
    readonly __wbg_get_pointxyz_y: (a: number) => number;
    readonly __wbg_get_pointxyz_z: (a: number) => number;
    readonly __wbg_pointxyz_free: (a: number, b: number) => void;
    readonly __wbg_rficloud_free: (a: number, b: number) => void;
    readonly __wbg_set_pointxyz_x: (a: number, b: number) => void;
    readonly __wbg_set_pointxyz_y: (a: number, b: number) => void;
    readonly __wbg_set_pointxyz_z: (a: number, b: number) => void;
    readonly get_author_info: () => [number, number];
    readonly pfr_decode_point: (a: bigint, b: number, c: number, d: number, e: number, f: number) => number;
    readonly pfr_encode_point: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => bigint;
    readonly rficloud_add_point: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => void;
    readonly rficloud_apply_security_key: (a: number, b: number, c: number) => void;
    readonly rficloud_compute_resonance: (a: number) => void;
    readonly rficloud_count_points: (a: number) => number;
    readonly rficloud_from_bytes: (a: number, b: number) => number;
    readonly rficloud_get_point_at: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
    readonly rficloud_new: () => number;
    readonly rficloud_to_bytes: (a: number) => [number, number];
    readonly __wbg_set_rficloud_resonance_base: (a: number, b: number) => void;
    readonly __wbg_get_rficloud_resonance_base: (a: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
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
