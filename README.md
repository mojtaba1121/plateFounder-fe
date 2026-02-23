# plateFounder Admin Dashboard (Angular)

## Prerequisites
- Node.js 24.x
- npm (ships with Node 24)

## Stack
- Angular 21.1.x (generated with Angular CLI 21.1.2)
- Standalone components + Angular Router
- TailwindCSS 3
- ngx-translate (FA/EN)
- ECharts

## Install & Run
```bash
npm install
npm start
```

## Build
```bash
npm run build
```

## Theme, Direction, and Palette
Preferences are managed by the Topbar switcher and stored in `localStorage`:
- Language: FA / EN
- Theme: Light / Dark
- Palette: Blue / Emerald / Purple / Amber

On startup, settings are restored and applied to the `<html>` element.

### HTML Attributes
These attributes drive the UI system:
- `class="dark"` toggles dark mode
- `dir="ltr" | "rtl"` controls text direction
- `data-palette="blue|emerald|purple|amber"` selects color palette

### Wireframe Mode
- Add `?wireframe=1` to the URL to force grayscale tokens.
- The Topbar also includes a Wireframe toggle.

## Key Routes
- `/auth/login`
- `/auth/otp`
- `/auth/forgot`
- `/auth/change-password`
- `/app/dashboard`
- `/app/users`
- `/app/users/new`
- `/app/users/:id`
- `/app/roles`
- `/app/reports`
- `/app/audit-logs`
- `/app/security`
- `/app/settings`
- `/app/settings/api-keys`
- `/app/settings/security`
- `/app/settings/ui-kit` (component demo)
- `/app/components` (alias to UI kit)

## Notes
- Design tokens live in `src/styles/tokens.css` and are imported by `src/styles.css`.
- Palettes are applied via CSS variables (no Tailwind class explosion).
