---
name: sparkle-down
description: Clean a Markdown file so it has zero markdownlint errors, by writing a lint-free <name>.clean.md copy next to it and changing only markup, never wording. Use when the user points at a .md file and asks to clean, lint, tidy or fix it, or says "sparkle-down".
---

# Sparkle-down

Turn one **Source file** into a **Clean copy**: `<name>.clean.md` in the same folder, with zero markdownlint violations. The terms are defined in the repo's `GLOSSARY.md`.

Every lint step goes through the helper in this folder. It runs `markdownlint-cli2@0.24.2` through `npx`, on an isolated temporary copy of the file, so stray config files are never picked up:

```bash
node <skill-dir>/sparkle.mjs copy    <source.md>                       # writes the Clean copy, prints its path
node <skill-dir>/sparkle.mjs configs <source.md>                       # lists Project configs, as JSON
node <skill-dir>/sparkle.mjs lint    <file.md> [--fix] [--config <p>]  # prints {count, violations}
```

Without `--config`, the helper uses the **Bundled config** (`.markdownlint-cli2.jsonc` in this folder): every default rule on, except MD013 (line length).

## Rules

- **One Source file per run.** Never modify it.
- **Markup-only fixes.** Change Markdown syntax only. Never reword, reorder, add or remove text. The one exception is a title the user supplies for MD041.
- **Clean means zero violations** under the chosen config, nothing more. Leave non-lint problems alone, such as tracking query strings or HTML entities.
- **Never add a Suppression** (a `markdownlint-disable` comment) unless the user explicitly asks for that exact one. Keep any that already exist. Report every Suppression.
- **Never claim the copy is Clean** unless the last lint reported `count: 0`.

## Steps

### 1. Choose the config

Run `configs`. If it lists nothing, use the Bundled config. If it lists any Project config, **stop and ask** the user, giving each path:

1. **Bundled**: ignore the Project config and use the Bundled config.
2. **Augment**: write a merged config to a scratch file named `.markdownlint-cli2.jsonc`. It holds the Project config's rules plus the Bundled settings, with the Project config's settings winning wherever they conflict. Pass it with `--config`. Never edit the Project config. In the report, list the settings that were added and the path of the Project config, so the user can copy them across.
3. **Project**: pass the Project config's own path with `--config`.

### 2. Make the copy

Run `copy`. If a Clean copy already exists, it is overwritten without asking.

### 3. Fix rounds (at most 3)

In each round:

1. Run `lint <clean copy> --fix`. This applies the automatic fixes and lists what is left.
2. If the count is 0, stop.
3. Fix each remaining violation by hand, using the guidance below.
4. Run `lint` again. Stop if the count is 0 or this was round 3.

Keep a tally of violations fixed per rule. To get it, run `lint` without `--fix` before round 1.

Judgment fixes:

- **MD036** (a bold line used as a heading): decide case by case. If the line really introduces a section, make it a heading one level below the nearest heading above it. If it is only emphasis, or part of a diagram-like run of short lines, remove the bold markers so it becomes a plain paragraph.
- **MD040** (a code block with no language): add the language when it is clearly visible (`python`, `bash`, `json`, …). Otherwise use `text` and record it as an **Open question**.
- **MD041** (the first line is not a heading): do not invent a title. Record it as an Open question, with a suggested title drawn from the content.
- **Anything else** you cannot fix without changing wording: record it as an Open question.

### 4. Open questions

If any Open questions exist, ask them all in one round, numbered. Give each one a recommended answer, worded so that "yes" accepts it. For example:

```text
❓ **Q1** - **Title (MD041)**: The file has no title. Should I add `# Local voice assistant roadmap` on line 1?

➡️ Yes, use that title.
```

Apply the answers:

- For a supplied title, insert `# <title>` as line 1 and follow it with a blank line.
- If the user declines a title, leave MD041 unfixed. Add `<!-- markdownlint-disable-next-line MD041 -->` only if the user explicitly asks for that comment.

Then run `lint` once more. This final lint does not count toward the 3-round cap.

### 5. Report

End with:

1. The Clean copy's path.
2. **Clean** or **Not clean**, and how many Fix rounds it took.
3. The number of violations fixed, per rule.
4. Every `text` code-block label and every Suppression, each with its line number.
5. Any remaining violations, as `line rule message`.
6. If the merged config was used, the settings to add and the path of the Project config.
7. A copyable diff command: `git diff --no-index <source> <clean copy>`.
