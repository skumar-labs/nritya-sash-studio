# Project memory

## Product intent & audience

- Nritya Sash Studio: an Odissi classical dance studio website.
- Showcases the studio, founder/teacher Saswati, class offerings, journey, gallery, and testimonials.
- Audience: prospective students, parents, cultural enthusiasts, and event collaborators.
- Inquiry/contact form captures leads and is persisted to a connected database.
- Studio serves families across Durham Region (inferred from testimonial placeholders).

## Brand personality & voice

- Elegant, refined, culturally rooted — reflects Odissi's classical Indian heritage.
- Tone is reverent and artistic, not commercial or casual.
- Content centers on tradition, artistry, and the dancer's journey.

## Visual design & UX direction

- Stunning opening hero section featuring a dance video as cinematic background.
- Parallax scrolling effect used as a signature interaction.
- Page sections in order: Hero (dance video), About Saswati, Classes, Journey, Gallery, Testimonials, Contact form.
- Seven images generated and stored locally for use across sections.
- Production-quality, non-cookie-cutter aesthetic; rich visual storytelling.
- Uses Tailwind CSS for styling and lucide-react for icons.
- Hero video implementation: YouTube embed as seamless background — autoplay, muted, looped, controls/branding hidden; overlay, parallax motion, and animated text preserved.
- Testimonials section ("What Families Say"): three-column layout, six five-star reviews on frosted glass cards with hover lift; quote icon, gold star ratings, reviewer name + city.
- Inquiry form is wired to a database that retains submissions independently of frontend file resets.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias for imports.
- Hero video source confirmed: YouTube embed of `https://youtu.be/_wTJJMA8VP0` (unlisted). Must remain unlisted, not private, to play on the site.
- Testimonial reviews are realistic placeholders referencing actual class types (kids, Moms & Me, online students, Durham Region families) — must be replaced with real, permission-cleared quotes before public launch.
- Project has experienced recurring file-wipe/reset incidents where section components, images, and styling setup were lost while the DB and config persisted. Version History (clock icon) is the recommended recovery path if this recurs.
- Tailwind config was previously fixed and is stable in restored state.
- All dependencies and code restored and verified to compile without errors end-to-end.

## Open questions & assumptions

- Database type/provider and backend stack for the inquiry form are not yet specified.
- Exact brand colors, typography, and content copy are inferred/placeholder pending user direction.
- Deployment target and domain are unspecified.
- Real testimonials not yet provided; placeholder content assumes Durham Region service area.
- Recurring file resets may be environmental; root cause unknown.