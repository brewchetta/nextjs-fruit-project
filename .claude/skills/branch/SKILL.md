---
name: branch
description: Switch the working tree to a named git branch. Use when the user runs /branch <name> or asks to swap/switch/checkout to a branch.
argument-hint: <branch-name>
allowed-tools: Bash(git branch:*), Bash(git switch:*), Bash(git status:*), Bash(git fetch:*), Bash(git rev-parse:*), Bash(git show-ref:*)
disable-model-invocation: true
---

# /branch

Switch to the branch the user named: `$ARGUMENTS`

## Steps

1. **No branch name given** (`$ARGUMENTS` is empty): run `git branch -a`, show the user the list with the current branch marked, ask which one they want, and stop.

2. **Already on it:** if `git rev-parse --abbrev-ref HEAD` equals the name, say so and stop.

3. **Find the branch:**
   - Local: `git show-ref --verify --quiet refs/heads/<name>`
   - Remote only: `git show-ref --verify --quiet refs/remotes/origin/<name>`. If it isn't found, run `git fetch origin` once and check again.

4. **Switch:**
   - Local branch exists: `git switch <name>`
   - Only on origin: `git switch <name>` (git creates a local branch tracking `origin/<name>`).
   - Exists nowhere: do **not** create it automatically. Tell the user it doesn't exist and ask whether to create it from the current branch with `git switch -c <name>`.

5. **If the switch fails** because uncommitted changes would be overwritten: show the files git listed and ask the user whether to commit, stash, or cancel. Never stash, reset, discard, or force (`-f`, `--discard-changes`) without the user's explicit yes.

6. **Report:** run `git status -sb` and tell the user in one or two lines which branch they're on now and whether it's ahead/behind its upstream (or has no upstream).

## Rules

- Never commit, push, merge, or delete branches as part of this skill.
- Uncommitted changes that don't conflict carry over to the new branch; mention it if `git status` shows any.
