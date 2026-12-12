# Peer Review Form

**Site author:** Melvin R. Velasquez Jr.
**Reviewer:** Megan Angela Ramos
**Site URL reviewed:** http://127.0.0.1:5500/ccs101-portfolio/index.html

## Requirements Check (Yes / No / Partly, with a note)
- Navigation: all six links work on every page, correct active link: **Partly.** index, about, projects and contact are correct. domains.html and reflections.html still link to `contacts.html` (the file is `contact.html`) and label it "Contacts", so Contact is broken on those two pages. Those pages also use different nav markup (links directly inside `<nav class="navmenu" id="menu">`, no `<ul>`/`<li>`, no `aria-label`).
- Artifacts: at least two per section, each with label, evidence, context, lesson learned: **Partly.** Projects now has three real cards with titles, two screenshots and a description of what the commands do. Still missing are a lesson learned on every card and a statement of what you did. Four of the six images still have the alt text "Describe what this screenshot shows."
- Domains: two fields, one emerging technology with benefit and risk, one local need, sources: **Yes.** Agriculture, Energy, a Robotics benefit/risk table, a local need and three working `https://` links are all present. The sources are only site names, not full citations, and the local need doesn't name a real place or problem.
- Reflections: specific, first person, What? So What? Now What?: **Partly.** Both use all three parts in first person, but they are general and don't mention anything you built or did in this course.
- Accessibility: skip link works; whole site usable with the keyboard only: **Partly.** The skip link works, and the CSS has focus outlines, a focusable table wrapper and reduced-motion support. However, no page loads a script. Domains and Reflections call `toggleMenu()`, which doesn't exist, and the other four pages have a button with no handler. Below 768 px the CSS hides the nav until the `open` class is added, so phone users can't reach any links. Domains and Reflections also have no `<h1>`, and the placeholder alt text fails.
- Phone view: no sideways scrolling at 320 px: **Partly (from reading the CSS, not tested on a device).** Images are capped at 100% width, cards stack, the layout goes to one column and the Domains table scrolls inside its own wrapper. However, the menu can't open, and the Reflections layout is broken in its HTML (see Grow #3).

## Glow (something that works well, and why)
1. The Local Technology Need section in Domains looks at trade-offs, not only benefits. It covers higher taxes, staff training, funding and maintenance, so the reader sees that the solution has real costs.
2. The Projects descriptions now explain what each screenshot shows in plain language, such as the envelope categories and why the Wi-Fi adapter is the connected one. A reader who doesn't know the commands can still follow.
3. The design tokens in `:root` are used everywhere through `var(--...)`, so the purple and green theme is consistent and easy to change, and the text has strong contrast on the background.

## Question (something I did not understand as a reader)
1. The first card is titled "Computational Thinking" but its alt text says "baon tracker program" and "Transaction history screen," while the description talks about envelopes and four categories. Which screenshots are these, and is this the baon tracker?
2. Which community does the security robots proposal cover, and what actual problem does it respond to? Nothing in the text shows why it is "local."

## Grow (specific changes that would improve the site)
1. Fix the navigation: in domains.html and reflections.html, change `contacts.html` to `contact.html` and "Contacts" to "Contact". Copy the header from about.html into both pages (`<nav aria-label="Main navigation">` with `<ul class="navmenu">` and `<li>` items), and remove the `onclick`.
2. Add the missing menu script. Create `js/script.js` and add `<script src="js/script.js" defer></script>` before `</body>` on all six pages:
   ```js
   const btn = document.querySelector(".menu-toggle");
   const menu = document.querySelector(".navmenu");
   btn.addEventListener("click", () => {
     const open = menu.classList.toggle("open");
     btn.setAttribute("aria-expanded", open);
   });
   ```
   Your CSS already has `.navmenu.open`. Also add `aria-controls="menu"` to the button and `id="menu"` to the `<ul>`.
3. Fix the Reflections layout: the first `</div>` closes right after the digital-citizenship article, so the growth article sits in the narrow side column and the `<aside>` falls outside `.layout`. Move the growth article inside the first `<div>`, and move the `<aside>` before the closing `</div>` of `.layout`.
4. Change the `<h2>` at the top of `<main>` on Domains and Reflections to `<h1>`, so each page has one `<h1>` and no skipped levels.
5. Finish the artifact cards: write real alt text for the four placeholder images, and add a label, context and a lesson learned to each card. Your CSS already styles `.artifact-meta`, `figure` and `figcaption`, so use them. Rename "Systems cli" to something readable like "Systems: Command Line." Also check that image file names match exactly, including case, because GitHub Pages is case-sensitive.
6. Fix the grammar in the Projects descriptions. "It also shows command tests whether..." should be "It also shows a command that tests whether...", and "And it also command asks a DNS server..." should be "It also uses a command that asks a DNS server...". Also state what you did, not only what the output shows.
7. Make the reflections specific: name an actual activity, such as writing alt text, crediting sources, or deciding how the contact form handles personal data, and say what you learned. Make the "Now What?" parts checkable, like "I will credit every source in my next project," not "I will continue to educate myself."
8. Strengthen Domains: give full citations (author or organization, title, year) for all three sources, and tie the local need to a real place or incident with a source.
9. Contact form: `action="#"` means Send Message does nothing. Connect it to a form service like Formspree, or replace it with the email link. A public personal Gmail address invites spam, so consider your school email, and add a one-line note on how submitted names and emails are used.
10. Proofread: "agriculutre," "montior," "efficent," "comples," and "owuld"; "doesn't always equal to my understanding" should drop "to"; and "Using the data collected...", "Exploring topics such as..." and "Honing my abilities..." are sentence fragments. The About page repeats "I am determined" and "excited to see where this journey will take me" several times, so trim it.
11. Make the titles consistent: change "Domains | Student Portfolio" and "Reflections | Student Portfolio" to "Domains | Melvin Velasquez Jr. – CCS101 E-Portfolio" and the matching Reflections title.