import type { CloudflareConfig } from 'cf/config'

export default {
  worker: {
    name: 'rupa-ruang-studio',
    compatibilityDate: '2026-12-26',
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
} satisfies CloudflareConfig
