# Smart Like a Crow — Web Icon Kit

Shared "Crow in flight" brand icon set for `smartlikeacrow.com`, `ben.smartlikeacrow.com`, and `localai.smartlikeacrow.com`.

## Brand Color Tokens

| Role | Hex | Usage |
| --- | --- | --- |
| Background / Obsidian Ink | `#0B1020` | Tile/card background, `theme_color`, `background_color`, `<meta name="theme-color">` |
| Crow Silhouette / Warm Ivory | `#F7F5F0` | Primary geometric crow-in-flight mark |
| Eye Glint / Coral Accent | `#FE5F55` | Alert eye glint tying into the `smartlikeacrow.com` coral accent |

## Generated Assets (`public/`)

| File | Dimensions / Frames | Size | Alpha / Notes |
| --- | --- | --- | --- |
| `public/favicon.svg` | Vector (`viewBox="0 0 512 512"`) | 996 bytes | Standalone SVG, rounded-square tile (`rx="112"`), zero external URLs/fonts |
| `public/favicon.ico` | Multi-res: `16×16`, `32×32`, `48×48` | 7,406 bytes | 3-frame ICO packed from PNG renders |
| `public/favicon-16x16.png` | `16×16` | 511 bytes | Transparent corners (`srgba`) |
| `public/favicon-32x32.png` | `32×32` | 1,007 bytes | Transparent corners (`srgba`) |
| `public/apple-touch-icon.png` | `180×180` | 6,505 bytes | Full-bleed opaque (`srgb`, no alpha), ~13–15% padding |
| `public/icon-192.png` | `192×192` | 9,376 bytes | Standard PWA icon, rounded-square tile (`srgba`) |
| `public/icon-512.png` | `512×512` | 26,278 bytes | Standard PWA icon, rounded-square tile (`srgba`) |
| `public/icon-maskable-512.png` | `512×512` | 17,388 bytes | Full-bleed opaque (`srgb`, no alpha), mark scaled inside central ~66% safe zone |

## Recommended Wiring

### HTML `<head>`

```html
<meta name="theme-color" content="#0B1020">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```

### `site.webmanifest`

```json
{
  "theme_color": "#0B1020",
  "background_color": "#0B1020",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```
