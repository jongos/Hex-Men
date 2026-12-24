# Install Hex Men skills

Use Node.js 22.20+ and Git. Run these commands from any directory.

```sh
npx github:jongos/Hex-Men list
npx github:jongos/Hex-Men install dazzler mojo --dry-run
npx github:jongos/Hex-Men install dazzler mojo
npx github:jongos/Hex-Men install review
npx github:jongos/Hex-Men update mojo
npx github:jongos/Hex-Men install incursion
npx github:jongos/Hex-Men update
```

| Bundle | Skills | Start here when… |
| --- | --- | --- |
| design | Dazzler, Mojo | You need a visual direction and sharper copy. |
| review | Spiral, Longshot, Shatterstar | You want to rehearse handoffs, test the interface and simplify the plan. |
| all | Both bundles plus Incursion and Colossus | You also want product synthesis and workspace auditing. |

Combine bundles and individual names in one command. Full skill identifiers also work. Each selection runs once. By default the installer creates `.agents/skills` in the current user’s home folder. Check the exact destination with `--dry-run`. For a project-only install, run these from the project root.

```sh
npx github:jongos/Hex-Men install incursion --dir .agents/skills
npx github:jongos/Hex-Men update incursion --dir .agents/skills
```

Use the same directory for updates. A relative path starts in the directory where you run the command. A quoted `~` at the start of a path expands to your own home folder, even in shells that pass it literally. For Claude Code, try `npx github:jongos/Hex-Men install design --dir "~/.claude/skills"`. For another host, pass its skills directory with `--dir`. Choose one scope to avoid duplicates. If you already have a working copy, keep using its installer and location. Restart your agent to discover new skills.

## Updates and recovery

The installer downloads the current default branch of each selected repository using Git. Review upstream changes before updating. It copies only the skill directory, records the commit and content digest in .hex-men.json and runs no skill scripts. Each project's own terms apply.

Install skips existing managed copies. Update with no names checks all managed skills in the chosen directory. Named updates require prior installation. Dry runs check local state without contacting GitHub. They do not check for new revisions.

If a destination contains local edits, a link or an unmanaged installation, the command stops. Use a separate directory to compare versions. Downloads finish before activation. Each replacement retains its previous directory under a printed .hex-backup- path beside the skills root. To restore, close your agent, move the current skill aside and move the saved skill folder back to its original location. If activation fails midway, earlier skills may already be updated. Check the printed results before retrying.

Run `npm test` for offline tests. From a source checkout, substitute `node hex-men.mjs` for `npx github:jongos/Hex-Men`.
