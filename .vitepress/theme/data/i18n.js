export const UI = {
  root: {
    plugins: 'Plugins', about: 'About', support: 'Support', free: 'Free',
    backToPlugins: '← Back to Plugins', otherPlugins: 'Other plugins', specs: 'Specifications',
    download: 'Download', downloadTrial: 'Download free trial', buy: 'Buy license', viewManual: 'View full manual', viewDetails: 'View details',
    comingSoon: 'Coming soon', newBadge: 'New',
    // 03/12/2026: aviso de actualizacion (plugin.update)
    updatedBadge: 'Updated', whatsNew: "What's new in", releaseNotes: 'Release notes',
    alreadyOwn: 'Already have it? Download it and install it over the old version: your presets and settings carry over.',
    soonNotice: '🕓 Still in development — coming soon for download.',
    tipJar: 'Tip jar', trial: 'trial',
    trademarkDisclaimer: 'All product names, trademarks and registered trademarks mentioned (including Fender®, Princeton Reverb®, Deluxe®, Champ®, Ibanez®, Tube Screamer®, Klon®, Uni-Vibe®, Zonk Machine and Darkglass® Microtubes® B7K) belong to their respective owners and are used solely for historical context and to identify the analog circuits modeled. Main St Audio Labs is an independent developer and is not affiliated with, endorsed by or sponsored by Fender Musical Instruments Corporation, Hoshino Gakki (Ibanez), Klon LLC, Dunlop Manufacturing (Uni-Vibe), John Hornby Skewes & Co. (Zonk Machine) or Darkglass Electronics.'
  }
}

// slugs that differ per locale (filenames were translated for some pages)
export const MANUALS_PATH = { root: '/manuals' }

export function localePrefix(localeIndex) {
  return localeIndex === 'root' ? '' : '/' + localeIndex
}

export function t(localeIndex) {
  return UI[localeIndex] || UI.root
}
