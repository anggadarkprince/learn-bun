const server = Bun.serve({
    port: 3000,
    fetch(req, res) {
        const url = new URL(req.url);
        if (url.searchParams.get('name')) {
            const name = url.searchParams.get('name');
            return new Response(`Hello ${name}`)
        }
        return new Response("Hello Bun!");
    },
});

console.log(`Listening on http://localhost:${server.port} ...`);
