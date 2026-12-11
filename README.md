<div align="center">

<img src="web/public/icon.png" width="112" alt="Parable app icon" />

# Parable

**Write a thought. Get a wiki.**

Parable sorts your rough notes with [PARA](https://fortelabs.com/blog/para/), cleans them up,<br />
and commits them as plain Markdown to your own GitHub repository.

[![Latest release](https://img.shields.io/github/v/release/Seung-o/parable-app?label=release&color=e8a13a)](https://github.com/Seung-o/parable-app/releases/latest)
![macOS 13+](https://img.shields.io/badge/macOS-13%2B-1f2a44)
![Apple Silicon](https://img.shields.io/badge/Apple%20Silicon-only-1f2a44)
![Notarized](https://img.shields.io/badge/Apple-notarized-1f2a44)

[**Download for Mac**](https://parable-ten.vercel.app/download) · [Website](https://parable-ten.vercel.app/en) · [Release notes](https://github.com/Seung-o/parable-app/releases/latest)

**English** · [한국어](README.ko.md)

</div>

---

## What it does

1. **Write.** Type a messy line, paste meeting notes, or attach a PDF or photo. Type `@` to choose where it goes yourself.
2. **Sort.** AI picks the PARA category (Projects, Areas, Resources) and the format. When it's unsure, it asks one short multiple-choice question.
3. **Refine.** You get a clean Markdown note — decisions, to-dos, due dates — to save as is, move or edit.
4. **Commit.** Parable commits the file to your GitHub repository. It's plain Markdown, readable without the app.

Also included: note search (<kbd>⌘</kbd><kbd>P</kbd>), find in note (<kbd>⌘</kbd><kbd>F</kbd>), links and a graph view, a calendar, and automatic visuals.

## Requirements

| | |
| --- | --- |
| Mac | Apple Silicon (M1 or later). Intel Macs are not supported. |
| macOS | 13 Ventura or later |
| GitHub | An account. Parable writes to a repository you choose or create. |
| AI | [Claude Code](https://docs.anthropic.com/en/docs/claude-code), installed and signed in. Parable finds it automatically. |

## Install

1. Download `Parable_x.y.z_aarch64.dmg` from the [website](https://parable-ten.vercel.app/download) or the [latest release](https://github.com/Seung-o/parable-app/releases/latest).
2. Open the dmg and drag **Parable** into **Applications**.
3. Launch Parable. If macOS asks for Keychain access, choose **Always Allow** — later updates won't ask again.
4. Follow the setup: sign in to GitHub, pick or create the repository for your wiki, and connect Claude Code.

### Updates

Parable checks for updates itself. When a new version is ready, Parable shows **Restart to update** — choose **Restart**.

## Verify your download

Every release ships `SHA256SUMS` and CycloneDX SBOMs (`parable-js.cdx.json`, `parable-rust.cdx.json`).

```sh
# in the folder that holds the dmg
curl -LO https://github.com/Seung-o/parable-app/releases/latest/download/SHA256SUMS
shasum -a 256 -c SHA256SUMS --ignore-missing
# Parable_x.y.z_aarch64.dmg: OK
```

Check the signature and notarization after installing:

```sh
spctl -a -vv /Applications/Parable.app
# source=Notarized Developer ID
```

In-app updates install only after their signature is verified against the public key built into the app.

## Your data

- Notes live in **your** GitHub repository as Markdown files. Parable doesn't run a server that stores them.
- To organize a note, Parable sends it to Claude through **your own** Claude Code sign-in.
- The app's local database is encrypted, and credentials are kept in the macOS Keychain.

## About this repository

This repository hosts release files and the [website](web/) only. Parable's source code is private.

The website is a Next.js app in [`web/`](web/), deployed on Vercel. `/download` always points to the latest dmg.
