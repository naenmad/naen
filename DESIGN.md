# naen.me Design Direction

## Status

This document is the visual source of truth for naen.me. It describes the direction for a personal portfolio, not a finished interface. Do not replace these decisions with a generic portfolio template.

## Design Read

Reading this as: a personal software engineer portfolio for thoughtful technical readers, in a cool cinematic galaxy visual language, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Core identity

naen.me should feel like visiting a small observatory after midnight. The page is dark, cool, spacious, and observant. It should communicate a person who builds software carefully, notices details, and prefers depth over noise.

The identity has four connected parts:

- **Alam semesta:** the surrounding atmosphere. Use darkness and space to suggest scale, curiosity, and room for thought.
- **Bintang:** a restrained navigation and emphasis motif. Stars mark meaningful points, not empty decoration.
- **Kucing:** a quiet companion presence. The cat should feel independent, warm, and slightly mysterious. It must not turn the portfolio into a mascot page or a cute illustration collection.
- **Software Engineer:** structure, care, and reflection. Show technical work clearly while leaving space for the reasoning behind it.

The concept should be recognizable through its composition and voice, even without a logo or domain name.

## Mood

Use these words as a filter for every visual decision:

- quiet
- cold
- nocturnal
- spacious
- observant
- intimate
- thoughtful
- slightly mysterious

Avoid these directions:

- cyberpunk
- neon sci-fi dashboard
- loud space fantasy
- cute cat merchandise
- generic developer portfolio
- fake terminal aesthetic
- purple-black AI landing page
- decorative stars scattered everywhere

## Color system

The palette is dark and cool. It should feel like blue-black sky and cold paper under low light, not like a neon interface.

| Role | Color | Use |
| --- | --- | --- |
| Deep sky | `#0B1020` | Main page background and the visual ground plane |
| Blue slate | `#182236` | Secondary surfaces, only where separation is needed |
| Cold paper | `#EEF2F6` | Primary text and important content |
| Frosted blue | `#B8C6D9` | The single accent for links, selected states, and star markers |

Color rules:

- Keep the active palette to these colors plus transparent versions of them.
- Do not use blue-to-purple gradients, neon cyan, saturated violet, warm rainbow accents, or colored glow as defaults.
- Use the frosted blue accent sparingly. It should identify a meaningful action or point of focus, not color every link, border, icon, and decoration.
- Verify every text pairing against WCAG AA when implementing the interface. Do not assume a muted color passes on the dark background.
- Use solid backgrounds by default. A gradient is allowed only if it creates a specific depth transition in the night-sky atmosphere, and its purpose must be recorded in the implementation.

**Reason:** A limited cold palette makes the page feel like one place. Darkness gives the content room, while the pale blue accent behaves like a single visible star.

## Typography

Use typography that balances reflection with engineering clarity.

- **Display and personal statements:** a contemporary sans such as Space Grotesk. Its geometry gives the page a modern, cinematic edge without using a fake terminal aesthetic.
- **Body and interface text:** IBM Plex Sans. It keeps project details, navigation, and technical descriptions clear.
- **Code or technical snippets:** use a monospace font only when actual code is being shown. Do not use monospace as the page's personality.
- Use sentence case for labels and navigation. Avoid wide-tracked uppercase labels as decoration.
- Keep the type scale measured. A large statement may be the focal point, but it should not become a poster that hides the actual work.
- Self-host selected fonts or provide strong system fallbacks so the atmosphere does not depend on a blocking font request.

**Reason:** Space Grotesk gives the hero a sharper presence, while IBM Plex Sans keeps the engineer's details precise. The contrast creates a clear visual voice without relying on decoration.

## Composition and rhythm

The layout should behave like a personal field journal, not a SaaS landing page.

- Start with one clear statement and a quiet amount of surrounding space.
- Let selected work appear as a considered vertical sequence or editorial list, not a grid of identical feature cards.
- Use alignment shifts sparingly. A project title, description, and year can have a deliberate relationship without creating a busy collage.
- Let project detail pages give the work most of the space. The portfolio should explain decisions, constraints, and the person's contribution when that information is real.
- Use whitespace as a pause between thoughts. Do not fill empty areas with stars, blobs, gradients, or invented statistics.
- Vary section composition enough to avoid repetition: a statement, a work list, a reflective profile block, and a simple contact ending can each have a different shape.
- Navigation must only point to pages that exist. If there are no notes yet, do not add a Notes link just to complete a template.

