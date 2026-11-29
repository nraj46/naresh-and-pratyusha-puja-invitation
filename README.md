# Puja Invitation — Sri Satyanarayana Vratham & Rudrabhishekam

A temple-style digital invitation page, modeled on a classic Telugu wedding-invitation layout:
tap-to-enter opening with background chant and flower shower, blessings header, live countdown,
ceremony cards with images, venue with Maps link, hosts, and phone RSVP.

**Live event:** Sunday, December 6, 2026 · 6:30 AM · 116 Greenthread Dr, Liberty Hill, TX 78642
**Hosts:** Pratyusha Chinthalacheruvu & Naresh · Reshitha Sri · Chethan Shiv

## Reuse it for the next puja

Everything event-specific lives in one place:

1. Open `index.html` and edit the `CONFIG` block at the top of the `<script>`
   at the bottom of the file:
   - `eventDateISO` — date/time of the puja (drives the countdown)
   - `rsvpPhone` — host phone; when set, the RSVP number, Call button and
     WhatsApp button appear automatically
2. Edit the visible text (title, date line, venue, host names) in the HTML sections.
3. Swap the ceremony photos in `images/` (`satyanarayana.webp`, `rudrabhishekam.webp`).
4. Background chant is `audio/om-namah-shivaya.mp3` (loops after the guest taps to enter —
   browsers require a tap before audio can play).

No build step — plain HTML/CSS/JS. Host it anywhere static (GitHub Pages, Netlify, Vercel).
