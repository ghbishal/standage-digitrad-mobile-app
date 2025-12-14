import { toast } from '@standage-jp/digitrad-ui/Molecules/Notification'
import { BellOff, BellRing } from 'lucide-react'
import { useEffect } from 'react'
import { subscribeToNotifications } from '@/features/notification/api/notificationApi'
import { useNotificationGuideStore } from '@/features/notification/store/useNotificationGuideStore'
import { isNotificationSupported } from '@/utils/getPushSubscriptionInfo'

type Props = {
	iconColorClassName?: string
}

export const NotificationToggle = ({ iconColorClassName }: Props) => {
	const { permission, setPermission, setShowGuide } =
		useNotificationGuideStore()

	useEffect(() => {
		if (!isNotificationSupported) {
			setPermission('unsupported')
			toast.error({
				title: 'Push Notifications Not Supported',
				content: 'Your browser does not support push notifications.'
			})
			return
		}
		setPermission(Notification.permission)
	}, [setPermission])

	const subscribeUser = async () => {
		await subscribeToNotifications()
		toast.success({
			title: 'Notifications Enabled',
			content: 'You will now receive notifications.'
		})
		setPermission('granted')
	}

	const handleToggle = async () => {
		if (!isNotificationSupported) {
			toast.error({
				title: 'Push Notifications Not Supported',
				content: 'Your browser does not support push notifications.'
			})
			return
		}

		if (Notification.permission === 'denied') {
			toast.warning({
				title: 'Notifications Blocked',
				content: 'Please enable notifications manually in your settings.'
			})
			return
		}

		const result = await Notification.requestPermission()
		setPermission(result)
		setShowGuide(false)

		if (result === 'granted') {
			await subscribeUser()
		}
	}

	const handleUnsubscribe = async () => {
		try {
			const registration = await navigator.serviceWorker.ready
			const subscription = await registration.pushManager.getSubscription()
			await subscription?.unsubscribe()
			setPermission('default')
			toast.success({
				title: 'Notifications Disabled',
				content: 'You will no longer receive notifications.'
			})
		} catch (error) {
			toast.error({
				title: 'Unsubscribe failed',
				content: 'Something went wrong.'
			})
			console.error('[NotificationToggle] Unsubscribe error:', error)
		}
	}

	if (permission === 'unsupported') {
		return null
	}

	return (
		<div className='hover:scale-110 cursor-pointer transition-all'>
			{permission === 'granted' ? (
				<BellRing
					className={`tw-text-theme-secondary-base ${iconColorClassName}`}
					onClick={handleUnsubscribe}
				/>
			) : (
				<BellOff
					className={`tw-text-theme-secondary-base ${iconColorClassName}`}
					onClick={handleToggle}
				/>
			)}
		</div>
	)
}