**Reason:** The content is a person's work and thinking. An editorial sequence gives each project a moment of attention instead of flattening everything into equal cards.

## Identity motif: constellation notation

Use a small, restrained constellation motif as a recurring structural language:

- A few connected points may mark the start of a project, a selected work item, or a transition between sections.
- The motif should support hierarchy or orientation. It must never become a star field behind every section.
- Project metadata can use a quiet coordinate-like treatment, such as an index or category, only when it describes real content.
- Avoid generic sparkle icons, glowing status dots, and synchronized twinkling animations.
- A star marker is allowed because stars are part of the stated identity, but it must have a clear job: marking a selected project, an active page, or a meaningful transition. The atmospheric field is a separate background layer and stays sparse.

**Reason:** The constellation is the page's signature gesture. It turns the universe concept into navigation and rhythm rather than stock decoration.

## Cat presence

The cat is a secondary character, not the main visual asset.

- Prefer a small recurring detail, silhouette, caption, or authored illustration over a large cartoon mascot.
- Do not generate a logo, cat portrait, avatar, or profile image without explicit confirmation of its form and source.
- If no approved cat asset exists, use text or a clearly labeled placeholder rather than disguising a generated image as personal.
- Each section carries one small cat companion at a different resting spot, so the page has a recurring discovery rather than a single cameo. Keep them small and secondary.
- Each cat has its own entrance: one grows in from depth, one rolls, one dashes in, one drifts. The about cat also moves away when the pointer comes close.
- The cat's tone is calm, independent, and observant. Avoid childish, exaggerated, or sticker-like treatment.

**Reason:** The cat should make the portfolio feel personal without competing with the work or pretending to be a brand mascot.

## Surfaces, borders, and shape

- Keep most content on the deep sky background. Use the blue slate surface only to separate an important region or a real interactive state.
- Prefer thin, visible borders over large shadows. The page should feel grounded, not like a stack of floating cards.
- Use a small radius system: mostly square or softly rounded corners, with a larger radius only for a clearly important surface. Do not make every element a pill.
- Avoid glassmorphism across the navigation, cards, and page shell. If blur is ever used, it is limited to one intentional accent.
- Buttons and links should look like actions, not decorative badges. Their labels must name the action.
- Focus indicators must be visible in the dark theme and meet the non-text contrast requirement.

**Reason:** Flat dark surfaces preserve the feeling of a night sky. Limited elevation keeps hierarchy legible and prevents the page from becoming a generic floating-card interface.

## Motion

MOTION is 2. Motion is atmospheric but restrained.

- Use hover and focus transitions to confirm interaction.
- Stars may pulse at different intervals, while small particles drift slowly through the scene.
- One passing object may cross the sky occasionally, and a click or tap can send one across the scene.
- A small star follows the pointer over links and buttons, and a click releases a brief stardust burst. Both are decorative, use the same star vocabulary as the sky, and are removed for reduced motion.
- The approved minimal cat silhouette may sway slowly as a low-contrast background detail.
- A restrained scroll parallax separates the nebula, dust, stars, and hero foreground into depth layers. On touch devices it runs a reduced scroll parallax, plus an opt-in device tilt. It is fully disabled for reduced-motion preferences.
- A traveling star marks progress on the section rail, the paw cursor leaves a short trail of prints over the sky, and the horizon reaches a cold dawn at the end. The trail and the wish are removed for reduced motion; the rail and horizon stay as position cues without eased motion.
- Do not use scroll choreography or animation on every element.
- Respect `prefers-reduced-motion` by removing nonessential transitions.
- Never use motion to compensate for empty content.

**Reason:** Slow asynchronous movement and depth layers make the galaxy feel inhabited without turning the portfolio into a spectacle. The cat and passing object add personality, while reduced-motion and touch fallbacks keep the scene comfortable.

## Voice and copy

Write in a first-person voice that is quiet, direct, and specific.

The register is inward and slightly archaic in cadence, but never ornate. Controls, navigation, and error recovery stay in plain modern English.

