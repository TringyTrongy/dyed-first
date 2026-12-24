---
name: Dyed First
description: A bottle-green wall, real threads, and a pattern that goes solid when two dyed sheets meet.
colors:
  wall: "#0d4537"
  deep: "#08291f"
  text: "#ffffff"
  soft: "#cfe3d8"
  gold: "#f2b01e"
  thread-red: "#b3122a"
  thread-white: "#f6efe0"
  thread-yellow: "#f2b01e"
  thread-green: "#2f8a4e"
  thread-black: "#22131f"
typography:
  display:
    fontFamily: "Kumar, serif"
    fontSize: "clamp(3.25rem, min(7vw, 14svh), 7rem)"
    fontWeight: 400
    lineHeight: 0.98
  headline:
    fontFamily: "Kumar, serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.02
  headline-small:
    fontFamily: "Kumar, serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.02
  readout:
    fontFamily: "Hindv, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Hindv, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Hindv, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Hindv, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  control: "3px"
spacing:
  xs: "10px"
  sm: "22px"
  md: "24px"
  lg: "56px"
  xl: "64px"
  pad: "clamp(16px, 4vw, 60px)"
  section: "clamp(56px, 8vw, 110px)"
components:
  button:
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "2px 16px 0"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.text}"
    textColor: "{colors.deep}"
  button-go:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.deep}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "2px 16px 0"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "2px 14px 0 8px"
    height: "48px"
  select:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "2px 8px 0"
    height: "48px"
  range-thumb:
    backgroundColor: "{colors.gold}"
    rounded: "{rounded.control}"
    width: "20px"
    height: "38px"
  desk:
    backgroundColor: "{colors.deep}"
    padding: "14px clamp(16px, 4vw, 60px) 18px"
---

# Design System: Dyed First

## Overview

**Creative North Star: "The Loom Table"**

A bottle-green wall with real threads in front of it, and a darker table edge below that holds the controls. The page itself stays nearly colourless apart from that green; the cloth brings the colour. Every thread is drawn one by one, so the pattern is something the threads carry, never a picture laid over them.

The signature is the pattern going solid as two loose sheets meet. Interface parts are flat, plain and large enough for a thumb, and the words stand clear of the threads. The system refuses the craft-museum page and the fabric mockup.

**Key Characteristics:**

- Green wall, darker desk, white and pale-green text, one gold accent.
- Five thread colours, used for cloth and for the pickers that choose them.
- One display face for the name and headings, one sans for everything else.
- Flat interface; only the cloth has depth.
- State is told in plain words next to the thing that changed.

## Colors

Two greens make the room, and the thread dyes supply everything else.

### Primary

