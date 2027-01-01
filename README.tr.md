<p align="center">
  <img src="public/faturist-logo.svg" width="120" alt="Faturist logo">
</p>

<h1 align="center">Faturist</h1>

<p align="center">Türkiye e-Fatura / e-Arşiv şablonları için canlı önizlemeli XSLT tasarım editörü.</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows-0078D4?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white" alt="Tauri 2">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Monaco Editor-4.7.0-1E1E1E?logo=visualstudiocode&logoColor=white" alt="Monaco Editor">
  <a href="https://mikon.albis.dev"><img src="https://img.shields.io/badge/icons-mikon-FF4A26" alt="mikon icons"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/24x18/gb.png" width="24" height="18" alt="English"> English</a> &nbsp;·&nbsp; <a href="README.tr.md"><img src="https://flagcdn.com/24x18/tr.png" width="24" height="18" alt="Türkçe"> <b>Türkçe</b></a> &nbsp;·&nbsp; <a href="README.es.md"><img src="https://flagcdn.com/24x18/es.png" width="24" height="18" alt="Español"> Español</a> &nbsp;·&nbsp; <a href="README.de.md"><img src="https://flagcdn.com/24x18/de.png" width="24" height="18" alt="Deutsch"> Deutsch</a>
</p>

---

## Özellikler

- **Canlı önizleme**: XSLT'yi ya da XML'i yazdıkça fatura yeniden çizilir
- **Monaco editör**: VS Code'un editörü, XML renklendirmesiyle
- **XSLT ve XML birlikte**: <kbd>Ctrl</kbd>+<kbd>S</kbd> iki dosyayı da kaydeder
- **Kaydedilmemiş değişiklik uyarısı**: uygulamayı kapatırken sorar
- **Yenilemede kaybolmaz**: <kbd>F5</kbd> sonrası açık dosyalar ve düzenlemeler yerinde kalır
- **Boyutu ayarlanabilir paneller** ve yerleşik DevTools (<kbd>F12</kbd>)

## Kurulum

**Releases** sayfasından en son `Faturist_x.y.z_x64-setup.exe` dosyasını indirip çalıştırın.

## Geliştirme

Gerekenler: [Bun](https://bun.sh), [Rust](https://rustup.rs) ve WebView2 (Windows 11'de hazır gelir).

```bash
bun install          # bağımlılıkları kur
bun run tauri dev    # geliştirme modunda başlat
bun run tauri build  # kurulum dosyasını oluştur
```

## Kullanılan teknolojiler

[Tauri 2](https://tauri.app) · [React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) · [Monaco Editor](https://microsoft.github.io/monaco-editor/) · [Mikon Icons](https://mikon.albis.dev)
