# Complete the remaining SkillPulse prompts

## Scope
Apply the unfinished prompts from the attached nine-step checklist in order. Keep the existing SkillPulse checklist, role search, company-track toggle, readiness score, missing-skill roadmap, saved progress, and custom-role support. Compare Roles stays removed, and Resume Checker stays removed because of the user's later request.

## Work plan
1. Finish the free-use/account flow: five role-detail views and two skill checks for guests, persistent local counters, account signup/login/logout, and unlimited signed-in use. Apply the role limit to detail-page visits, not the existing role selector.
2. Expand every catalog role to 15–18 tagged skills organized as College Skills, Technical Skills, Core Fundamentals, and Soft Skills. Preserve source tags and keep readiness scoring in the project's required 40–20–20–20 model.
3. Build the 500+ searchable role directory with category, salary, difficulty, and company filters; role detail pages with salary, employers, difficulty, and a three-month plan; and role-specific application links.
4. Improve role autocomplete and custom-role handling while retaining the four quick picks and saved roles.
5. Add click-to-open skill details with role relevance, a seven-day study plan, learning/practice links, a mini-project idea, Mark as Done, and college-versus-industry roadmap guidance.
6. Apply the simple navy, slate, white, and teal palette through semantic theme tokens without gradients.
7. Add a downloadable PDF study plan and verify the key role, filter, access, skill, print, and responsive flows; fix issues found.

## Technical approach
Keep scoring, role resolution, skill generation, filters, and plan generation as pure functions in `src/lib`; keep UI rendering in `src/components/skillpulse`. Add separate TanStack routes for the role directory and role details, each with route-specific metadata. Use the existing local-storage access counter and authentication flow. Use the already-installed PDF library only in the browser click handler. Add focused tests for role counts and uniqueness, category/source coverage, filters, scoring, free limits, plans, and access parsing.
