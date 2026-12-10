---
goal: "Redesign nixwerk.de as a static, accessible, responsive home for all eight nixwerk projects and practical technical writing, with light/dark themes and preserved documentation and syntax-highlighting behavior."
files:
  - "@_data/projects.yml"
  - "@_layouts/default.html"
  - "@assets/css/style.css"
  - "@assets/js/theme.js"
  - "@index.md"
  - "@blog.md"
  - "@about.md"
  - "@_config.yml"
  - "@sphinxpress.toml"
test_commands:
  - "bundle exec jekyll build --trace"
  - "just sphinxpress-check"
  - "just sphinxpress-build"
expected_outputs:
  - "Jekyll builds successfully with no Liquid errors."
  - "Generated homepage contains all eight projects, dynamic post metrics, recent post links, canonical nixwerk GitHub URLs, and working internal docs URLs."
  - "SphinxPress source check/build succeeds, or any unavailable prerequisite and required follow-up is recorded without hand-editing generated output."
acceptance_criteria:
  - id: ac-0001
    text: "A manually maintained, alphabetical _data/projects.yml contains exactly the eight listed public projects, their specified descriptions, canonical nixwerk repository URLs, and available internal and external documentation URLs; project cards and navigation are generated from this data."
    mandatory: true
  - id: ac-0002
    text: "The homepage has the specified project-and-writing positioning, a two-column responsive hero, project and recent-post sections, metrics generated from site.data.projects and site.posts, and a tool-documentation callout; all eight project cards and the newest three posts render dynamically with the required links and metadata."
    mandatory: true
  - id: ac-0003
    text: "The shared layout provides the responsive, data-driven Projects details dropdown, links to Home, Blog, Docs, About, and github.com/nixwerk, accessible theme toggle, and quiet footer with legal links; description metadata is escaped, existing metadata and icons remain, and tool-doc.css remains conditionally loaded with the tool-doc body class."
    mandatory: true
  - id: ac-0004
    text: "Light and dark themes initialize before paint, default to the system preference when no choice is stored, persist explicit choices, expose accessible toggle state and labels, and retain readable Rouge highlighting in both themes."
    mandatory: true
  - id: ac-0005
    text: "The blog index presents every post in the shared visual system, About distinguishes the nixwerk organization from the personal GitHub profile, and site metadata is updated without changing existing Markdown, Rouge, or permalink behavior."
    mandatory: true
  - id: ac-0006
    text: "The responsive design has visible keyboard focus, usable touch/keyboard project navigation, reduced-motion support, no viewport overflow, readable cards and hero, and preserves wide tool documentation, responsive blog images, and horizontally scrollable code blocks."
    mandatory: true
  - id: ac-0007
    text: "The Jekyll site builds with all required routes and existing posts intact; SphinxPress source URLs for pydrime and syncengine use github.com/nixwerk, and generated SphinxPress files are changed only by actual regeneration, never by hand."
    mandatory: true
todos:
  - id: plan-todo-0001
    text: "Add @_data/projects.yml with the eight specified projects in alphabetical order and their exact descriptions, canonical repository URLs, and available documentation URLs."
    mandatory: true
    validation_hint: "Inspect the YAML for eight alphabetized entries, exact descriptions, canonical github.com/nixwerk repository URLs, and the specified internal and external documentation URLs."
    criterion_refs: [ac-0001]
  - id: plan-todo-0002
    text: "Update only the pydrime and syncengine repository URLs in @sphinxpress.toml to the nixwerk organization and regenerate output through SphinxPress when available."
    mandatory: true
    validation_hint: "Run just sphinxpress-check and just sphinxpress-build when the configured sibling repositories and tooling are available; never hand-edit generated output."
    criterion_refs: [ac-0007]
  - id: plan-todo-0003
    text: "Rebuild @_layouts/default.html with escaped description metadata, preserved metadata/assets, project dropdown, primary navigation, legal footer links, and conditional tool-doc assets/body class."
    mandatory: true
    validation_hint: "Build the site and inspect generated pages for navigation links, project dropdown entries, metadata, theme script references, tool-doc.css, and footer legal links."
    criterion_refs: [ac-0003, ac-0007]
  - id: plan-todo-0004
    text: "Implement @assets/js/theme.js and the layout's pre-paint theme initialization for accessible light/dark selection, system preference, persistence, labels, and icons."
    mandatory: true
    validation_hint: "Inspect the initialization and toggle behavior for no-flash setup, system-default selection, saved preference, aria-pressed, action labels, and icon switching."
    criterion_refs: [ac-0003, ac-0004]
  - id: plan-todo-0005
    text: "Refactor @assets/css/style.css into the responsive light/dark nixwerk design system while preserving Rouge colors, code scrolling, responsive images, and wide tool documentation."
    mandatory: true
    validation_hint: "Inspect theme tokens, focus styles, reduced-motion rules, responsive breakpoints, Rouge token selectors, code overflow, image sizing, and tool-doc width/navigation."
    criterion_refs: [ac-0004, ac-0006]
  - id: plan-todo-0006
    text: "Replace @index.md with the dynamic homepage hero, project/post metrics, positioning section, project cards, recent posts, and documentation callout."
    mandatory: true
    validation_hint: "Run bundle exec jekyll build --trace and inspect _site/index.html for eight project cards, generated counts, three recent post links, internal documentation links, and no unresolved Liquid syntax."
    criterion_refs: [ac-0001, ac-0002, ac-0007]
  - id: plan-todo-0007
    text: "Restyle @blog.md with a writing introduction and visual-system post cards for every post."
    mandatory: true
    validation_hint: "Build the site and inspect _site/blog/index.html to confirm every post, semantic dates, excerpts, and post links render."
    criterion_refs: [ac-0005, ac-0007]
  - id: plan-todo-0008
    text: "Align @about.md and @_config.yml with the new nixwerk organization identity and site description while preserving existing routing and highlighter settings."
    mandatory: true
    validation_hint: "Inspect the About page and configuration diff; confirm github.com/nixwerk and the personal github.com/holgern profile are distinguished and existing permalink/highlighter settings remain."
    criterion_refs: [ac-0005, ac-0007]
  - id: plan-todo-0009
    text: "Run the Jekyll integration build and inspect generated homepage, blog, tool, legal, and post pages for acceptance criteria and regressions."
    mandatory: true
    validation_hint: "Run bundle exec jekyll build --trace; inspect generated output for required routes, links, metadata, docs assets, syntax highlighting, and unchanged generated files unless SphinxPress regenerated them."
    criterion_refs: [ac-0001, ac-0002, ac-0003, ac-0004, ac-0005, ac-0006, ac-0007]
