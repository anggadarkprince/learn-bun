import { PrismaClient } from './src/generated/prisma'

const prisma = new PrismaClient();

const contact = await prisma.contact.create({
    data: {
        name: 'Angga Ari',
        email: 'angga@mail.com',
        phone: '088811122322'
    }
});

console.info(contact);
