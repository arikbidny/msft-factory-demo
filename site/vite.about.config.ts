import { mergeConfig } from 'vite'

import base from './vite.config'

// The single-file plugin inlines one page per build, so the about page gets its own.
export default mergeConfig(base, { build: { rolldownOptions: { input: 'about.html' } } })
