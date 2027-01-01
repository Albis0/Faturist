<p align="center">
  <img src="public/faturist-logo.svg" width="120" alt="Faturist logo">
</p>

<h1 align="center">Faturist</h1>

<p align="center">XSLT-Design-Editor für türkische E-Rechnungsvorlagen (e-Fatura / e-Arşiv) mit Live-Vorschau.</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows-0078D4?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white" alt="Tauri 2">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Monaco Editor-4.7.0-1E1E1E?logo=visualstudiocode&logoColor=white" alt="Monaco Editor">
  <a href="https://mikon.albis.dev"><img src="https://img.shields.io/badge/icons-mikon-FF4A26" alt="mikon icons"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/24x18/gb.png" width="24" height="18" alt="English"> English</a> &nbsp;·&nbsp; <a href="README.tr.md"><img src="https://flagcdn.com/24x18/tr.png" width="24" height="18" alt="Türkçe"> Türkçe</a> &nbsp;·&nbsp; <a href="README.es.md"><img src="https://flagcdn.com/24x18/es.png" width="24" height="18" alt="Español"> Español</a> &nbsp;·&nbsp; <a href="README.de.md"><img src="https://flagcdn.com/24x18/de.png" width="24" height="18" alt="Deutsch"> <b>Deutsch</b></a>
</p>

---

## Funktionen

- **Live-Vorschau**: Die Rechnung wird beim Tippen im XSLT oder XML neu gerendert
- **Monaco-Editor**: der Editor aus VS Code, mit XML-Hervorhebung
- **XSLT und XML gemeinsam bearbeiten**: <kbd>Strg</kbd>+<kbd>S</kbd> speichert beide Dateien
- **Warnung bei ungespeicherten Änderungen** beim Schließen der App
- **Übersteht Neuladen**: Nach <kbd>F5</kbd> bleiben geöffnete Dateien und Änderungen erhalten
- **Anpassbare Bereiche** und integrierte DevTools (<kbd>F12</kbd>)

## Installation

Lade die neueste `Faturist_x.y.z_x64-setup.exe` von der **Releases**-Seite herunter und führe sie aus.

## Entwicklung

Voraussetzungen: [Bun](https://bun.sh), [Rust](https://rustup.rs) und WebView2 (in Windows 11 enthalten).

```bash
bun install          # Abhängigkeiten installieren
bun run tauri dev    # im Entwicklungsmodus starten
bun run tauri build  # Installer erstellen
```

## Technologien

[Tauri 2](https://tauri.app) · [React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) · [Monaco Editor](https://microsoft.github.io/monaco-editor/) · [Mikon Icons](https://mikon.albis.dev)
