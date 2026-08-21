# Images

Every image on the site lives in this one folder and is referenced as `/images/<filename>`.

## Required

| File | Used by | Notes |
|---|---|---|
| `profile.jpg` | About Me section | **Add this one.** Portrait crop, roughly 3:4 (e.g. 900×1200). Until it exists the section shows an "SG" monogram placeholder instead of a broken image. |

The path is set once in [`src/lib/site.ts`](../../src/lib/site.ts) as `profileImage`. Use a `.webp`
or `.png` instead if you prefer — just update that value to match.

## Optional: project screenshots

Project galleries are empty on purpose. To add screenshots for a project:

1. Drop the files here with a project prefix, e.g. `spark-1.webp`, `spark-2.webp`.
2. Open `src/lib/projects.ts` and list them on that project:

```ts
images: ['/images/spark-1.webp', '/images/spark-2.webp'],
hoverImage: '/images/spark-1.webp',
```

`hoverImage` is the thumbnail on the projects list. While it is an empty string the
list renders a typographic title card instead, so nothing looks broken.

**The Collaborative Whiteboard project is intentionally image-free — leave its arrays empty.**

Screenshots look best as `.webp` at around 1920×923 (the aspect the cards are cut to).
