<p align="center">
  <img src="public/faturist-logo.svg" width="120" alt="Faturist logo">
</p>

<h1 align="center">Faturist</h1>

<p align="center">XSLT design editor for Turkish e-invoice (e-Fatura / e-Arşiv) templates, with live preview.</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows-0078D4?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white" alt="Tauri 2">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Monaco Editor-4.7.0-1E1E1E?logo=visualstudiocode&logoColor=white" alt="Monaco Editor">
  <a href="https://mikon.albis.dev"><img src="https://img.shields.io/badge/icons-mikon-FF4A26" alt="mikon icons"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/24x18/gb.png" width="24" height="18" alt="English"> <b>English</b></a> &nbsp;·&nbsp; <a href="README.tr.md"><img src="https://flagcdn.com/24x18/tr.png" width="24" height="18" alt="Türkçe"> Türkçe</a> &nbsp;·&nbsp; <a href="README.es.md"><img src="https://flagcdn.com/24x18/es.png" width="24" height="18" alt="Español"> Español</a> &nbsp;·&nbsp; <a href="README.de.md"><img src="https://flagcdn.com/24x18/de.png" width="24" height="18" alt="Deutsch"> Deutsch</a>
</p>

---

## Features

- **Live preview**: the invoice re-renders as you type the XSLT or the XML
- **Monaco editor**: the editor behind VS Code, with XML highlighting
- **Edit XSLT and XML together**: <kbd>Ctrl</kbd>+<kbd>S</kbd> saves both files
- **Unsaved changes warning** when you close the app
- **Survives reload**: <kbd>F5</kbd> keeps your open files and edits
- **Resizable panels** and built-in DevTools (<kbd>F12</kbd>)

## Installation

Download the latest `Faturist_x.y.z_x64-setup.exe` from the **Releases** page and run it.

## Development

Requirements: [Bun](https://bun.sh), [Rust](https://rustup.rs) and WebView2 (included in Windows 11).

```bash
bun install          # install dependencies
bun run tauri dev    # start in development mode
bun run tauri build  # build the installer
```

## Tech stack

[Tauri 2](https://tauri.app) · [React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) · [Monaco Editor](https://microsoft.github.io/monaco-editor/) · [Mikon Icons](https://mikon.albis.dev)
