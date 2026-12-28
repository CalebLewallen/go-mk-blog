# Svelte site

```bash
npm install
npm run dev
npm run build
```

Posts live in `src/content/posts`. Re-copy them from the repo `posts/` folder with:

```bash
node scripts/migrate-posts.mjs
```

The production build is static HTML in `build/`. See `deploy/nginx.conf` for homelab hosting.
