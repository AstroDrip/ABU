# ChatGPT + Patch Development Workflow

This project is intended to be developed through small, reviewable changes rather than replacing large parts of the repository in one step.

## Before requesting a patch

Provide ChatGPT with:
- The current `PROJECT_MASTER_DOCUMENT.md` and relevant feature document.
- The current `DEVELOPMENT_CHECKLIST.md` state.
- The current Git status and latest commit (when Git has been initialized).
- Relevant source files or a fresh project ZIP when necessary.
- Exact error output and the commands already tried, if debugging.

Never include `.env`, database passwords, API secrets, student personal data or real account credentials in a prompt.

## Ask for one bounded change

Describe one feature or one closely related group of fixes. Ask for:
1. Short explanation of the intended behaviour.
2. Files expected to change.
3. Patch file and exact path, or a clearly scoped file replacement only when a patch is unsuitable.
4. Commands to apply the patch and test it.
5. Test cases and known limitations.
6. Documentation/checklist updates required after verification.

## Apply and verify

1. Commit or back up the current working state.
2. Save the patch file.
3. Run `git apply --check <patch-file>` before applying.
4. Apply with `git apply <patch-file>`.
5. Run type-check and build; run module tests once a test suite is introduced.
6. Test the requested behaviour manually in the browser and API.
7. Inspect `git diff` and `git status`.
8. Report test results before asking for the next patch.

On Windows PowerShell, use quoted file paths. Do not run destructive reset/clean commands unless the owner has explicitly agreed and a backup exists.

## Update the project record

Only after the feature is verified:
- Update the corresponding checklist boxes.
- Add a concise entry to `CHANGELOG.md`.
- Update requirements/technical decisions if the behaviour or decision changed.
- Record any remaining issue rather than marking the whole module complete.

## Completion rule

A generated patch is not proof of completion. A feature is complete only when it is applied, checked, tested and its known limitations are recorded.