- **Turmeric Gold** (#f2b01e): the one interface accent. The "Weave" buttons, slider thumbs, focus rings, text selection, link underlines and link hover, the selected ink's ring, the mirror line on the drawing grid and the scrollbar thumb. It is the same value as the yellow thread.

### Secondary: the thread dyes

- **Madder Red** (#b3122a): the usual ground of the cloth and the fill for "Clear to red".
- **Silk White** (#f6efe0): white thread, and the undyed silk of a sheet that was not dyed.
- **Yellow** (#f2b01e): yellow thread.
- **Leaf Green** (#2f8a4e): green thread.
- **Near Black** (#22131f): black thread, a plum-leaning black.

### Neutral

- **Bottle Green** (#0d4537): the wall. Page background, canvas clear colour and browser theme colour.
- **Deep Green** (#08291f): the desk, the drawing grid's gaps, select and ink buttons, and text on gold or white.
- **White** (#ffffff): headings, body text and button labels; the hover fill for buttons.
- **Pale Green** (#cfe3d8): the lead line, status notes, control outlines, slider tracks and swatch borders.

### Named Rules

**The Cloth Brings The Colour Rule.** Outside the threads and their pickers, use only the greens, white, pale green and gold.

## Typography

**Display Font:** Kumar One, self-hosted and declared as `Kumar` (with serif).
**Body Font:** Hind Vadodara at 400 and 600, self-hosted and declared as `Hindv` (with sans-serif).

A chunky, angular display face gives the name and headings their weight; a calm sans carries the explanation and the controls. Sentence case throughout, with default tracking.

### Hierarchy

- **Display** (400, `clamp(3.25rem, min(7vw, 14svh), 7rem)`, 0.98): the name, once. At 1100px and below it becomes `clamp(2.75rem, 14vw, 5rem)`; in short landscape, 2.5rem.
- **Headline** (400, `clamp(2.25rem, 4.6vw, 4.25rem)`, 1.02): section headings, balanced wrap. The closing section uses the smaller `clamp(2rem, 3.4vw, 3rem)`.
- **Readout** (600, 1.5rem, 1.25): the match, in words, under the lead line. 1.125rem at 1100px and below.
- **Body** (400, 1.125rem, 1.55): lead and explanation, in columns inside a 1120px block.
- **Button** (600, 1.0625rem, 1): buttons and selects.
- **Label** (400, 1rem, 1.4): control labels, stacked above their control.

## Layout

The first screen is a stage exactly one viewport tall (`100svh`, at least 600px): the cloth fills the view, the name and lead sit over its left side (at most 24rem plus the page padding), and the desk is pinned along the bottom as a wrapping row. Threads are masked so they never cross the words. Above 1100px the cloth sits to the right of the words; at 1100px and below it moves under them.

Below the stage, sections share one horizontal padding (`pad`) and open with `section` spacing; adjoining text sections drop their top padding. The drawing section is two equal columns (32px by 64px gap) with the grid held right, and prose runs in two equal columns (22px by 56px gap). Both collapse to one column at 1100px.

The desk tightens at 700px, shrinks its select and button text at 379px, and becomes a single unwrapped row in landscape at 540px tall or less, with 44px controls.

## Elevation & Depth

The interface is flat: the desk separates from the wall by tone alone. Depth belongs to the threads. Each one is shaded round, crossings alternate over and under in a plain weave, a slight per-crossing grain breaks up the flat colour, and the sheets cast a half-strength shadow on the wall, offset 2 threads down and 0.9 to the left. When threads are too small on screen, the round shading flattens so they do not shimmer.

The only CSS shadow is a selection ring (`inset 0 0 0 2px #f2b01e`) on the chosen ink.

### Named Rules

**The Only Cloth Casts A Shadow Rule.** Controls, text and panels stay flat.

## Shapes

Threads, sheets, the drawing grid and its squares, ink swatches, slider tracks and the desk are all square-cornered. Only things you press or grab take a small 3px radius: buttons, the select and the slider thumb. Control borders are 2px. The focus ring is a 3px gold outline, offset 3px.

## Components

### Buttons

Plain, tall and direct, at least 48px high (44px in short landscape).

- **Default:** transparent, 2px pale-green border, white 600 label.
- **Go:** gold fill and border with deep-green label, for weaving.
- **Hover:** default and Go buttons fill white with a deep-green label, only on devices that can hover.
- **Disabled:** half opacity with a default cursor.
- **Working:** "Weave it" reads "Finish" while the weave runs.

### Ink pickers

A radio group of buttons on deep green, each with a 30px square swatch (2px pale-green border) and the colour's name. The selected one has a gold border plus a 2px inset gold ring. Arrow keys move the choice.

### Inputs

- **Select:** same outline and height as a button, on a deep-green fill.
- **Slider:** a 6px pale-green track and a 20px by 38px gold thumb in a 48px touch area (44px at 1100px and below). Vertical swipes still scroll the page. Its value is also given as a sentence to assistive technology.

### Links

Inherit the text colour, with a 2px gold underline offset 4px; the text turns gold on hover.

### Thread cloth (signature)

Two 144-thread sheets rendered thread by thread, three threads to a knot, the pattern mirrored left to right and repeated twice each way. Apart, each sheet is a thin, gappy ghost; where they cross they make solid cloth. Drag or use the sliders.

- **Arrival:** the sheets start apart, wait 1.1s, then close over 4.2s on a smoothstep ease.
- **Weave:** sideways threads fly in from alternate sides, one every 38ms, each over 420ms with a cubic ease-out.
- **Reduced motion:** the sheets start together, weaving completes at once and scrolling to the stage is instant.
- **Without WebGL 2:** a still picture of the woven cloth replaces the canvas, the lead line says why, and the desk and "Weave mine" are hidden.

### Drawing grid

A 24 by 24 square grid, at most 560px wide, with 1px deep-green gaps and a 2px gold mirror line down the middle. A 4px white box marks the keyboard cursor. A tap or a sideways drag paints; an up-and-down swipe scrolls.

## Do's and Don'ts

### Do:

- **Do** take cloth colours from the five thread dyes, and name each one in words wherever it is chosen.
- **Do** keep threads clear of the words.
- **Do** state the match and every result in words, counted from the threads on screen.
- **Do** give every drag a slider or keyboard equivalent.
- **Do** keep press targets at least 44px tall.
- **Do** honour reduced motion by showing the finished state at once.

### Don't:

- **Don't** build a craft-museum page or a fabric mockup.
- **Don't** lay a pattern over the live cloth as an image; the colour comes from the threads.
- **Don't** add new accent colours to the interface beside Turmeric Gold.
- **Don't** add drop shadows to controls or panels.
- **Don't** present these patterns as traditional patola designs.
