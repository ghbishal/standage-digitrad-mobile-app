import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APP_FILTER } from '@/features/notification/utils/appFilter'

type BadgeSelectState = {
	selectedApp: APP_FILTER
	setSelectedApp: (app: APP_FILTER) => void
	options: { label: string; value: APP_FILTER }[]
	setOptions: (options: { label: string; value: APP_FILTER }[]) => void
}

export const useBadgeSelectStore = create(
	persist<BadgeSelectState>(
		set => ({
			selectedApp: APP_FILTER.ALL,
			setSelectedApp: app => set({ selectedApp: app }),
			options: [],
			setOptions: options => set({ options })
		}),
		{
			name: 'badge-select-store'
		}
	)
)
