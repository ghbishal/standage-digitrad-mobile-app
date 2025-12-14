import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type NotificationPermissionState = NotificationPermission | 'unsupported'

type NotificationGuideState = {
	showGuide: boolean
	setShowGuide: (val: boolean) => void
	isDismissed: boolean
	setIsDismissed: (val: boolean) => void
	permission: NotificationPermissionState
	setPermission: (val: NotificationPermissionState) => void
}

export const useNotificationGuideStore = create(
	persist<NotificationGuideState>(
		set => ({
			showGuide: true,
			setShowGuide: (val: boolean) => set({ showGuide: val }),
			isDismissed: false,
			setIsDismissed: (val: boolean) => set({ isDismissed: val }),
			permission:
				typeof Notification !== 'undefined'
					? Notification.permission
					: 'unsupported',
			setPermission: val => set({ permission: val })
		}),
		{
			name: 'notification-guide-modal-store'
		}
	)
)
