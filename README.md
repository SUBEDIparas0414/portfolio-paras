# Parash Subedi portfolio

Next.js + Tailwind. No database.

## Run it

```bash
npm install     # first time only
npm run dev     # opens on http://localhost:3000
```

## Add project screenshots

Drop the files in the project's folder. They appear by themselves. The file name becomes the caption, and a number in front sets the order (`02-admin-dashboard.png` shows second, as "Admin dashboard").

| Folder | Project |
|---|---|
| `public/projects/sns` | SNS |
| `public/projects/trio-order` | Trio-Order |
| `public/projects/cloudcafe` | CloudCafe |

Use PNG, JPG or WebP about 1600 px wide and under 500 KB, or short MP4 clips. Cloudflare Pages does not accept a file over 25 MB.

## Change text and links

Everything is in `lib/data.ts`: name, email, social links, projects, skills, education and services. Links left empty (`""`) stay hidden on the website.

- `gh` (top of the file): your GitHub profile. Each project's `github` is its own repository link; leave it `""` to hide the button.
- `live`: a project's website, if it is online. Adds a "Visit website" button.
- To add a project, copy one block in `projects`, give it a new `slug`, and make a folder with that name in `public/projects`.

Your photo is `public/parash.jpg`. Colours are at the top of `app/globals.css`.

## Before going live

1. Set `url` in `lib/data.ts` to your domain. Shared links then show your photo.
2. On Cloudflare Pages use build command `npm run build` and output folder `out`.
