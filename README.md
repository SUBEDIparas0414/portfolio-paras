# Parash Subedi, portfolio

My personal website. It shows the web apps I have built, where I have worked, and how to reach me.

![Home page of the portfolio](docs/preview.webp)

## What is on it

- **Projects:** each project has its own colours, a page with screenshots, and a link to its code
- **Work with me:** the two kinds of projects I take on
- **About, experience and skills**
- **Contact:** WhatsApp, email and phone

| Project | What it is |
|---|---|
| [Dinner House](https://github.com/SUBEDIparas0414/dinner-house) | Restaurant website with WhatsApp ordering and an owner page |
| [Sajilo Nagarik Sewa](https://github.com/SUBEDIparas0414/snsfrontend) | Digital citizenship application platform |
| [Trio-Order](https://github.com/SUBEDIparas0414/Trio-Order) | Food ordering system |
| CloudCafe | Cafe order management system |

## Built with

Next.js 15, React 19, TypeScript and Tailwind CSS. It builds to plain files, so it needs no server or database.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Change text and links

Everything is in `lib/data.ts`: name, email, WhatsApp number, projects, skills, experience and services. Links left empty (`""`) stay hidden.

- `whatsapp`: the number the WhatsApp buttons open, with the country code and no spaces
- `github` and `live`: a project's code and website. Each one adds a button.
- `color` and `ink`: a project's background and text colour

To add a project, copy one block in `projects`, give it a new `slug`, and make a folder with that name in `public/projects`.

## Add screenshots

Put them in `public/projects/<slug>`. They appear by themselves. The file name becomes the caption, and the number in front sets the order: `02-admin-dashboard.webp` shows second, as "Admin dashboard".

Use WebP, JPG or PNG about 1600 px wide and under 500 KB, or short MP4 clips.

## Change photos and logo

| File | Where it shows |
|---|---|
| `public/snowy-steps.webp` and `snowy-steps-small.webp` | Top of the home page (small is for phones) |
| `public/parash-kathmandu-night.webp` | About |
| `public/ps-logo.webp` | Top bar |
| `app/favicon.ico`, `icon.png`, `apple-icon.png` | Browser tab and phone home screen |
| `public/share.jpg` | Preview when the link is shared |

Give a new photo a new file name and update the name in the code. With the same name, browsers may keep showing the old photo. The site's colours are at the top of `app/globals.css`.

## Put it online

1. Set `url` in `lib/data.ts` to your domain, so shared links show the preview picture.
2. On Cloudflare Pages, use the build command `npm run build` and the output folder `out`.

`public/_headers` holds the security rules, which Cloudflare Pages and Netlify read by themselves. If you later load something from another website, such as a map or analytics, add its address there.

## Credits

WhatsApp logo from [Font Awesome Free](https://fontawesome.com) (CC BY 4.0). Typeface: [Anek Devanagari](https://fonts.google.com/specimen/Anek+Devanagari) by Ek Type.
