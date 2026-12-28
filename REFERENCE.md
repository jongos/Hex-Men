# Collection Reference

[Return to Hex Men](README.md).

![Hex Men â€” Eight Projects. Distinct Roles.](docs/readme-banner.svg)

# Hex Men

A master hub for eight independent projects by Jon Gosier: combining product ideas, creating interfaces, inspecting design reasoning, testing rendered experiences, rehearsing workflows, evaluating simplification, sharpening language and auditing developer workspaces with restricted approved cleanup.

Hex Men is a playful nod to X-Men, whose character names inspired the collection. This is an independent collection with no official Marvel affiliation or endorsement. The collection name does not assign a character origin to every project.

## Choose the job

| Project | Role | Source entrypoint and status |
|---|---|---|
| [Dazzler](https://github.com/jongos/Dazzler#install-dazzler) | Shape typography, color, layout and imagery around the task and your brand. | [`dazzler-frontend`](https://github.com/jongos/Dazzler/blob/main/skills/dazzler-frontend/SKILL.md). Public skill with documented installation options. |
| [Longshot](https://github.com/jongos/Longshot#give-it-a-goal) | Follow visible cues, check the result and capture steps to reproduce obstacles. | [`longshot-human-centered-ui`](https://github.com/jongos/Longshot/blob/main/skills/longshot-human-centered-ui/SKILL.md). Public review skill; agent inspection does not replace human research. |
| [Style Science](https://github.com/jongos/style-science#try-the-core) | Compare observations with declared requirements in JavaScript or Python. See what passes, fails or remains unknown. | [Project README](https://github.com/jongos/style-science/blob/main/README.md). Its GDC-0 foundation is an early engineering prototype, not a validated model of design quality or automatically an installable skill. |
| [Spiral](https://github.com/jongos/Spiral#rehearse-a-workflow) | Trace what each person can see and do when a decision arrives late or a notification fails. | [`spiral-workflow-rehearsal`](https://github.com/jongos/Spiral/blob/main/skills/spiral-workflow-rehearsal/SKILL.md). Public skill; logical rehearsal, not human behavior simulation. |
| [Shatterstar](https://github.com/jongos/Shatterstar#install-and-try-it) | Compare simpler options, protect recovery paths and question storage and memory costs. | [`shatterstar-product-simplification`](https://github.com/jongos/Shatterstar/blob/main/skills/shatterstar-product-simplification/SKILL.md). Public skill; recommendations do not authorize implementation deletion. |
| [Mojo](https://github.com/jongos/Mojo#use-mojo) | Cut repetition while keeping your voice, facts and conditions that affect a decision. | [`mojo-language`](https://github.com/jongos/Mojo/blob/main/skills/mojo-language/SKILL.md). Write clear answers, product copy, instructions and agent updates. |
| [Colossus](https://github.com/jongos/Colossus#install-on-windows) | Survey workspace metadata on Windows, macOS or Linux. Separate cleanup permanently deletes eligible files on local Windows NTFS only after user approval of each exact plan. | [`colossus`](https://github.com/jongos/Colossus/blob/main/skills/colossus/SKILL.md). Rust CLI and Codex/Claude skill. v0.9.0 adds permanent deletion of supported regular files on local Windows NTFS after fresh approval of an exact plan; audits and the separate Python metadata survey remain read-only. Experimental; no redistribution license selected. |
| [Incursion](https://github.com/jongos/Incursion#install) | Start with a rough idea or combine several references. Incursion borrows a rule from another field to invent a new way to solve your problem. | [`incursion`](https://github.com/jongos/Incursion/blob/main/skills/incursion/SKILL.md). Implementation requires an explicit request. |

Colossus cleanup scope and public access were checked against GitHub on 2026-10-30. Audit findings are not deletion authorization.

The original five project entries were checked on 2026-10-23; Mojo was added on 2026-10-24. These descriptions are not maturity ratings or compatibility guarantees. Source repositories remain authoritative for current behavior, requirements, releases and validation limits. Spiral, Shatterstar and Colossus public access was verified on 2026-10-30.

## Optional complementary use

Start with the question that matters. Spiral can expose a missing notification before an approval workflow is built. Dazzler can create its interface, with Style Science supplying inspectable constraints where appropriate. Longshot can then independently test a rendered task. Shatterstar can assess whether overlapping destinations should be combined while preserving retrieval and recovery. Mojo can sharpen the resulting copy and agent updates.

This is an example of complementary use, not a mandatory dependency chain or automatic orchestration. Dazzler's source documents its own relationship to Style Science; consult each project's requirements. Any project can be selected for its relevant role without treating the whole collection as one installed system.

After making a skill available in a compatible host, example requests are:

- `Use $dazzler-frontend to refine this dashboard's hierarchy and visual character.`
- `Use $longshot-human-centered-ui to test this rendered task and report reproducible evidence.`
- `Use $spiral-workflow-rehearsal to trace this approval workflow using only each role's visible information.`
- `Use $shatterstar-product-simplification to assess these duplicate views while preserving comparison, export and recovery.`

- `Use $colossus to audit this explicitly selected developer workspace. Do not execute cleanup.`

- `Use $incursion to help our group chat turn saved restaurant suggestions into dinner plans.`
- `Use $incursion to combine this queue screenshot and this repair log guide into a product plan. Preserve recovery.`

- `Use $mojo-language to cut repetition, needless nuance and overly cautious language from this output.`

For Style Science, begin with its README and integration documentation. The [Hex Men installer](INSTALL.md) manages seven skill folders. Installing a skill grants no permission to change an application, run experiments or send external messages.

## Catalog and maintenance

[catalog.json](catalog.json) is a small machine-readable directory, not an installation manifest. `skill` is null for Style Science; it does not invent a skill entrypoint. Verification dates describe the recorded snapshot, not continuous monitoring. Branch links follow upstream changes and are not version pins.

Keep source, issues and releases in the individual repositories. To update this hub, verify each repository's canonical URL, default branch, entrypoint/frontmatter and stated status; update the table and catalog together. Do not copy source packages into this repository or infer shared licensing or compatibility from membership.

## Landing Page Source

[Preview source](docs/index.html) Â· [Design notes](docs/DESIGN.md). [Visit the Hex Men website](https://jongos.github.io/Hex-Men/). To preview a local checkout with Python available, run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and open `http://127.0.0.1:8000`. No installation is needed for the site itself.

The page uses original vector illustrations and locally bundled Inter and League Gothic fonts, with their notices in `docs/fonts/`. Public hosting or Pages configuration requires a separate publication decision; repository visibility remains unchanged.

[Desktop preview](docs/previews/desktop.jpg) Â· [Mobile preview](docs/previews/mobile.jpg) Â· [Validation scope](docs/VALIDATION.md)
