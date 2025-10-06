import {describe, it, expect} from 'bun:test';
import {greeting} from "../src/helper.ts";

describe('Bun test runner', () => {
    it('should support unit test', async () => {
        const response = greeting('Angga');
        expect(response).toBe('Hello Angga');
    });
    it('should support unit test with empty value', async () => {
        const response = greeting();
        expect(response).toBe('Hello there');
    });
})
