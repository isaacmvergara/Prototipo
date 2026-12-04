---
name: 717 social creative
description: An independent organic-content studio in Panamá, printed as a winning lottery ticket.
colors:
  granate: "#8F1D1D"
  granate-deep: "#6B1515"
  granate-night: "#3E0C0C"
  papel: "#F3E9DC"
  papel-card: "#F8F1E7"
  papel-deep: "#E9D9C4"
  arena: "#D4A373"
  arena-hover: "#DDB385"
  tinta: "#1E1716"
  tinta-soft: "#5E4F48"
  papel-on-granate: "#F0D9CF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(7rem, 3rem + 13vw, 16rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.05em"
    fontVariation: "'wdth' 75, 'opsz' 96"
  headline:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1.5rem + 2.6vw, 3.75rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 85"
  headline-lg:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.6rem + 4vw, 5.5rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 85"
  title:
    fontFamily: "Bricolage Grotesque, Onest, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 85"
  body:
    fontFamily: "Onest, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Onest, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
    fontFeature: "'tnum'"
rounded:
  print: "3px"
  ticket: "6px"
  tray: "10px"
  round: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section-y: "clamp(5rem, 10vw, 9rem)"
  container: "1280px"
  header-h: "76px"
components:
  button-primary:
    backgroundColor: "{colors.arena}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.ticket}"
    padding: "0.85rem 1.5rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.arena-hover}"
    textColor: "{colors.tinta}"
  button-primary-active:
    backgroundColor: "{colors.granate}"
    textColor: "{colors.papel}"
  button-ink:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.ticket}"
    padding: "0.85rem 1.5rem"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.granate-deep}"
    textColor: "{colors.papel}"
  ticket:
    backgroundColor: "{colors.papel-card}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.ticket}"
  stub:
    backgroundColor: "{colors.granate}"
    textColor: "{colors.papel}"
    padding: "clamp(1.5rem, 2.5vw, 2rem) clamp(1.25rem, 2vw, 1.75rem)"
  fraction-chip:
    textColor: "{colors.granate}"
    typography: "{typography.label}"
    rounded: "{rounded.print}"
    height: "1.7rem"
  fraction-chip-filled:
    backgroundColor: "{colors.granate}"
    textColor: "{colors.papel}"
  choice-row-selected:
    backgroundColor: "{colors.arena}"
    textColor: "{colors.tinta}"
  filter-tab:
    rounded: "{rounded.ticket}"
    padding: "0.55rem 1.1rem"
    height: "44px"
  filter-tab-selected:
    backgroundColor: "{colors.arena}"
    textColor: "{colors.tinta}"
  modal-card:
    backgroundColor: "{colors.papel-card}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.ticket}"
    width: "520px"
---

# Design System: 717 social creative

## Overview

**Creative North Star: "Billete 717"**

The studio's name is already a number, so the site is printed as the winning ticket. Every surface is a piece of security paper or a flat ink field laid on a table: cream paper with fine maroon guilloché, maroon and ink fields sealed by a dark key line, perforations that separate fractions, and serial data set in tabular mono. Display numerals are poster-scale and condensed; everything else stays quiet and legible so the print devices read as craft rather than costume.

Density is editorial and generous: sections breathe on a fluid vertical rhythm, content sits in asymmetric two-column grids, and the colour fields alternate paper, maroon and ink to pace the scroll like the faces of a ticket. Motion is printing, not bouncing: colour plates register left to right, the tómbola reels roll to 717, the stub tears along its perforation. No gradients, no glass.

**Key Characteristics:**
- Cream security paper with a faint fibre noise over the whole page.
- Maroon guilloché rosettes, drawn as hairline SVG, behind display type or empty paper only.
- Flat colour fields (maroon, deep maroon, ink) sealed by a 1.5px ink key line.
- Dashed perforations and punched holes as the only dividers with character.
- Mono tabular serials for every piece of printed data (series, dates, fractions, formats).
- Sand appears only where the visitor acts or chooses.

## Colors

A warm, three-ink print palette: maroon on cream, sealed in near-black ink, with one sand accent reserved for action.

