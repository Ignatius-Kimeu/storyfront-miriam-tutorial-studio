# Miriam Tutorial Studio — Storyfront project context

A briefing for anyone picking this build up cold. Everything needed to continue the work
without access to the original conversation.

---

## 1. The business

| | |
|---|---|
| **Business name** | MiriamTutorial Studio (Google) / "MIRIAM TUTORIAL MAKEUP STUDIO" (her own description) |
| **Owner / operator** | Miriam Muhamba |
| **Category** | Make-up artist — bridal, events, hair & wigs, makeup training |
| **Address** | 21 Sinza Madukani, Dar es Salaam 16102, Tanzania |
| **Google rating** | 5.0 ★ from 3 reviews |
| **Hours** | See §6 — only partially verified |
| **WhatsApp + phone** | +255 797 792 115 (both, per client decision — see §6) |
| **Email** | Miriam.muhamba@gmail.com |
| **Tagline** | "Where Beauty Meets Luxury" (from her own logo) |

**This business is in Tanzania, not Kenya.** The original lead brief implied the usual
Kenyan context; the Google listing, her TikTok bio and her IG bio all place her in Dar es
Salaam. Phone numbers are +255, and pricing conversations are in TZS.

### Her accounts

| Platform | Handle | Following | Role |
|---|---|---|---|
| Instagram | [@miriamtutorial_studio](https://www.instagram.com/miriamtutorial_studio/) | 4,556 | The studio / business account |
| Instagram | [@miriam_tutorial](https://www.instagram.com/miriam_tutorial/) | 45.7K | Her personal creator brand |
| TikTok | [@miriamtutorial_studio](https://www.tiktok.com/@miriamtutorial_studio) | 3,393 | Studio |
| TikTok | [@miriam_tutorial](https://www.tiktok.com/@miriam_tutorial) | 22.6K, 396.7K likes | Personal creator |
| YouTube | `youtube.com/channel/UCOC2BbnL5B8TIr-r4tigLRA` | — | Linked from personal IG; not used on the site |

The site leads with the studio accounts and links the personal ones as a secondary
"follow Miriam herself" line in the footer. That split was a deliberate call: the personal
account carries roughly ten times the audience, so dropping it would forfeit real social
proof, but leading with it would blur the business identity.

---

## 2. Branch & tier

- **Branch A** — no existing website. Confirmed: no site appears in search, and every link
  in her bios points at `wa.me/255797792115`. She has never had a site to be dated.
- **Tier: Premium** — full-service, six pages plus one functional feature.
- **The one Premium feature: an appointment-request flow** (option (a) in the spec).

**Why that feature and not the other two.** She is a solo operator, so a real slot-booking
calendar is wrong per the Fade Masters precedent. More to the point, she already publishes a
booking policy telling clients exactly what to send her — greeting, name, date, time,
location, occasion, then a 50% deposit — and separately posts that DMs get missed and
clients should use WhatsApp instead. The booking wizard is that policy turned into a form:
it asks for precisely those fields, in her order, and hands her a correctly-formatted
WhatsApp message. It solves a problem she has publicly complained about, which makes it the
easiest feature to sell on a call.

---

## 3. Brand identity

There is a real logo (`images/logo.jpg`): a high-contrast serif "MIRIAM" wordmark with
letterspaced "TUTORIAL STUDIO" beneath it and the tagline in italics, near-black on an
ivory ground. Colours were pixel-extracted from it and from her Wedding Culture Awards post.

### Palette

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0B0A0A` | Primary dark ground and body text |
| `--porcelain` | `#F8F4F1` | Page background (straight from the logo's field) |
| `--cream` | `#ECE3D5` | Secondary light ground, award band |
| `--copper` | `#905A34` | **Accent on light surfaces** — text, links, buttons |
| `--gold` | `#D3B26D` | **Accent on dark surfaces** — text, buttons, icons |
| `--champagne` | `#DFCB9F` | Gold hover state |
| `--muted` / `--muted-dark` | `#6B6560` / `#A79C90` | Body copy on light / dark |

**Why the accent is split across two values.** The logo is essentially black and white, so
the accent came from the award graphic's bronze family. Measured against the two grounds:

| Candidate | On `#0B0A0A` | On white |
|---|---|---|
| Bronze `#9A6D4A` | 4.39:1 | 4.51:1 |
| Champagne gold `#D3B26D` | 9.75:1 | **2.03:1 — fails** |
| Copper `#905A34` | 3.48:1 | 5.68:1 |

No single value clears AA on both grounds. So copper carries light sections and champagne
carries dark ones — same hue, two calibrated values, reading as one warm metallic. If you
add a component, honour that rule: **never put `--gold` text on a light background.**

### Type

- Display: **Playfair Display** (400/500 + italic) — high-contrast serif echoing the wordmark.
- UI and body: **Jost** (300/400/500) — geometric sans; its wide-tracked caps mirror the
  "TUTORIAL STUDIO" lockup. Small caps at `.34em` tracking are the recurring motif (`.eyebrow`).
- Both from Google Fonts.

Favicon is generated from the wordmark's M (`images/favicon-32.png`, `favicon-180.png`).

---

## 4. Pages built

All six share `styles.css` and `app.js` — downloaded and cached once across the whole site.

| File | What's on it |
|---|---|
| `index.html` | Full-height hero, award band, studio intro, proof band, four-service snapshot, eight featured photos, booking teaser |
| `services.html` | Full service list, where-she-works split, booking policy, pricing note |
| `about.html` | Miriam's story, the award, reach, six photos, how she works |
| `gallery.html` | All 33 photos, masonry grid + fullscreen lightbox |
| `films.html` | 7 reels in a masonry grid, sound toggle + fullscreen per card |
| `contact.html` | **The booking wizard**, studio details, live Google Maps embed |

No `book.html` — the wizard lives at the top of `contact.html` so booking, map, hours and
contact details sit together. The header's "Book now" CTA points there.

Footer carries no page-to-page navigation by design; that's the header's job.

---

## 5. Content inventory

### Services (verbatim from her own Google Business description)

Makeup application (all occasions) · Bridal makeup · Hair styling & wig installation ·
1-on-1 & group makeup classes. Home/hotel service ("makeup at your doorstep"). Appointment
only, 50% deposit to confirm, no refunds, available to travel.

### Photos — 33, all from her Instagram

Each ships as WebP with a JPEG fallback at three sizes — `-sm` (440px) and `-md` (860px)
for the masonry grid via `srcset`, plus a 1400px version for the lightbox. Every photo also
has a written title and caption used by the lightbox. The 33-photo gallery transfers roughly
740KB of imagery. Grouped by slug prefix:

- `bridal-*` (8) — veil/crystal bride (**the hero image**), beaded ivory, pearl-pinned,
  tulle at window, high-neck lace, bouquet, tulle on bed, outdoor gown
- `bridal-party-robes` — bride plus her whole party
- `traditional-*` (7) — lilac shayla, orange gele, black gele, red hijab, blue kaftan,
  henna hands, red-and-gold
- `glam-*` (10) — emerald/gold (**the OG image source**), emerald profile, pink henna,
  yellow lace, long waves, brown waves, gold bob, white robe, finger waves, sleek white
- `prep-*` (4) and `bts-setting-spray` — behind-the-chair
- `graduation-*` (2)
- `award-wedding-culture` — the awards graphic

### Videos — 7 reels

Compressed to 540px wide, H.264 CRF 30, faststart, AAC 72k — roughly 14MB total, lazy-loaded
and only fetched when scrolled into view. Each has a poster frame extracted at 0.8s.

Named by their view counts, displayed rounded with a "+": 186K+, 100K+, 73K+, 31K+, 29K+,
15K+, 11K+.

### Reviews

**No review text is used anywhere on the site, and none was invented.** Her Google listing
shows 5.0 from 3 reviews but the review bodies weren't retrievable. The site displays the
rating and links out. If you later obtain real review text, the proof band on `index.html`
and the contact section are where it belongs.

---

## 6. Flagged, unconfirmed, or open

Each of these is also commented in the code at the point it matters.

1. **Two phone numbers exist.** `0797 792 115` appears in her IG bio ("WhatsApp/Call to
   Book") and TikTok bio; `0717 722 931` is on her Google listing and her booking-policy
   card. **Client instruction was to use +255 797 792 115 for both WhatsApp and calls**, so
   that is what is wired throughout. The Google listing number is currently unused —
   worth asking Miriam whether the listing needs correcting.

2. **Two email addresses exist.** `Miriam.muhamba@gmail.com` (booking-policy card) is wired
   into the booking form and footer. `miriamtutorial@gmail.com` (personal creator IG) is
   not used.

3. **Hours are only half-verified.** Google showed "Open · Closes 11 pm" for the day it was
   checked, with no opening time and no per-day breakdown. The site says only "By
   appointment only · daily, until 11pm". Get the real hours from Miriam and make this
   specific.

4. **The award could not be independently verified.** The Wedding Culture Awards graphic
   naming her in the Top Ten Wedding Makeup Artists comes from her own Instagram; no
   second source for the awards list was found. It is presented as what it is — a feature
   she posted. The client confirmed it is genuine and asked for it to lead. Flagged here so
   nobody later assumes it was audited.

5. **No pricing anywhere.** She has never published rates on any platform, so none are
   quoted. `services.html` says rates depend on occasion, number of faces and travel.
   Replace with a real list the moment she supplies one.

6. **The videos are most likely from her personal @miriam_tutorial account**, not the
   studio account — the view counts far exceed the studio account's typical numbers. Client
   confirmed they are hers and cleared them for use.

7. **The "Leave us a review" link is a Maps search URL, not a Place-ID deep link.** Her
   Google Place ID wasn't obtainable. It opens her listing, where the review button is one
   tap away. Swap in `https://search.google.com/local/writereview?placeid=<ID>` once you
   have the ID. It is never rating-gated.

8. **Brand name is inconsistent across her platforms** — "MIRIAM MAKEUP", "MIRIAMTUTORIALS",
   "MiriamTutorial Studio", "MIRIAM TUTORIAL MAKEUP STUDIO". The site standardises on
   **Miriam Tutorial Studio**. This inconsistency is itself a pitch hook.

---

## 7. Technical structure

```
/
├── index.html  services.html  about.html
├── gallery.html  films.html  contact.html
├── styles.css          shared, all six pages
├── app.js              shared, all six pages
├── og-image.jpg        1200×630 brand card
├── images/             34 photos × 6 variants (webp+jpg at sm/md/full),
│                        7 video posters (jpg+webp), logo, 2 favicons
└── videos/             7 compressed reels
```

Static only — no backend, no build step, no dependencies beyond Google Fonts. Deploys as-is
to GitHub Pages.

### Behaviour in `app.js`

- Preload splash with the logo, fading on load
- Smart sticky header — hides scrolling down, returns on any upward scroll
- Mobile nav panel (solid background, no `backdrop-filter` — it breaks fixed mobile nav in Chromium)
- Scroll reveal via IntersectionObserver. **Uses `threshold: 0`, deliberately:** the gallery
  grid is taller than the viewport, and any ratio above 0 can never be satisfied by an
  element that big — it silently left the whole gallery invisible. Don't reintroduce a ratio.
- Photo lightbox — prev/next, counter, title + caption, Esc, backdrop click, focus return.
  Serves WebP where the browser supports it, JPEG where it doesn't.
- Films — muted autoplay on scroll into view, per-card sound toggle, per-card fullscreen,
  and only one reel may have sound at a time
- The booking wizard (below)
- Everything respects `prefers-reduced-motion`

### The booking wizard

Five steps on `contact.html`: occasion → date & time → location → your details → review.
Per-step validation with inline errors that clear on edit; the summary step shows exactly
what will be sent. Two submit paths — **WhatsApp** (`wa.me` with a pre-filled message) and
**email** (`mailto:` with subject and body). Nothing sends without a deliberate click.

The message is assembled in the order her booking policy asks for it, and closes by
acknowledging the 50% deposit. Verified output:

```
Hello Miriam,

I would like to book Miriam Tutorial Studio.

Name: Asha Mrisho
Occasion: Bridal
Date: Saturday, 19 December 2026
Time: 9:30 am
Location: At a hotel — Hyatt Kilimanjaro
Faces to make up: 3
Phone: 0712 345 678
Notes: Bride plus two maids. Would like a trial first.

I understand a 50% deposit confirms the booking.

Sent from the Miriam Tutorial Studio website.
```

---

## 8. QA performed

Manual code review plus a scripted Playwright pass at 390px and 1440px across all six pages:
zero console errors, zero page errors, zero horizontal overflow, all 142 local asset
references resolving, no tag mismatches. Interaction tests cover wizard validation (empty
steps correctly blocked), the full five-step flow, the generated WhatsApp URL, lightbox
open/next/counter/Escape, and the mobile nav.

Three real bugs were found by that pass and fixed: the header CTA rendering ink-on-ink
(because `.nav a` outranks `.btn`), the hero's ghost button and eyebrow using light-mode
colours over a dark image, and the scroll-reveal threshold bug described above.

**The Google Maps embed cannot render over `file://`** — it only appears once served. Confirm
it on the live URL.

### The masonry grids

Home, about, gallery and films use a CSS multi-column masonry (`column-count`): two columns
on mobile, three on tablet, four on desktop. CSS grid can't do this yet — `grid-template-rows:
masonry` isn't broadly supported — and multi-column is the robust, JS-free way to get it.

**One thing to know before editing it.** Her photos are almost all 3:4 (26 of them) or 4:5
(7), a spread of only about 6% in height. Natural aspect ratios alone therefore produced
columns that stayed locked in rows — visually identical to a plain grid. So each tile gets a
shape class `r0`–`r4` on a five-step rhythm (3:4, 1:1, 4:5, 2:3, 3:4). Five doesn't divide
evenly into the per-column count, so adjacent columns start on different steps and stay out
of phase down the page. Crops are anchored at `object-position: 50% 26%` because faces sit
in the upper half of a portrait — a square crop takes it off the bottom, never the face.

If you swap in photos with genuinely varied proportions, you can drop the shape classes and
let the natural ratios do the work.

---

## 9. Regenerating

The pages were emitted from `_pages.py`, images from `_process.py`, the OG card from
`_og.py`, and QA from `_qa.py`. These are **build tooling, not part of the site** and are not
deployed. If you change shared markup — header, footer, meta — edit `_pages.py` and re-run it
rather than hand-editing six files, or the pages will drift apart.
