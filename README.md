# SuccessUpgrade.ai — Business Blueprint

Three views of one operating system, built with Next.js + tldraw.

## The 3 Views

| URL                          | What it is                                              | Audience            |
|------------------------------|---------------------------------------------------------|---------------------|
| `/`                          | **Polished landing version** — editorial dark mode      | Public (eventually) |
| `/blueprint`                 | **Interactive tldraw canvas** — zoom, pan, edit         | Internal + clients  |
| `/client-template`           | **Blank shell** for cloning into new client engagements | Internal only       |

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll land on the polished version. Click **OPEN INTERACTIVE CANVAS** in the header to switch to the tldraw view.

## Editing your blueprint content

ALL content for your blueprint lives in one file:

```
app/blueprint/data.ts
```

Open that file, edit the text, save, refresh your browser. No design work needed. The rows[] array structure lets you:
- Add/remove sections
- Reorder bands
- Adjust how wide each section is (`span: 1 | 2 | 4`)

## Using the client template for new prospects

The client template lives at `app/client-template/`. To use it:

1. Duplicate the folder: `app/client-template/` → `app/clients/[client-name]/`
2. Rename the imports inside
3. Conduct the Blueprint Session founder interview (~90 minutes)
4. Replace every `[PLACEHOLDER]` with their real answer
5. Deploy to a subdomain or `/client/[name]` route

## Deploying

```bash
npm install -g vercel
vercel
```

Or push to GitHub and connect at vercel.com — auto-deploys on every push.

### Recommended subdomain structure

- `successupgrade.ai/blueprint` → your own blueprint (this version)
- `[client].com/blueprint` → each client's deployed blueprint
- `successupgrade.ai/template` → public preview of the offer

## File structure

```
app/
├── layout.tsx                       # Root layout (don't touch)
├── page.tsx                          # Polished landing version
├── blueprint/
│   ├── page.tsx                      # Route handler for /blueprint
│   ├── BlueprintCanvas.tsx           # tldraw renderer
│   └── data.ts                       # ⭐ YOUR CONTENT
└── client-template/
    ├── page.tsx                      # Client template landing
    └── data.ts                       # ⭐ BLANK TEMPLATE
```