### Primary
- **Ticket Maroon** (granate): the brand ink. Logo, guilloché line-work, display numerals, the hero stub, the services talonario field, serial text on paper, focus rings on light grounds, selection highlight.
- **Closing Maroon** (granate-deep): the final closing field and the ink button's hover. A darker plate that signals the end of the ticket.
- **Maroon Night** (granate-night): ink-shadow tint inside shadows, and serial text sitting on a sand-selected row.

### Secondary
- **Sand** (arena): the single action colour. Primary buttons, the stub's WhatsApp call, the selected row of a choice list (talonario tab, board row, portfolio filter), the targeted catalog ticket outline, and focus rings on dark fields.
- **Sand Lit** (arena-hover): hover state of sand buttons only.

### Neutral
- **Security Paper** (papel): the page ground; also the text colour on maroon and ink fields.
- **Ticket Card** (papel-card): the ticket stock, one step lighter than the page, so tickets lift off the table without a border change.
- **Aged Paper** (papel-deep): the reverse-of-ticket FAQ band, portfolio piece backing, scrollbar track.
- **Key Ink** (tinta): body text, the key line around tickets and buttons, the ink fields (ribbon, results board, process, footer).
- **Soft Ink** (tinta-soft): secondary text on paper (about 6.9:1 on papel).
- **Paper on Maroon** (papel-on-granate): secondary text on maroon fields.

Lines are tinta at reduced alpha: the key line at 0.85, soft rules at 0.16 to 0.25. On ink fields, rules and secondary text are papel at 0.25 and 0.72.

### Named Rules
**The Sand Means Act Rule.** Sand appears only where the user acts or chooses: buttons, the selected option in a choice list, the stub CTA, a targeted ticket, focus on dark grounds. Never as a label, ornament, numeral or decorative bar.

**The Flat Plate Rule.** No gradients as visible styling. Colour arrives in flat plates. Gradients are allowed only as functional masks (punched holes, the tómbola reel fade) or as hard-stop fills that print a solid line (the headline underline, the stub barcode).

**The Key Line Rule.** Paper surfaces that hold content are sealed by a 1.5px ink line. Inner maroon rules at 0.3 to 0.45 alpha separate printed bands inside a ticket.

## Typography

**Display Font:** Bricolage Grotesque (with Onest, system-ui)
**Body Font:** Onest (with system-ui, -apple-system, Segoe UI)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular)

**Character:** A condensed, heavy grotesque with a variable width axis plays the lottery poster; a plain humanist sans carries the reading; a tabular mono prints the data. The three never swap jobs.

### Hierarchy
- **Display** (800, clamp(7rem, 3rem + 13vw, 16rem), 1, width 75): the tómbola 717 and the outlined 717 watermark in the closer (up to 34rem, stroked, no fill). Numerals only.
- **Headline Large** (750, clamp(2.6rem, 1.6rem + 4vw, 5.5rem), 1.02): page-hero h1 and the closer h2. The home hero h1 uses its own clamp (2.4rem to 4.1rem) so the ticket fits the first viewport.
- **Headline** (750, clamp(2.1rem, 1.5rem + 2.6vw, 3.75rem), 1.02): section h2s, always paired with a lead paragraph in a two-column section head.
- **Title** (650 to 750, clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem), width 80 to 92): clause and step h3s, board rows, talonario tabs, FAQ questions, ribbon items, testimonial quotes (500 weight, 1.3 line-height).
- **Body** (400, 1.0625rem, 1.6): reading copy, 36 to 62ch measure; leads step up to body-lg (clamp(1.125rem, 1rem + 0.5vw, 1.375rem)) in soft ink.
- **Label** (JetBrains Mono 500, 0.75rem, 0.08em, uppercase, tabular-nums): every serial: ticket header strips, fractions, formats, prize lines, FAQ numbers, footer bottom line. The microtext line drops to 0.5625rem.

### Named Rules
**The Three Jobs Rule.** Display face for headings and numerals, Onest for reading, mono for printed data. Mono never sets prose; Onest never sets a serial.

**The No Kicker Rule.** No eyebrow or kicker labels above headings. A section head is a heading and its lead, nothing above. The ticket's header serial strip (series, date, edition) is printed data on the ticket itself and is allowed; a mono label floating above an h1 or h2 is not.

