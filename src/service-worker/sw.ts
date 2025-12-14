/// <reference lib="webworker" />
import {
	cleanupOutdatedCaches,
	createHandlerBoundToURL,
	precacheAndRoute
} from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'

declare let self: ServiceWorkerGlobalScope

self.addEventListener('message', event => {
	if (event.data && event.data.type === 'SKIP_WAITING') {
		self.skipWaiting()
	}
})

// self.__WB_MANIFEST is the default injection point
precacheAndRoute(self.__WB_MANIFEST)

// clean old assets
cleanupOutdatedCaches()

/** @type {RegExp[] | undefined} */
let allowlist
// in dev mode, we disable precaching to avoid caching issues
if (import.meta.env.DEV) {
	allowlist = [/^\/$/]
}

// to allow work offline
registerRoute(
	new NavigationRoute(createHandlerBoundToURL('index.html'), { allowlist })
)

// --- PUSH HANDLERS ---
self.addEventListener('push', function (event) {
	const data = event.data?.json() || {}

	const title = data.title || 'Notification'
	const options = {
		body: data.body,
		data: data || {}
		// icon: '/icon.png',
		// badge: '/badge.png',
		// data: {
		// 	url: data.url || '/mobile/notification',
		// 	context: data.context || null
		// }
	}

	event.waitUntil(
		(async () => {
			const allClients = await self.clients.matchAll({
				includeUncontrolled: true,
				type: 'window'
			})

			for (const client of allClients) {
				client.postMessage({
					type: 'SET_BADGE',
					count: data.badgeCount
				})
			}

			await self.registration.showNotification(title, options)
		})()
	)
})

self.addEventListener('notificationclick', function (event) {
	event.notification.close()

	const urlToOpen = new URL('/mobile/', self.location.origin)

	event.waitUntil(
		self.clients
			.matchAll({ type: 'window', includeUncontrolled: true })
			.then(clientList => {
				for (const client of clientList) {
					if (client.url === urlToOpen.href && 'focus' in client) {
						return client.focus()
					}
				}
				return self.clients.openWindow(urlToOpen.href)
			})
	)
})

// TODO: notification click handler

// self.addEventListener('notificationclick', event => {
// 	event.notification.close()

// 	const urlToOpen = event.notification.data?.url || '/'

// 	event.waitUntil(
// 		clients
// 			.matchAll({ type: 'window', includeUncontrolled: true })
// 			.then(clientList => {
// 				for (const client of clientList) {
// 					if (client.url.includes(urlToOpen) && 'focus' in client) {
// 						return client.focus()
// 					}
// 				}
// 				if (clients.openWindow) {
// 					return clients.openWindow(urlToOpen)
// 				}
// 			})
// 	)
// })
