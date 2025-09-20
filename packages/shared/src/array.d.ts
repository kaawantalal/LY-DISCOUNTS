export declare const chunk: <T>(array: T[], size: number) => T[][];
export declare const unique: <T>(array: T[]) => T[];
export declare const uniqueBy: <T, K>(array: T[], keyFn: (item: T) => K) => T[];
export declare const groupBy: <T, K extends string | number | symbol>(array: T[], keyFn: (item: T) => K) => Record<K, T[]>;
export declare const sortBy: <T>(array: T[], ...keyFns: ((item: T) => string | number)[]) => T[];
export declare const findBy: <T, K>(array: T[], keyFn: (item: T) => K, value: K) => T | undefined;
export declare const filterMap: <T, U>(array: T[], fn: (item: T) => U | null | undefined) => U[];
export declare const partition: <T>(array: T[], predicate: (item: T) => boolean) => [T[], T[]];
export declare const shuffle: <T>(array: T[]) => T[];
export declare const sample: <T>(array: T[], count: number) => T[];
export declare const randomItem: <T>(array: T[]) => T | undefined;
export declare const flatten: <T>(array: (T | T[])[]) => T[];
export declare const intersection: <T>(array1: T[], array2: T[]) => T[];
export declare const difference: <T>(array1: T[], array2: T[]) => T[];
export declare const union: <T>(...arrays: T[][]) => T[];
export declare const arraysEqual: <T>(array1: T[], array2: T[]) => boolean;
export declare const moveItem: <T>(array: T[], fromIndex: number, toIndex: number) => T[];
export declare const range: (start: number, end: number, step?: number) => number[];
export declare const sum: (numbers: number[]) => number;
export declare const average: (numbers: number[]) => number;
export declare const minMax: (numbers: number[]) => {
    min: number;
    max: number;
} | null;
export declare const paginate: <T>(array: T[], page: number, pageSize: number) => {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
};
//# sourceMappingURL=array.d.ts.map