- Explain what was built, why a decision was made, and what the person contributed.
- Let the technical detail and the personal reflection sit next to each other without forcing either one to sound grand.
- Use Indonesian, English, or a deliberate combination only after the language choice is confirmed. Do not mix languages randomly.
- Avoid slogans, startup claims, fake numbers, invented outcomes, testimonials, and generic phrases such as "next generation" or "seamless".
- Do not use a claim when a concrete description would be stronger.
- Keep the cat and universe references occasional. The page should not narrate every idea as a metaphor.
- No em dash characters in interface copy.

## Page structure guidance

The page structure must follow the real content available at implementation time.

A sensible first version may include:

1. A home page with a personal statement, selected work, and a real contact path.
2. A work index only if there are enough real projects to list.
3. A detail page for each real project, with context and contribution.
4. An about page if there is enough personal material to make it useful.
5. Notes only after there are actual notes to publish.

This is guidance, not permission to fabricate content. Empty or unfinished areas should be omitted or labeled honestly.

## Responsive and accessible behavior

- Design mobile as a distinct composition, not a squeezed desktop page.
- Stack project content when columns stop being readable. Never allow horizontal overflow.
- Keep interactive targets at least 44px tall and give adjacent controls enough space.
- A mobile menu must have a visible text label, keyboard support, and a clear open and close state.
- Preserve focus order and visible focus styling.
- Test text at 200% zoom and verify that long project titles, links, and code snippets reflow without clipping.
- Every data-bearing interactive view needs empty, loading, and error states. A static content page should not pretend to have data states it does not need.
- Test the dark palette for contrast, keyboard access, reduced motion, and mobile breakpoints before delivery.

## Asset boundaries

No final logo, cat illustration, avatar, profile photo, project screenshot, statistic, testimonial, or personal claim may be invented. Ask for the asset, use a clearly labeled placeholder, or leave the space out.

The universe and cat concepts define the direction. The approved asset for this iteration is a small, minimal cat silhouette in inline SVG. It is atmospheric decoration, not a logo, avatar, or mascot.

## Decision log

