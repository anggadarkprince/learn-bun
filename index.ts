console.log("Hello via Bun!");

// running file:
// bun run index.ts
// bun --watch run index.ts

// add & install dependency:
// bun add react

// install existing bun project
// bun install

// install production dependencies:
// bun install --production

// update dependencies:
// bun update

// run test:
// bun test
// bun test --watch

// package runner, similar to npx
// bunx tsc --version
// bunx cowsay wow

// build project:
// bun build hello.ts --outdir dist
// bun build hello.ts --outdir dist --minify
// bun build hello.ts --outdir dist --minify --sourcemap
// add runtime in the app (can run without install bun in os)
// bun build hello.ts --compile --outfile hello --minify --sourcemap
