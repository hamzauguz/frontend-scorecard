# Security policy

## What frontend-scorecard does

- It reads files on your machine and writes reports (Markdown, PDF, PNG) to a folder you choose.
- It never sends your code, your score or your project name anywhere.
- When you ask it to score a GitHub repo, it downloads that repo to a temporary folder (with `git` or as an archive from GitHub), scores it locally and deletes it.

Problems that could break these promises are security issues: for example code being sent somewhere, files written outside the output folder or the temp folder, or a downloaded repo being able to run code on your machine.

## Supported versions

Security fixes are released for the latest version only.

## Reporting a vulnerability

Please **don't open a public issue**. Instead:

1. Use GitHub's private reporting: **Security → Report a vulnerability** on this repository.
2. Describe the problem, how to reproduce it, and what an attacker could do with it.

You'll get a reply within a week. Once a fix is released, you'll be credited in the changelog unless you prefer not to be.