**The Real Order Rule.** Number content only when the order is real. Display-scale numerals are for genuine sequences (the four process steps). Unordered content (services, portfolio, testimonials) gets no 01/02/03 section numbering. The FAQ's mono condition numbers are the one sanctioned exception because they are the printed clauses of the ticket reverse.

## Layout

A 1280px container with a fluid gutter (clamp(1.25rem, 4vw, 3rem)) and a fluid section rhythm (clamp(5rem, 10vw, 9rem) top and bottom). The header is fixed at 76px, turns to 96%-opaque paper with a hairline once scrolled, and hides on scroll down.

Sections are asymmetric two-column grids (ratios like 1.4:1, 0.9:1.1, 0.8:1.2), never equal card mosaics. Section heads put the h2 left and the lead right, bottom-aligned. Sticky left columns (reverso intro, board viewer) hold while the right column scrolls. The home hero is one landscape ticket filling most of the first viewport: body around 70%, vertical stub on the right (clamp(230px, 21vw, 290px)). Fields alternate by colour, not by spacing: paper, ink ribbon, paper, ink board, maroon talonario, paper testimonials, aged-paper FAQ, deep-maroon closer, ink footer.

Breakpoints: at 1080px hero, board and talonario collapse to one column and process steps go 2-up; at 860px the nav becomes a right drawer, the stub drops under the ticket body (notches and barcode hidden), section heads stack, and the talonario tabs become a horizontal scroller; at 560px secondary serials in the ticket header are dropped.

## Elevation & Depth

Paper resting on a table. Depth is a hairline plus a long, tight, maroon-tinted drop below the sheet; no ambient glows, no hard offset shadows. Most surfaces are flat fields; only free-standing paper (tickets, fractions, modal, drawer) casts. Hover lifts paper by a few pixels and deepens the drop.

### Shadow Vocabulary
- **Paper** (`box-shadow: 0 1px 0 rgba(30,23,22,0.06), 0 12px 20px -14px rgba(62,12,12,0.4)`): resting tickets, fractions, catalog tickets.
- **Lift** (`box-shadow: 0 2px 0 rgba(30,23,22,0.06), 0 18px 28px -16px rgba(62,12,12,0.45)`): hovered paper, the modal card, the mobile nav drawer.
- **Paper on maroon** (`box-shadow: 0 18px 28px -16px rgba(30,5,5,0.6)`): the service ticket over the maroon talonario field, where the lighter drop would vanish.

### Named Rules
**The Table Rule.** Only loose paper casts a shadow. Colour fields and bands are flat; depth between them comes from plate colour and perforations.

## Shapes

Cut paper: corners barely rounded (6px) on tickets, buttons and frames; 3px on printed chips (fractions, ribbon numbers, service tag); circles for social buttons, notches, avatars, the stamp and include bullets. Separation is drawn with print devices: dashed 2px perforations (stub edge, ticket heads, the active nav link, closer top, footer bottom), semicircular notches biting the ticket at the perforation, a punched-hole row along the top of the FAQ band, and a double inner security frame inside the hero ticket.

### Named Rules
**The Perforation Rule.** A dashed line means "this tears off here": use it where a fraction, stub, head or closing field separates. Plain solid hairlines are for list rows.

**The Guilloché Placement Rule.** Guilloché line-work (hairline rosettes, 0.35 stroke in a 200-unit viewBox) sits only behind display type or empty paper, never under body copy. Page headers carry no rosette. On maroon fields it prints in papel at about 0.16 opacity; on paper in granate.

## Components

### Buttons
Tactile printed blocks with a key line.
- **Shape:** slightly cut corners (6px), 1.5px ink border, 52px min height (44px in the nav), Onest 600 at 1rem.
- **Primary:** sand fill, ink text, optional trailing arrow that nudges 3px on hover.
- **Hover / Active:** hover lightens to Sand Lit; press inverts to maroon with paper text and sinks to 0.97 scale (160ms ease-out). Focus is a 2px maroon outline offset 3px (sand on dark fields).
- **Ink:** ink fill, paper text, hover to Closing Maroon. Used for secondary actions on paper.
- **Line:** transparent with a currentColor border; hover takes an 18% sand wash. Used beside a primary on maroon fields.
- **Text link:** Onest 600 with a 1.5px underline rule; the arrow gap opens and the colour turns maroon on hover.

