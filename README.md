# Puja Invitation — Sri Satyanarayana Vratham & Rudrabhishekam

A temple-style digital invitation page, modeled on a classic Telugu wedding-invitation layout:
tap-to-enter opening with background chant and flower shower, blessings header, live countdown,
ceremony cards with images, venue with Maps link, hosts, and phone RSVP.

**Live event:** Sunday, December 6, 2026 · 6:30 AM · 116 Greenthread Dr, Liberty Hill, TX 78642
**Hosts:** Naresh & Pratyusha Chinthalacheruvu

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

## RSVP — host-only view

The RSVP form on the page submits into a Google Form; responses land in a
private Google Sheet that only the form owner's Google account can open:

- **Responses sheet (host only):** https://docs.google.com/spreadsheets/d/1RzxYKBwD-s4uxHMSW25VYn0v5Dw4NEM9XPFgJNBL6Hw/edit
- **Form editor:** https://docs.google.com/forms/d/1V67etSHZU9YBjZQdqjuvRh8e7euNMa53dAL9-0TUpCg/edit

In the sheet, sum the "Guests (adults)" and "Kids" columns for the total
headcount. Guests never see the sheet or each other's responses.
The Google Form entry IDs are mapped in the `CONFIG` block in `index.html` —
if the form questions are ever recreated, refresh them from the new form's
pre-filled link.

## RSVP emails (Apps Script)

`apps-script/Code.gs` is the backup copy of the Google Apps Script bound to
the response spreadsheet (Sheet → Extensions → Apps Script). It sends:

- a designed HTML **confirmation** on every new RSVP (`onRsvpSubmit` trigger),
  sender name "Naresh & Pratyusha Chinthalacheruvu", reply-to the host email;
- a one-time **reminder** on Dec 5, 2026, 10:00 AM CST (`sendReminders`
  trigger) to Yes/Maybe guests;
- `sendConfirmationsToList()` is a manual catch-up for guests already in the
  sheet. Duplicate sends are blocked via PropertiesService keys.

The `apps-script` folder is excluded from the published websites
(`_config.yml` / `.vercelignore`) — it lives only in this repo.
