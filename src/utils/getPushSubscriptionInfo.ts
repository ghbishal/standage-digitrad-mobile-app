import { toast } from '@standage-jp/digitrad-ui/Molecules/Notification'
import { getDeviceInfo } from '@/utils/getDeviceInfo'
import { urlB64ToUint8Array } from '@/utils/urlB64ToUint8Array'

export const isNotificationSupported =
	typeof window !== 'undefined' &&
	'Notification' in window &&
	'serviceWorker' in navigator &&
	'PushManager' in window

export const getPushSubscriptionInfo = async () => {
	let permission = Notification.permission

	// Only request if it's not yet decided
	if (permission === 'default') {
		permission = await Notification.requestPermission()
	}

	if (permission !== 'granted') {
		toast.warning({
			title: 'Permission Denied',
			content:
				'You must enable notifications manually from your settings to receive push messages.'
		})
		return null
	}

	if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
		toast.error({
			title: 'Push Notifications Not Supported',
			content: 'Your browser does not support push notifications.'
		})
		return null
	}

	let registration: ServiceWorkerRegistration

	try {
		// // Ensure correct registration with scope
		// registration =
		// 	(await navigator.serviceWorker.getRegistration()) ??
		// 	(await navigator.serviceWorker.register('/sw.js', { scope: '/mobile/' }))

		// // Wait until SW is active
		registration = await navigator.serviceWorker.ready
	} catch (err) {
		console.error('[SW Registration Error]', err)
		toast.error({
			title: 'Service Worker Error',
			content: 'Failed to register service worker.'
		})
		return null
	}

	let subscription: PushSubscription | null = null

	subscription = await registration.pushManager.getSubscription()

	if (!subscription || subscription === null) {
		try {
			subscription = await registration.pushManager.subscribe({
				userVisibleOnly: true,
				applicationServerKey: urlB64ToUint8Array(
					import.meta.env.REACT_APP_VAPID_PUBLIC_KEY
				)
			})
		} catch (err) {
			console.error('[Subscription Error]', err)
			toast.error({
				title: 'Subscription Failed',
				content:
					err === 'NotAllowedError'
						? 'You must allow notifications to receive updates.'
						: 'Failed to subscribe for push notifications.'
			})
			return null
		}
	}

	const { endpoint, keys } = subscription.toJSON()
	const deviceInfo = getDeviceInfo()

	return {
		endpoint,
		keys,
		deviceInfo,
		subscription
	}
}
