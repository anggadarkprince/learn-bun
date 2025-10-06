import {z} from 'zod';

const loginSchema = z.object({
    username: z.email().min(1).max(50),
    password: z.string().min(1).max(50),
})

const request = {
    username: 'angga@mail.com',
    password: 'secret'
}
loginSchema.parse(request);
