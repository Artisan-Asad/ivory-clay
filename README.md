# Ivory & Clay

A simple color theme for the Claude desktop app. It uses the warm ivory, slate and clay palette from anthropic.com, and it doesn't set a fixed background, so it follows the app's light/dark mode.

- **Light mode:** ivory backgrounds (`#f0eee6`, `#f5f4ed`, `#faf9f5`) with near-black `#141413` text.
- **Dark mode:** slate backgrounds (`#141413`, `#1a1918`, `#1f1e1d`, `#262624`) with ivory `#faf9f5` text.
- **Accents:** clay `#d97757`, olive `#788c5d`, fig `#c46686`, error red `#bf4d43`, and a warm amber `#c08a2e` for warnings. These also color code highlighting.

The theme changes colors only. Fonts, layout and permission prompts stay as the app draws them. It shows in the desktop and mobile apps; the terminal doesn't draw themes.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install ivory-clay --marketplace Artisan-Asad/ivory-clay
```

Answer `y` to add the marketplace, then press Enter to pick the user scope.

From a shell:

```bash
claude plugin install ivory-clay --marketplace Artisan-Asad/ivory-clay
```

In the desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Artisan-Asad/ivory-clay`, then **Add plugin**.

## Changing the colors

Every color is in [`hooks/register.ts`](hooks/register.ts), and a comment beside each one names the anthropic.com CSS variable it came from. `hooks/make-colors.js` turns those few colors into the app's full theme. It's generated, so leave it as it is.

---

This is an unofficial fan theme and isn't affiliated with or endorsed by Anthropic.
