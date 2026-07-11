import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import rehypePrettyCode from 'rehype-pretty-code'
import path from 'path'

const prettyCodeOptions = {
  defaultLang: 'js',
  keepBackground: false,
  theme: {
    dark: 'github-dark-high-contrast',
    light: 'github-light',
  },
}

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [],
        rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
      }),
    },
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.woff2'],
  optimizeDeps: {
    include: ['motion', 'motion-dom', 'motion/react', 'framer-motion'],
  },
})
