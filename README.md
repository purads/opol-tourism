# Municipality of Opol — homepage recreation

Astro recreation of the supplied homepage reference. The eight section PNGs in `toclone/` are treated as the source of truth and are rendered in their original order, preserving the visible wording, typography, imagery, spacing, and section boundaries without inventing mobile-specific rearrangements.

The reference supplied is a single desktop layout at 883px wide. Responsive behavior is therefore conservative: each complete section scales proportionally to the available width. A separate mobile layout cannot be verified from the supplied reference.

Run `npm install`, `npm run dev`, and `npm run build`.