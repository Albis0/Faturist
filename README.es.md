<p align="center">
  <img src="public/faturist-logo.svg" width="120" alt="Faturist logo">
</p>

<h1 align="center">Faturist</h1>

<p align="center">Editor de diseño XSLT para plantillas de factura electrónica turca (e-Fatura / e-Arşiv), con vista previa en vivo.</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows-0078D4?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white" alt="Tauri 2">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Monaco Editor-4.7.0-1E1E1E?logo=visualstudiocode&logoColor=white" alt="Monaco Editor">
  <a href="https://mikon.albis.dev"><img src="https://img.shields.io/badge/icons-mikon-FF4A26" alt="mikon icons"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/24x18/gb.png" width="24" height="18" alt="English"> English</a> &nbsp;·&nbsp; <a href="README.tr.md"><img src="https://flagcdn.com/24x18/tr.png" width="24" height="18" alt="Türkçe"> Türkçe</a> &nbsp;·&nbsp; <a href="README.es.md"><img src="https://flagcdn.com/24x18/es.png" width="24" height="18" alt="Español"> <b>Español</b></a> &nbsp;·&nbsp; <a href="README.de.md"><img src="https://flagcdn.com/24x18/de.png" width="24" height="18" alt="Deutsch"> Deutsch</a>
</p>

---

## Características

- **Vista previa en vivo**: la factura se vuelve a generar mientras escribes el XSLT o el XML
- **Editor Monaco**: el editor de VS Code, con resaltado de XML
- **Edita XSLT y XML a la vez**: <kbd>Ctrl</kbd>+<kbd>S</kbd> guarda ambos archivos
- **Aviso de cambios sin guardar** al cerrar la aplicación
- **Resiste la recarga**: <kbd>F5</kbd> conserva los archivos abiertos y tus cambios
- **Paneles redimensionables** y DevTools integradas (<kbd>F12</kbd>)

## Instalación

Descarga el último `Faturist_x.y.z_x64-setup.exe` desde la página de **Releases** y ejecútalo.

## Desarrollo

Requisitos: [Bun](https://bun.sh), [Rust](https://rustup.rs) y WebView2 (incluido en Windows 11).

```bash
bun install          # instalar dependencias
bun run tauri dev    # iniciar en modo desarrollo
bun run tauri build  # generar el instalador
```

## Tecnologías

[Tauri 2](https://tauri.app) · [React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) · [Monaco Editor](https://microsoft.github.io/monaco-editor/) · [Mikon Icons](https://mikon.albis.dev)
