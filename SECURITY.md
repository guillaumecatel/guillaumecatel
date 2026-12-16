# Security Policy

## Reporting a vulnerability

Please **do not open a public issue** for a security problem. Report it
privately:

- with GitHub's private vulnerability reporting ("Security" tab, "Report a
  vulnerability"), when it is enabled on the repository;
- otherwise by email to [hello@guillaumecatel.com](mailto:hello@guillaumecatel.com).

Include a description of the issue, the steps to reproduce it, the affected
workspace or file, and its potential impact. We aim to acknowledge reports
within 5 business days and will keep you informed until the issue is resolved.

## Supported versions

The project is in early development: only the `main` branch and the latest
version are supported.

## Scope

This repository is a project template: design tokens, a component library,
fonts, a Storybook app, and the tooling around them (generators, git hooks,
CI workflows). Reports about the following are especially welcome:

- the CI workflows (untrusted input, permissions, unpinned actions);
- the generators and build scripts (paths, shell commands);
- the dependencies and their pinned versions;
- the CLI published to npm, `apps/cli` (what it downloads, writes and runs); <!-- template:only repository -->
- the components (XSS through props or slots, accessibility issues that
  expose content).

## Practices

- Never commit secrets: keep them in environment variables or the CI secret
  store.
- Dependencies are pinned to exact versions and updated by Dependabot;
  GitHub Actions are pinned to a commit SHA.
- Third-party agent skills (`.agents/skills`) are pinned by commit and hash in
  `skills-lock.json`; review their scripts before running them.
- Font files keep their license: only families that can be redistributed (SIL
  Open Font License) are added.
