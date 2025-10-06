const passwordHash = await Bun.password.hash('secret', {
    algorithm: 'bcrypt',
    cost: 10
});
console.log(passwordHash);

const result = await Bun.password.verify('secret', passwordHash);
console.log(result);
