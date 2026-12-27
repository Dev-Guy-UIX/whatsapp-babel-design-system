import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: import.meta.dirname,
    /* The previews run the same React Native files a phone would. Only these imports are swapped. */
    resolveAlias: { 'react-native': 'react-native-web', 'react-native-svg': './src/svg-web.tsx', './chat-doodle.png': './src/chat-doodle-web.cjs', './people': './src/people-web.mjs', '@/native/people': './src/people-web.mjs', '@/native/pictures': './src/pictures-web.mjs', './pictures': './src/pictures-web.mjs' }
  },
  async headers() {
    return [
      { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
      { source: '/:path*.(md|tsx|ts)', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] },
      { source: '/tokens.json', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] }
    ]
  }
}
export default config
