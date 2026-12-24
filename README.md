![Hex Men](docs/readme-banner.svg)

# Hex Men

## Beyond Imitation

Eight tools and skills that help AI agents reason about design, develop original solutions and explain their decisions.

[Read the manifesto](#the-hex-men-manifesto) · [Install skills](#assemble-your-team) · [Visit the website](https://jongos.github.io/Hex-Men/) · [Meet the team](#meet-the-team) · [Enter the Danger Room](#enter-the-danger-room) · [Skill names and prompts](REFERENCE.md) · [JSON catalog](catalog.json)

## Assemble Your Team

With Node.js 22.20+ and Git, preview a bundle, install it or add a single skill.

```sh
npx github:jongos/Hex-Men install design --dry-run
npx github:jongos/Hex-Men install design    # Dazzler and Mojo
npx github:jongos/Hex-Men install incursion # Add one skill
npx github:jongos/Hex-Men update            # Refresh managed skills
```

The **review** bundle includes Spiral, Longshot and Shatterstar. Use `npx github:jongos/Hex-Men install all` for all seven skills. Colossus needs its separate CLI. Style Science is a standalone toolkit.

By default the installer puts skills in `.agents/skills` under your home folder. For a project-only install, run from the project root and add `--dir .agents/skills` to install and update commands.

[Browse bundles, preview changes and choose an install directory](INSTALL.md)

## Meet the Team

| Choose a task | Project | What you get |
|---|---|---|
| [Design a site, app, report or deck](https://github.com/jongos/Dazzler#install-dazzler) | **[Dazzler](https://github.com/jongos/Dazzler)** | Shape typography, color, layout and imagery around the task and your brand. |
| [Test a working interface](https://github.com/jongos/Longshot#give-it-a-goal) | **[Longshot](https://github.com/jongos/Longshot)** | Follow visible cues, check the result and capture steps to reproduce obstacles. |
| [Check a design requirement](https://github.com/jongos/style-science#try-the-core) | **[Style Science](https://github.com/jongos/style-science)** | Compare observations with declared requirements in JavaScript or Python. See what passes, fails or remains unknown. |
| [Rehearse a handoff](https://github.com/jongos/Spiral#rehearse-a-workflow) | **[Spiral](https://github.com/jongos/Spiral)** | Trace what each person can see and do when a decision arrives late or a notification fails. |
| [Simplify a product or implementation plan](https://github.com/jongos/Shatterstar#install-and-try-it) | **[Shatterstar](https://github.com/jongos/Shatterstar)** | Compare simpler options, protect recovery paths and question storage and memory costs. |
| [Edit copy, documents or agent updates](https://github.com/jongos/Mojo#use-mojo) | **[Mojo](https://github.com/jongos/Mojo)** | Cut repetition while keeping your voice, facts and conditions that affect a decision. |
| [Investigate disk usage](https://github.com/jongos/Colossus#install-on-windows) | **[Colossus](https://github.com/jongos/Colossus)** | Survey workspace metadata on Windows, macOS or Linux. Separate cleanup permanently deletes eligible files on local Windows NTFS only after user approval of each exact plan. |
| [Combine product ideas](https://github.com/jongos/Incursion#install) | **[Incursion](https://github.com/jongos/Incursion)** | Compare two or more product references and turn their strongest ideas into an original design and build plan. |

**Picking your first recruit?** Have two products in mind? [Try Incursion](https://jongos.github.io/Incursion/) to map what each one does well. Start with Spiral while the workflow is still a sketch. Once you can click through it, send Longshot to check the result.

## The Hex Men Manifesto

A designer puts the date in the largest type on a concert poster. Why the date? Because the band just rescheduled. Everyone already knows who’s playing.

Years of practice can make that choice feel intuitive. An AI agent can reproduce the look of the poster and miss the one thing the audience needs to know.

### Teach the Principles

Ask what changed, who needs to know and what they should do next. On the poster, the new date takes the lead. On the ticket page, the same reasoning puts “Your ticket is still valid” beside it.

### Make Room for Original Work

When a machine can reproduce a distinctive style in seconds, creators have good reason to worry about how their work gets used. We want people to be able to brief an agent with a goal and a set of constraints without handing it another designer’s work to imitate.

### Show the Work

Give the person directing the work something they can challenge. Which requirement drove the choice? What alternative did the agent consider? What evidence would change the decision? If readers still turn up on the wrong night, a beautiful poster has failed.

Hex Men works with pretrained models. It can’t change their training history or guarantee originality. What we can ask for is a record of the brief, the decisions and the checks behind the result.

**Teach the principles. Encourage originality. Show the work.**

## Enter the Danger Room

**Training scenario: an approval flow with a disappearing ending.**

A manager approves a request. The screen says “Success.” The requester is still waiting. Where did the decision go?

Here’s how the team could tackle it:

1. **Spiral rehearses the handoff.** What can each role see? Who owns the next step? What happens if the approval arrives late or the notification fails?
2. **Dazzler gives the answer a place on screen.** Shape a clear status, useful hierarchy and an obvious next action.
3. **Style Science brings the checklist.** Declare what must be visible and readable, then check the available observations. Missing evidence stays unknown.
4. **Longshot runs the journey.** Submit, leave, return and look for the approved result. Record what happened and how to verify a fix.
5. **Shatterstar challenges the extra screens.** Could one destination replace three? Check that retrieval, comparison, export and recovery still work.
6. **Mojo writes the line people actually need.** “Approved. Your final version is ready.”

**Meanwhile, back at headquarters:** Colossus inventories the selected Windows development folders and surfaces questions worth investigating. Audit findings never authorize deletion. Restricted cleanup requires explicit approval of an exact-file plan. Even the heavy hitter knows when to keep its hands off.

That’s a team-up you direct. Hex Men is a directory of independent projects; choose one for a focused job or carry its findings into the next.

Already installed Mojo? Try:

```text
Use $mojo-language to rewrite this product overview.
Keep the facts and personality. Cut repetition and needless caveats.
```

[Landing page source](docs/index.html) · [Project catalog](catalog.json) · [Detailed collection reference](REFERENCE.md)

## License

Created by Jon Gosier. Original work is Apache-2.0; bundled fonts retain their own licenses and attribution (see `docs/fonts/`). See [LICENSE](LICENSE).

## Secret Identity

Hex Men is a playful nod to X-Men and the character names that inspired the collection. Created by Jon Gosier. Independent projects; no official Marvel affiliation or endorsement.

**Assemble the right team. Give the next version a better origin story.**
