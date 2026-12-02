import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Colors taken from anthropic.com's own CSS custom properties.
// Light follows the site's ivory pages; dark follows its slate sections.
// No backdrop is set, so the window keeps following the app's light/dark mode.
const { theme, problems } = makeColors({
  label: 'Ivory & Clay',
  roles: {
    accent: '#d97757', // --color-clay
    danger: '#bf4d43', // --color-error
    success: '#788c5d', // --color-olive
    warning: '#c08a2e', // the site has no amber, so a warm one tuned to clay
    pro: '#c46686', // --color-fig
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0eee6', // ivory-medium (gray-150)
        'surface-1': '#f5f4ed', // gray-100
        'surface-2': '#faf9f5', // ivory-light (gray-050), the site's page color
        'text-primary': '#141413', // gray-950
        'text-secondary': '#3d3d3a', // gray-700
        'text-muted': '#5e5d59', // gray-600
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#141413', // slate-dark (gray-950)
        'surface-1': '#1a1918', // gray-900
        'surface-2': '#1f1e1d', // gray-850
        'surface-3': '#262624', // gray-800
        'text-primary': '#faf9f5', // ivory-light (gray-050)
        'text-secondary': '#c2c0b6', // gray-350
        'text-muted': '#9c9a92', // gray-450
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
