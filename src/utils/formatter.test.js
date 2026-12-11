import { describe, expect, it } from 'vitest';

import { formatTimeToString, slugToTitle, toSeconds } from '@/utils/formatter.js';

describe('toSeconds', () => {
    it('converts minutes and seconds to seconds', () => {
        expect(toSeconds('4:00')).toBe(240);
        expect(toSeconds('0:35')).toBe(35);
    });
});

describe('slugToTitle', () => {
    it('turns a slug into title case words', () => {
        expect(slugToTitle('full-body-ignite')).toBe('Full Body Ignite');
    });
});

describe('formatTimeToString', () => {
    it('shows seconds under a minute', () => {
        expect(formatTimeToString(59)).toBe('0:59 Seconds');
    });

    it('shows minutes from one minute, singular at exactly one', () => {
        expect(formatTimeToString(60)).toBe('1:00 Minute');
        expect(formatTimeToString(125)).toBe('2:05 Minutes');
    });

    it('shows hours and minutes from one hour, singular at exactly one', () => {
        expect(formatTimeToString(3600)).toBe('1:00 Hour');
        expect(formatTimeToString(7260)).toBe('2:01 Hours');
    });
});