---

# nixwerk homepage redesign

## Summary

Turn the current minimal homepage into a static, data-driven landing page for the eight public projects in the nixwerk organization and Holger's practical technical writing. Use ledgerwerk as a design-system reference while retaining nixwerk's blue identity, familiar dark code-reading experience, and existing Jekyll/SphinxPress structure. Keep the work bounded to source/site files and genuine SphinxPress regeneration, without adding client-side APIs, frameworks, external fonts, analytics, or other non-goals from the brief.

## Implementation Changes

- Add the alphabetical `_data/projects.yml` inventory with the specified descriptions, canonical `github.com/nixwerk` repository links, internal docs links, and available external documentation homepages.
- Rebuild the shared layout with escaped description metadata, pre-paint theme selection, a native data-driven Projects dropdown, focused primary navigation, legal footer links, and preserved favicon, robots, tool-doc stylesheet, and tool body behavior.
- Add the small persistent light/dark theme toggle and refactor the existing stylesheet into semantic light/dark tokens and responsive hero, project, post, navigation, and callout components. Retain the complete Rouge palette, code scrolling, responsive images, and wider tool-documentation layout.
- Replace the homepage with the personal/open-source hero, dynamic project/post metrics, positioning section, all eight data-driven project cards, three newest post cards, and tool documentation callout. Restyle the all-posts index and update About/site metadata as specified.
- Change only the pydrime and syncengine SphinxPress source repository URLs to the nixwerk organization. Where configured sibling sources and tooling permit, run the real SphinxPress check/build; do not patch generated documentation or navigation by hand.

## Tests

- Run `bundle exec jekyll build --trace` and inspect generated homepage, blog, About, legal, post, and tool-documentation pages for Liquid output, routes, links, metadata, and preserved assets.
- Check the generated homepage for eight project cards, dynamic project/post metrics, three recent posts, internal docs URLs, and nixwerk GitHub links; check the blog page still lists all posts.
- Run `just sphinxpress-check` and `just sphinxpress-build` if the configured tool repositories and dependencies are usable, then rebuild Jekyll and inspect generated navigation/source links.
- Inspect both theme palettes, pre-paint initialization, persisted/system theme behavior, keyboard focus, reduced-motion handling, mobile overflow/dropdown constraints, code highlighting/scrolling, and tool-doc width. Use browser screenshots only if a suitable environment is available.

## Assumptions

- The brief is the source of truth for project inventory, copy, navigation, visual behavior, accessibility, and scope.
- Existing Jekyll routes, legal page text, blog articles, and SphinxPress-generated content remain intact except for changes produced by a real regeneration.
- SphinxPress regeneration is attempted only when the configured sibling repositories and build dependencies are usable; otherwise the source URL correction remains and the regeneration limitation is reported.

## Out of Scope

- Framework/CMS migration, search, comments, analytics, newsletter, GitHub API calls, live project synchronization, star counters, external UI dependencies, and rewriting existing posts or legal copy.
- Direct edits to generated `_data/tool_nav/**`, search indexes, or `tools/**` documentation, except as outputs from a successful SphinxPress build.
- Broader SphinxPress redesign or changes unrelated to the two repository URLs.
