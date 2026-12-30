# Harsheen's Portfolio — V2

A recruiter-friendly editorial portfolio connected to Harsheen's World, a keyboard-accessible interactive illustrated neighbourhood. Everything required to render the website is included locally: no CDN, API keys, npm installation or external font downloads.

## Start locally on Windows

1. Extract the complete ZIP to a dedicated project folder.
2. Open that folder in Antigravity (the folder containing `index.html`).
3. Open `index.html` in a modern browser, or run a local static server from the project folder.

With Python installed, run `py -m http.server 8000` in the Antigravity terminal and open `http://localhost:8000`. If port 8000 is in use, choose a different port. Stop the server with Ctrl+C. All project files are relative to the extracted root. A static server is preferable when developing and testing the PDF download and browser storage features.

## What is included

- Three professional color palettes: Editorial Bloom, Botanical Studio, Midnight Tech. Select the round theme control in the header.
- [Mini Games](games/index.html) has eight browser adaptations from the [Python course](https://github.com/HarsheenKaur11/100-projects-course). Open the fifth project card in either portfolio view to play or read the case study. JavaScript runs the games locally. Each links to its Python notebook.
- Eight project case studies with category filters. AgroSense is the professional view of Crop Failure Risk Analysis. Its internship certificate and six original report figures are in assets/agrosense/.
- Searchable skill gallery with local SVG brand-inspired icons and distinct pictograms for concepts. Click a skill to see context.
- Three professional roles, education, nine certifications, and NIQ recognition.
- Harsheen's World with seven destinations, day/night toggle, zoom and scroll/pan, tour progress, reset, and accessible directory navigation.
- Single consolidated two-page general resume in PDF and editable Markdown. No original role-specific PDFs are included in V2.

## Source structure

```
index.html                         Page shell, sections, original hero SVG
assets/styles.css                 Responsive design and color systems
assets/data.js                    Profile, projects, jobs, skills, education, awards, map destinations
assets/app.js                     Rendering, project case studies, filters, SVG skill icons, dialogs, settings
assets/city.js                    Landmark and room navigation, camera and lighting
assets/world.css                  Responsive neighbourhood and detail views
assets/residents.js               Clay residents, paths and ambience controls
assets/world/residents/           Transparent WebP cutouts
assets/world/home-rooms/          Six room backgrounds in 768px and 1536px WebP versions
assets/world/                     Local WebP maps, landmark renders and six-room cutaway
resumes/Harsheen_Kaur_General_Resume.pdf
resumes/Harsheen_Kaur_General_Resume.md
AGENTS.md                         Scope and guardrails for Antigravity
```

## Living neighbourhood

Use **Start exploring** to open the first unvisited landmark. The guide highlights the next stop on the map. **Skip tour** leaves saved progress intact, while **Reset tour** clears it. Direct selection always works.

Eight supplied single-pose clay cutouts share the map’s coordinate system. Movement follows authored paths with pauses, a small step effect and direction changes. The guide travels along the entrance path. The seated café visitor stays still. Night slows activity, and **Pause ambience** saves a local preference. System reduced motion keeps the residents still. Movement also stops while a detail is open or the map is out of view.

## My Home · V4

Pick a window or its matching directory button to enter a room. Use the previous and next controls or the left and right arrow keys to move between rooms. Browser Back and **Back to My Home** return to the cottage. Escape and **Return to neighbourhood** close the dialog.

The four entries in `rooms` in `assets/data.js` define Reading, Creative writing, Music and Travelling. The cottage displays the top two floors and porch of the original artwork. Window coordinates refer to the visible 1199 × 1072 area.

Only the open room requests its background. Keep the 3:2 composition when exporting the two WebP sizes from the supplied artwork. The `overlap` percentage sets how far the text panel rises over the lower edge of each illustration. Very short landscape screens use a side panel. The text and controls work even if the image fails to load.

## Content and publication notes

© 2026 Harsheen Kaur. All rights reserved. Please ask before reusing original writing, photography, design or code. Third-party materials remain subject to their respective owners’ rights and licences.

The three source resumes describe the original four projects and nine certifications. The portfolio also includes four newer projects. Samvaad has been omitted from both the site and the general resume to keep the professional profile consistent. The consolidated public-facing resume omits the original phone number and postal code; email and LinkedIn are retained. Review these contact details before hosting.

[FactShield](https://factshield-harsheen.vercel.app/), [StockMinds](https://stockminds.vercel.app/), and [The Eleventh Hour](https://eleventh-hour-lime.vercel.app/) include screenshots of their live demos. Select “Browse as a guest” to view The Eleventh Hour storefront.

[BreatheWise AI](https://breathewise-ai-eta.vercel.app/), [Planora AI](https://planora-ai-lyart.vercel.app/), and [SeniorSaathi](https://seniorsaathi-taupe.vercel.app/) each have a screenshot and a link to the deployed app.

The Crop Failure Risk Analysis illustration is a UI concept. FactShield and StockMinds metrics come from the resumes. The AgroSense chart in the professional Projects section uses the weather classification results on page 24 of the 2024 IBM SkillsBuild and CSRBOX internship report. Yield metrics are omitted because pages 32 and 33 disagree. No GitHub links, live demos, unsupported accomplishments, or skill proficiency percentages have been invented. Skill brand-inspired SVG icons are locally drawn approximations, not official downloaded logo assets; they can be replaced with verified trademark-compatible assets later. Conceptual skills use semantic pictograms. Open `/#city` to visit the neighbourhood. The map uses matched day and night renders with SVG hit regions and live HTML signs. The 1536 × 1024 map and 1199 × 1312 house coordinates are in `assets/data.js`. Keep those aspect ratios and landmark positions when replacing the artwork.

## Original release QA

Chromium desktop (1440 x 1000) and mobile (390 x 844) layouts tested: initial render, project filters, case-study navigation, skill search and details, all three themes, day/night switching, seven building destinations, tour progress, zoom, keyboard opening, dialog closing, and resume link markup. Mobile page width checked for horizontal overflow. No JavaScript errors occurred in these checks. The test environment blocked direct file and HTTP navigation, so the actual source HTML, CSS and JS were loaded inline into Chromium for rendering and interaction tests. Local URL navigation, actual PDF opening/download and persisted browser storage on the deployed site should be confirmed after extraction. The PDF was rendered and visually checked separately. Public hosting is not included.
