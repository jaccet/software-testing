import { add, divide } from '../src/calculator.js';

describe('add', () => {
    it('adds two positive numbers', () => {
        expect(add(2,3)).toBe(5);
    });

    it('adds negative numbers', () => {
        expect(add(-2,-3)).toBe(-5);
    });

    it('throws when inputs are not numbers', () => {
        expect(() => add('2', 3)).toThrow('add expects two numbers');
    });
});

describe('divide', () => {
    it('divides numbers where divisor not 0', () => {
        expect(divide(3,2)).toBe(1.5);
        expect(divide(3,1)).toBe(3);
        expect(divide(0,2)).toBe(0);
    });

    it('throws when an input is not a number type', () => {
        expect(() => divide('2',3)).toThrow('Both arguments must be numbers');
        expect(() => divide(2,'3')).toThrow('Both arguments must be numbers');
    });

    it('throws when argument is null', () => {
        expect(() => divide(null,0)).toThrow('Both arguments must be numbers');
    });

    it('throws when an input is of type NaN', () => {
        expect(() => divide(NaN,3)).toThrow('Arguments cannot be NaN');
        expect(() => divide(3,NaN)).toThrow('Arguments cannot be NaN');
    });

    it('throws when divisor is 0', () => {
        expect(() => divide(2,0)).toThrow('Division by zero is not allowed');
    });
});