- **Dark, cold palette:** matches the requested quiet nocturnal feeling and gives the portfolio a distinct visual ground.
- **Sparse stars:** turns the stated universe concept into a navigation motif instead of generic background decoration.
- **Subtle cat presence:** makes the page personal while keeping software work as the main content.
- **Galaxy field:** gives the universe concept a visible, atmospheric role instead of reducing it to a few dots.
- **Space Grotesk plus IBM Plex Sans:** gives the hero a cinematic geometric voice while keeping technical information readable.
- **Vertical editorial work list:** lets real projects receive different levels of attention instead of forcing equal feature cards.
- **Atmospheric motion and depth:** gives the galaxy a sense of space through slow stars, particles, a passing object, a dark cat silhouette, and subtle scroll parallax.
- **No invented assets or claims:** keeps the portfolio personal and trustworthy.
- **Lite touch parallax:** touch devices get a scroll-only version at 42% amplitude, because the owner asked for the depth to be perceptible on a phone. Pointer tilt and hero text drift stay desktop-only, and reduced motion still disables all of it.
- **Five-part page:** the site is Opening, About, Principles, Notes, and Elsewhere. Work history and projects live on the CV, LinkedIn, and GitHub, so the page stays a personal place instead of a CV in web form.
- **One cat per section:** the owner asked for a cat in every section because the page felt too quiet. They reuse the approved silhouettes, alternate sides, and stay small so they do not become mascots.
- **Opt-in device tilt:** on touch devices a small control lets the visitor tilt the sky with the device orientation. It is opt-in because iOS requires a tap for motion permission, the amplitude stays small, and reduced motion disables it.
- **About moon:** one large, faint crescent gives the about section a second celestial landmark and a quiet counterweight to the text.
- **Click to wish:** a click or tap in the sky sends a single shooting star and the cat reacts. It is decorative, never blocks text selection, and is removed under reduced motion.
- **Control stardust:** every link and button answers hover with a cursor star and click with a short stardust burst, so the interface feels like the same sky rather than a set of separate widgets.
- **Paw cursor and cat entrances:** the open sky uses a small paw cursor, while controls keep the native pointer and prose keeps the text cursor. Each section cat arrives with a different depth animation, and the about cat avoids the pointer.
- **Drifting bodies:** the about moon, a ringed planet in Principles, and a small planet in Notes move against their sections at different rates and scales, so the page reads as foreground, midground, and background instead of one flat scroll.
- **Dawn arc:** the last stretch of the page sits under a cold pre-dawn horizon whose glow and hairline follow scroll position, so the night ends without a timer or an endless loop. The arc retires once the closing ridge is in view, because a drawn horizon crossing a photographed one reads as a stray dividing line.
- **Real moon phase:** the About moon draws the current illuminated fraction from the same synodic month as the header readout, mirrored for the southern hemisphere; the shape is the date, not a stock crescent.
- **Paw trail:** the paw cursor leaves short-lived prints over the sky, spaced by distance so a resting pointer leaves nothing; controls and the page chrome stay clean.
- **Living rail:** the section rail carries a traveling star and a progress hairline, so orientation is continuous between sections instead of a row of static dots.
- **Meteor watch:** during a real shower the sky's meteors come more often, and Elsewhere names the active or next shower from the IMO calendar.
- **404 sky:** the missing page reuses the same scene and type, with one cat, a constellation, and real exits, because a generic error card would break the place.
- **Share card:** a 1200 by 630 image carries the wordmark, the opening line, and the cat for link previews, so the site looks like itself before it is opened.
- **Solid mobile header:** the mobile bar is solid rather than a gradient fade, because a fade left half-cut headings ghosting under the fixed chrome at the page end.
- **Inward, slightly archaic register:** the owner asked for an INFJ voice with a touch of age. The prose leans reflective and values-first, while labels and controls stay plain; no thee/thou or fantasy diction, because clarity outranks costume.
- **Moon readout glyph:** a small phase icon beside the hero's phase name turns the observatory line into an instrument; it shares the same lunar calculation as the About moon.
- **Constellation draw:** the hero's three-point mark draws once on arrival, then rests; reduced motion shows the finished mark.
- **Bogor and Karawang:** the readout, footer, and structured data name both places, not Bogor alone; the location stays compact in the coordinate-style line.
- **Quiet secrets:** a console letter, three wishes, the word "night", and a noindex `/beneath` room reward curiosity. The hidden constellation is the shared reward; reduced motion gets the static version, and the hidden page stays outside the sitemap.
- **Printed gas instead of glow:** the nebula is an ordered dither drawn once into a small canvas over a faint CSS gradient, so the night has grain and a printing surface. The canvas is static, the gradient is the no-JavaScript floor, and a 4% grain layer unifies the flat colour.
- **Viewfinder frame:** the opening sits inside a hairline frame with registration marks and two measured labels. It gives the hero an edge without covering the sky, so the parallax still reads through it.
- **Continuous night instead of five slides:** desktop sections keep their own padding instead of a shared 100svh, and scroll snap is removed. The page reads as one document with a rhythm rather than five equal screens.
- **Section spreads:** from 1100px the label sits on a hairline and each section becomes a spread, with the title holding the left margin and the text on the right. Titles stay in place while their section is read.
- **Section label on a rule:** the pill index became plain numerals on a hairline, because a badge duplicated the label and read as dashboard furniture.
- **About moon at narrow widths only:** the large faint moon is hidden from 1100px up, where the spread fills the width and the disc would sit behind the prose. The hero keeps the small phase glyph.
- **Cat hierarchy:** the opening cat drops to 11.5rem and section companions sit at 90% opacity, so the brightest object is the writing rather than the illustration.
- **Reading line:** the active section is the one under 42% of the viewport, not the last section that happened to intersect, because more than one section is visible in continuous flow.
- **Closing ridge:** the footer is a photographic night band supplied by the owner, served as WebP in two crops. It is masked into the page instead of framed, so no seam shows at the top, and the text moves above the scene on phones so the ridge and the resting cat stay visible. The photograph is held down with brightness, contrast and opacity until it sits in the page's own night, because at full strength its own cloud banding read as a flaw.
- **About archive window:** a framed nocturnal rainy window photograph beside the about prose, pairing the late editor with cold city mist, anchored with coordinate metadata for Wuhan and Bogor.
- **Observatory ridge interlude:** a panoramic celestial plate between Principles and Notes featuring an astronomical dome and a solitary cat overlooking misty valleys under starlight, masked seamlessly top and bottom into the page night.
