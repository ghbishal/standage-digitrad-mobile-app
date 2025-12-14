import { useEffect } from 'react'
import { useNotificationGuideStore } from '@/features/notification/store/useNotificationGuideStore'
import type { TGetMeResponseContent } from '@/types/auth'
import { isNotificationSupported } from '@/utils/getPushSubscriptionInfo'

export const useShowNotificationGuide = (user?: TGetMeResponseContent) => {
	const { showGuide, setShowGuide, isDismissed } = useNotificationGuideStore()

	useEffect(() => {
		if (
			user &&
			isNotificationSupported &&
			Notification.permission === 'default' &&
			!showGuide &&
			!isDismissed
		) {
			setShowGuide(true)
		}
	}, [user, showGuide, setShowGuide, isDismissed])
}
