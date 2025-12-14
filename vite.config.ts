import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'

const PATH_PREFIX = 'mobile'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd())
	return {
		base: `/${PATH_PREFIX}/`,
		envPrefix: 'REACT_APP_',
		plugins: [
			react(),
			VitePWA({
				strategies: 'injectManifest',
				srcDir: 'src/service-worker',
				filename: 'sw.ts',
				registerType: 'prompt',
				injectRegister: false,
				scope: `/${PATH_PREFIX}/`,

				devOptions: {
					enabled: true,
					navigateFallback: 'index.html',
					suppressWarnings: true,
					type: 'module'
				},

				workbox: {
					cleanupOutdatedCaches: true,

					// skipWaiting: false,
					// clientsClaim: false,
					skipWaiting: true,
					clientsClaim: true
				},

				injectManifest: {
					globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
					maximumFileSizeToCacheInBytes: 3000000 // 3MB
				},

				// Manifest is in public
				manifest: false
			})
		],

		server: {
			port: Number(env.VITE_FRONTEND_PORT)
		},
		resolve: {
			alias: {
				'@': path.resolve(__dirname, 'src')
			}
		},
		define: {
			'process.env': {
				PATH_PREFIX
			}
		},
		build: {
			rollupOptions: {
				output: {
					manualChunks(id) {
						if (id.includes('node_modules')) {
							return id.split('node_modules/')[1].split('/')[0]
						}
					}
				}
			}
		}
	}
})
