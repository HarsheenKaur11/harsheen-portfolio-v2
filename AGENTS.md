# Antigravity development guide

## Project goal
Continue this existing portfolio, not a fresh unrelated template. User experience is the priority. The professional portfolio must stay easy for recruiters to scan; the miniature city is a separate, optional interactive exploration mode.

## Workspace boundary
- Work only inside the extracted folder containing this file and index.html.
- Do not scan, move, delete or modify unrelated files or directories on the user's computer.
- Preserve the current functioning site before major changes. Ask for approval before destructive changes or publishing externally.
- Inspect README.md, index.html and assets/ before editing. Make changes incrementally; avoid unnecessary framework migrations.

## Non-negotiable content
- Keep Harsheen Kaur's profile grounded in the consolidated resume. No invented roles, skill ratings, project demos, metrics or links.
- Do not re-add the Samvaad experience.
- Keep all four projects, three professional roles, nine certifications, NIQ award and academic highlights.
- The general resume must remain accessible from both modes. Avoid adding the original phone number or postal code without explicit permission.
- Clearly label illustrative artwork; replace it with authentic screenshots only when provided.

## UX and engineering priorities
- Preserve professional navigation, selectable color themes, project category filters and detailed case studies, skill search and icon gallery, accessible dialogs, and mobile responsiveness.
- Preserve day/night city modes, clickable buildings, keyboard access, destination directory, zoom, reset and exploration progress.
- Use local assets where practical. If adding React, Next.js or a 3D library, first explain the benefit, dependency/build implications and migration approach; keep all changes inside this folder.
- Respect reduced motion and focus visibility. Avoid excessive animation, slow initial loads and interaction paths that hide key content.
- Test desktop and mobile widths, keyboard interactions, navigation, filters, city interactions, and resume link after each significant change.

## Suggested next development phase
1. Replace the authored illustrative UI concepts with actual project screenshots when available, retaining the case study structure.
2. Source verified, license-compatible skill logo SVGs and replace the locally drawn approximations.
3. Add richer building-specific interiors and subtle city animations without compromising loading time or accessibility.
4. Consider moving the interface into reusable components only when complexity justifies a framework. Keep a functional static build or clear local development instructions.
