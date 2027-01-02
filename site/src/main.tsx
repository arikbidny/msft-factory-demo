import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSurfaceProvider } from '@/components/liquid-glass/glass-surface'
import { startMotion } from './motion'
import './styles.css'

const links = [
  { href: '#need', label: 'The case' },
  { href: '#sequence', label: 'The sequence' },
  { href: '#place', label: 'Why here' },
]

/** Replaces the plain HTML inside an element of index.html with its glass version. */
function mount(id: string, node: ReactNode) {
  createRoot(document.getElementById(id)!).render(
    <StrictMode>
      <GlassSurfaceProvider surface="hybrid">{node}</GlassSurfaceProvider>
    </StrictMode>,
  )
}

mount(
  'page-nav',
  links.map(({ href, label }) => (
    <GlassButton key={href} asChild className="max-sm:!px-3">
      <a href={href}>{label}</a>
    </GlassButton>
  )),
)

/** The card lies on plain plum, where the kit's own grey tint looks muddy. */
const plumGlass = { dark: { tintColor: '#5f3468' } }

mount(
  'definition',
  <GlassCard className="definition-card" optics={plumGlass}>
    <p className="term">Software factory</p>
    <p>
      A system the organization owns. A request goes in. The allowed tools run. The repository's checks run. A
      person reviews the result and decides whether to merge.
    </p>
  </GlassCard>,
)

startMotion()
