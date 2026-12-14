# Sparkle-down

A skill that turns a Markdown file into a lint-free copy without changing what it says.

## Language

**Source file**:
The Markdown file the user points the skill at. The skill never modifies it.
_Avoid_: Input, original, target

**Clean copy**:
The `*.clean.md` file written next to the **Source file**, holding the cleaned result.
_Avoid_: Output, fixed file

**Clean**:
Having zero markdownlint violations under the skill's lint config. Nothing beyond the lint rules counts.
_Avoid_: Tidy, sanitized, fixed

**Markup-only fix**:
A change to Markdown syntax that leaves the wording of the text untouched.
_Avoid_: Rewrite, edit

**Fix round**:
One pass of fixing the **Clean copy**: automatic fixes, then judgment fixes, then a re-lint.
_Avoid_: Iteration, attempt

**Open question**:
A decision about the **Clean copy** that only the user can make, such as a missing title or an uncertain code-block language. The questions are asked together, after the **Fix rounds**.
_Avoid_: Prompt, flag, TODO

**Suppression**:
An inline markdownlint-disable comment in the **Clean copy**. It is added only when the user asks for it explicitly, and it is always reported.
_Avoid_: Ignore, exception, waiver

**Bundled config**:
The lint config shipped with the skill, which defines **Clean** by default.
_Avoid_: Default config, our config

**Project config**:
A markdownlint config file found in the **Source file**'s folder or any folder above it, up to the git root.
_Avoid_: Local config, user config
