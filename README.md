# CyberVault

A sleek, cyberpunk-themed **Password Generator & Local Vault** built with React and Tailwind CSS. Generate cryptographically strong passwords, evaluate their strength, and store them securely in your browser's local storage.

## Features

- **Password Generator** — Slider-based length control (8–64 chars), toggle character sets (uppercase, lowercase, numbers, symbols), and one-click generation with `crypto.getRandomValues()`.
- **Strength Meter** — Real-time analysis with dynamic color bar (Red → Yellow → Green) based on length, character variety, and entropy.
- **Manual Password Input** — Type your own password to get scored and saved.
- **Local Vault** — Save passwords with a website label and username to `localStorage`.
- **Password Masking** — All stored passwords are hidden by default. Click the eye icon to reveal.
- **Duplicate Warning** — Red badge alerts you if you're about to reuse an existing password.
- **Copy to Clipboard** — One-click copy for any password.
- **Vault Editing** — Edit website labels and usernames inline without re-saving.

## Tech Stack

- [React](https://react.dev) (Vite)
- [Tailwind CSS v4](https://tailwindcss.com)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Security Notes

- All passwords are stored in the browser's `localStorage`. They are **not encrypted**.
- This is a client-side tool. Never use it on untrusted or shared devices.
- No data is ever transmitted to a server.
