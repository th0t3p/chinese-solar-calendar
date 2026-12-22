import { type SymbolInfo, type TermInfo, type Element } from './glossary.js';
export * from './glossary.js';
export type DateInput = Date | string;
export interface CalendarOptions {
    offsetMinutes?: number;
}
export interface SolarTerm extends TermInfo {
    instant: string;
}
export interface Pillar {
    index: number;
    hanzi: string;
    pinyin: string;
    stem: Readonly<SymbolInfo>;
    branch: Readonly<SymbolInfo>;
}
export interface GanZhi {
    solarYear: number;
    year: Pillar;
    month: Pillar;
    day: Pillar;
    offsetMinutes: number;
    dayBoundary: 'midnight';
}
export declare function getYearSolarTerms(year: number): readonly SolarTerm[];
export declare function getSolarTerm(input: DateInput, options?: CalendarOptions): {
    current: SolarTerm;
    next: SolarTerm;
    elapsedMilliseconds: number;
    remainingMilliseconds: number;
};
export declare function getGanZhi(input: DateInput, options?: CalendarOptions): GanZhi;
export declare function getZodiac(input: DateInput, options?: CalendarOptions): {
    english: string;
    hanzi: string;
    branch: Readonly<SymbolInfo>;
    solarYear: number;
};
export interface ElementShare {
    element: Element;
    count: number;
    proportion: number;
    percentage: number;
}
export declare function getFiveElementsProfile(input: DateInput, options?: CalendarOptions): {
    shares: ElementShare[];
    dominant: Element[];
    interpretation: string;
};
