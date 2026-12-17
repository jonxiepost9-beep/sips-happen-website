# Adding a workflow - how the next numbered folder is made

Add a workflow once you have done the job by hand a few times and the steps repeat.

1. Create the next numbered folder, such as `02_content/` or `03_ads/`.
2. Give it a `CONTEXT.md` that lists its stages, and one folder per stage under `stages/`. Copy the headings from any stage in `02_website/`.
3. Put code in that workflow's own `code/` folder, with tests. Stage files only name the command to run.
4. Put facts that two workflows need in `_shared/`. Keep everything else inside the workflow.
5. Add a row to both tables in `AGENTS.md` and a skill under `.claude/skills/`.
6. Run `python -I _tools/links.py`.
