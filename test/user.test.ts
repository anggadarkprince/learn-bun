import {describe, it, expect} from 'bun:test';
import {User} from "user/User.ts";

describe('User package', () => {
    it('should accessible from main package', async () => {
        const user = new User('1', 'Angga', 'angga@mail.com');
        expect(user.name).toBe('Angga');
    });
})
