import { useGetNotificationsCount } from '@standage-jp/digitrad-ui/Feature/NotificationHOC'
import { useEffect } from 'react'
import {
	APP_FILTER,
	getNotificationConfigForApp
} from '@/features/notification/utils/appFilter'

export const useAppBadgeCountListener = () => {
	const { eventTypeIds, topicPatterns } = getNotificationConfigForApp(
		APP_FILTER.ALL
	)
	const { data: notificationCount = 0, refetch } = useGetNotificationsCount({
		customParams: {
			hidden: false,
			read: false,
			eventTypeIds,
			topicPatterns
		}
	})

	useEffect(() => {
		if ('setAppBadge' in navigator) {
			if (notificationCount > 0) {
				navigator.setAppBadge(notificationCount).catch(console.error)
			} else {
				navigator.clearAppBadge?.().catch(console.error)
			}
		}
	}, [notificationCount])

	// Recalculate when app regains focus
	useEffect(() => {
		const handleFocus = () => refetch()
		window.addEventListener('focus', handleFocus)
		return () => window.removeEventListener('focus', handleFocus)
	}, [refetch])

	return {
		count: notificationCount,
		refetchBadge: refetch
	}
}
