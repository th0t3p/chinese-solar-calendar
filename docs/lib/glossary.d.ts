export type Element = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type Polarity = 'Yang' | 'Yin';
export interface SymbolInfo {
    hanzi: string;
    pinyin: string;
    english: string;
    polarity: Polarity;
    element: Element;
}
export declare const ELEMENTS: readonly Element[];
export declare const STEMS: readonly Readonly<SymbolInfo>[];
export declare const BRANCHES: readonly Readonly<SymbolInfo>[];
export interface TermInfo {
    hanzi: string;
    pinyin: string;
    english: string;
    longitude: number;
    isJie: boolean;
}
export declare const SOLAR_TERMS: readonly Readonly<TermInfo>[];
export declare const FIVE_ELEMENTS: readonly Readonly<unknown>[];