### Chips
- **Fractions:** mono label in a 3px-cornered maroon outline box; the fraction "you hold" is filled maroon with paper text.
- **Service index (Servicios):** pill links (999px) on ticket card stock with a mono serial; hover fills maroon.
- **Ribbon numbers:** mono numerals on a papel square inside the ink ribbon.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** Ticket Card on paper grounds; maroon for the featured catalog ticket.
- **Shadow Strategy:** Paper at rest, Lift on hover (see Elevation & Depth).
- **Border:** 1.5px key line; internal heads separated by a 2px dashed maroon perforation.
- **Internal Padding:** clamp(1.5rem, 3vw, 2.5rem) for bodies; heads 0.9rem by 1.25rem.

### Navigation
Onest 500 at 0.95rem; the active or hovered link prints a 2px dashed maroon perforation under it (scaleX reveal). The logo is the PNG used as a mask and recoloured maroon (papel in the footer). The nav ends with a compact sand button. Below 860px a 48px key-lined toggle opens a right-hand paper drawer with the Lift shadow and a 420ms drawer curve.

### Choice lists (talonario tabs, results board, portfolio filters)
One component in three dresses: rows or tabs separated by hairlines; the selected option fills sand with ink text and indents slightly; unselected hover takes a 6 to 8% tint. Selection is the only place a list row goes sand.

### Hero Ticket and Stub (signature)
A landscape ticket: printed header strip of mono serials (edition, series and number, today's draw date), headline and lead left, guilloché rosette with the tómbola 717 right, fractions and social circles along the bottom band. The stub is a maroon fraction behind a dashed perforation with notches top and bottom; on hover it tears 8px out and rotates 1.4deg, on press 14px and 2.6deg (450ms ease-out). Its sand panel is the main WhatsApp call.

### Tómbola
Three digit reels in the display face, masked to fade top and bottom like the inside of a drum, roll to 717 on load and re-roll on click.

### Testimonial Fractions
Tilted paper fractions (-1.2, 0.8, -0.5 deg; straighten and lift on hover) with a mono head ("Fracción 1/3", sector) over a dashed perforation, the quote in display 500, then a printed **Premio** mono line: maroon label, ink figure, hairline above. Figures are printed lines, never stat slabs or oversized numbers.

### Ticket Reverse (FAQ)
The aged-paper band with a 1.5px ink top edge and a row of punched holes beneath it, a repeating mono microtext line (0.5625rem, maroon), then numbered conditions: mono two-digit numbers, display-face questions, a plus that rotates to minus, answers revealed by a 0fr to 1fr grid-row transition.

### Modal
A centred 520px ticket card on a 55% ink veil: mono head over a dashed perforation, headline, a maroon service tag, and two equal actions (WhatsApp sand, email ink). Enters from 14px below at 0.97 scale.

## Do's and Don'ts

### Do:
- **Do** keep sand (#D4A373) for buttons, selected options, the stub CTA and dark-field focus rings only.
- **Do** set every serial, date, fraction, format and prize line in JetBrains Mono 500, uppercase, 0.08em, tabular numerals.
- **Do** seal content-bearing paper with a 1.5px ink key line and separate its head with a 2px dashed perforation.
- **Do** place guilloché behind display type or on empty paper; print it in papel at about 0.16 opacity on maroon fields.
- **Do** write testimonial figures as a printed "Premio" mono line under the quote.
- **Do** build the FAQ as the ticket reverse: perforated top edge, microtext line, numbered conditions in mono.
- **Do** animate like a press: colour plates register left to right (clip-path, 1000ms ease-in-out), reveals rise 18px with strong ease-out, no bounces; honour reduced motion.
- **Do** invert maroon and paper on press.

### Don't:
- **Don't** put eyebrow or kicker labels above headings; only the ticket header serial strip carries mono data above content.
- **Don't** number unordered content (services, portfolio, testimonials); display numerals are for real sequences like the process steps.
- **Don't** use gradients as visible styling, or glass and backdrop blur; masks for punched holes and reel fades are fine.
- **Don't** run guilloché under body copy, and don't put a rosette in page headers.
- **Don't** turn figures into stat slabs or big-number cards.
- **Don't** use sand for labels, headings, numerals, bullets or decorative bars.
- **Don't** cast shadows from colour fields or bands, and don't use hard offset shadows.
