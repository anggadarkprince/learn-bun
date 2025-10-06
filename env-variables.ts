const database: object = {
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'database',
}

console.info(database);

// to run env.production run
// export NODE_ENV=production && bun run env-variables.ts
// default use .env for specific environment .env.[NODE_ENV]
