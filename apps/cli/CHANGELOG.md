# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.0.0] - 2026-12-27

The first stable version: the program of 3.0.0-beta.2, unchanged. It creates
projects from the last version of the template, `v0.2.0` today.

## [3.0.0-beta.2] - 2026-12-16

### Changed

- "Start a project" copies the last tagged version of the template, no longer
  the state of `main`, and the project keeps its number in `meta.json`

## [3.0.0-beta.1] - 2026-12-16

### Fixed

- "Fetching the template" no longer lasts forever with some versions of Bun,
  1.3.14 among them
- A project whose agent skills cannot be downloaded is still created: the step
  says that it failed

## [3.0.0-beta.0] - 2026-12-13

### Added

- A full-screen card in the terminal: portfolio, project, resume and contact,
  in English and French, with the keyboard or the mouse
- One animated picture per theme of the design system, in light and dark: the
  card wears one, and a project previews them all
- "Start a project": the questions of the template, the themes previewed live,
  then the creation step by step
