import type { TFunction } from 'i18next'

export enum APP_FILTER {
	ALL = 'all',
	BOUEKI = 'boueki',
	SUPPORT = 'support',
	ELEMATEC = 'elematec'
}

export const getAppFilterLabel = (app: APP_FILTER, t: TFunction): string => {
	const key = `appFilter.${app}`
	const translated = t(key)
	// fallback to enum name if translation is missing
	return translated === key ? app : translated
}

const baseUrlMap: Record<APP_FILTER, string> = {
	[APP_FILTER.BOUEKI]: import.meta.env.REACT_APP_BOUEKI_FRONTEND_URL,
	[APP_FILTER.SUPPORT]: import.meta.env.REACT_APP_SUPPORT_FRONTEND_URL,
	[APP_FILTER.ELEMATEC]: import.meta.env.REACT_APP_ELEMATEC_FRONTEND_URL,
	[APP_FILTER.ALL]: '' // No URL needed for "All"
}

export const getBaseUrlForApp = (app: APP_FILTER): string => {
	return baseUrlMap[app] ?? ''
}

export const getFallbackAppFromTopic = (topic: string): APP_FILTER | null => {
	if (topic.startsWith('bec/')) {
		return APP_FILTER.BOUEKI
	}
	if (topic.startsWith('sup/')) {
		return APP_FILTER.SUPPORT
	}
	if (topic.startsWith('elema/')) {
		return APP_FILTER.ELEMATEC
	}
	return null
}

export const getAppFromNotification = ({
	topic
}: {
	topic: string
}): APP_FILTER | null => {
	if (topic?.startsWith('bec/')) {
		return APP_FILTER.BOUEKI
	}
	if (topic?.startsWith('sup/')) {
		return APP_FILTER.SUPPORT
	}
	if (topic?.startsWith('elema/')) {
		return APP_FILTER.ELEMATEC
	}
	return null
}

export const EVENT_TYPE_ID_ELEMATEC = {
	MAIN_CHAT: [8],
	PARTNER_CHAT: [8, 15],
	ASSIGNMENT: [33, 34],
	ESTIMATE_UPDATE: [15, 16, 35],
	TICKET_STATUS_CHANGE: [17],
	MAIN_ESTIMATE_STATUS_CHANGE: [14],
	PARTNER_ESTIMATE_STATUS_CHANGE: [16]
}

export const getNotificationConfigForApp = (app: APP_FILTER) => {
	const supportEventTypeIds = [2, 6, 9, 32, 37]
	const bouekiEventTypeIds = [1, 2, 3, 5, 19, 20, 32, 37]
	const elematecEventTypeIds = [
		...EVENT_TYPE_ID_ELEMATEC.MAIN_CHAT,
		...EVENT_TYPE_ID_ELEMATEC.ASSIGNMENT,
		...EVENT_TYPE_ID_ELEMATEC.ESTIMATE_UPDATE
	]
	switch (app) {
		case APP_FILTER.BOUEKI:
			return {
				eventTypeIds: bouekiEventTypeIds,
				topicPatterns: [
					'bec/%',
					'system/other_info/all',
					'system/other_info/bec'
				]
			}
		case APP_FILTER.SUPPORT:
			return {
				eventTypeIds: supportEventTypeIds,
				topicPatterns: [
					'sup/%',
					'auth/%/_downloads',
					'system/other_info/all',
					'system/other_info/sup',
					'system/other_info/int'
				]
			}
		case APP_FILTER.ELEMATEC:
			return {
				eventTypeIds: elematecEventTypeIds,
				topicPatterns: [
					'elema/%',
					'system/other_info/all',
					'system/other_info/elema'
				]
			}
		case APP_FILTER.ALL:
		default: {
			const combinedEventTypeIds = [
				...bouekiEventTypeIds,
				...supportEventTypeIds,
				...elematecEventTypeIds
			]
			const uniqueEventTypeIds = Array.from(new Set(combinedEventTypeIds))

			return {
				eventTypeIds: uniqueEventTypeIds,
				topicPatterns: [
					'bec/%',
					'sup/%',
					'elema/%',
					'auth/%/_downloads',
					'system/other_info/all',
					'system/other_info/elema',
					'system/other_info/bec',
					'system/other_info/sup',
					'system/other_info/int'
				]
			}
		}
	}
}
