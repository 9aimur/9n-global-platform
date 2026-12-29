# Brand and design system

Source of truth: `brand/9N-Global-Website-Brand-Sheet.pdf` and the eight supplied logo files. Nothing here is invented. Code values are in `brand/tokens.css`.

## Colours

| Token | Hex | Use |
|---|---|---|
| 9N Blue | #0F3F96 | Main colour, hero, footer, second button, current menu item |
| 9N Orange | #F07D1A | Main button and small highlights, never a whole section |
| Sky Blue | #2E6BD1 | Hover, second blue |
| Light Blue | #BFD3F5 | Text and lines on 9N Blue only |
| White / Light grey | #FFFFFF / #F4F6FA | Page sections, in turn |
| Border | #E2E7F0 | Card outlines |
| Headings / Body / Notes | #0B1F44 / #3B4658 / #6A7487 | Text |

The sheet says to use only these colours, so portal status labels and error messages also use them, always with words and an icon rather than colour alone.

## Type

Inter only, self-hosted. Page titles 800, section headings and buttons 700, menu 600, body 400 at 16px.

## Logo use

| Place | File |
|---|---|
| Website header, portal sign-in | Horizontal on White |
| Footer | Horizontal on Blue |
| Home hero | 9n-logo-3d |
| Browser tab and phone icon | Profile Picture Blue |
| Small spaces on white | Profile Picture White |

## Findings to know about

1. **White text on the orange button is hard to read for some people.** Its contrast is 2.74:1; the accessibility guideline asks for 4.5:1 (3:1 for large text). The Headings colour on the same orange is 5.92:1. The previews follow the brand sheet (white). Changing it is the owner's decision.
2. **Orange text on 9N Blue is 3.52:1**, enough for large text only. The logo tagline is exempt, but we will not set small orange text on blue.
3. **Small-notes grey on light grey is 4.35:1**, just under the guideline. We use that grey on white only, and Body text colour on light grey.
4. **Logo files.** Seven original PNG files were taken from the live website, so their quality is full. The 3D logo came from the owner's upload at 1024 x 1024.
5. The logo files have wide empty margins. The site crops the empty margin through layout; the artwork itself is not changed.
