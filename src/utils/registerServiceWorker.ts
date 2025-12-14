export function initSW() {
	window.addEventListener('load', () => {
		if ('serviceWorker' in navigator) {
			window.addEventListener('load', () => {
				navigator.serviceWorker
					.register('/sw.js', { scope: '/mobile/' })
					.then(reg => console.log('[SW] registered:', reg.scope))
					.catch(err => console.error('[SW] registration failed:', err))
			})
		}
	})
}
