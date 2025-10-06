import {describe, it, expect} from 'bun:test';

describe('Web API', () => {
    it('should support Fetch', async () => {
        const response = await fetch('https://google.com');
        expect(response.status).toBe(200);
        expect(response.headers.get('Content-Type')).toContain('text/html');
        expect(await response.text()).toContain('google.com');
    });
})
