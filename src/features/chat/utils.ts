import type {
	TEventExtraData,
	TExternalContextChannel,
	TNotificationItem
} from '@standage-jp/digitrad-ui/Feature/NotificationHOC'
import { SUPPORT_TICKET_EVENT_ENUM } from '@/features/chat/types'
import {
	APP_FILTER,
	getAppFromNotification
} from '@/features/notification/utils/appFilter'

export const { REACT_APP_STANDAGE_COMPANY_UUID } = import.meta.env

export const getEventMainTopicFromTicketId = (ticketId: string): string => {
	return `sup/${SUPPORT_TICKET_EVENT_ENUM.TOPIC_REF_PATH}/${ticketId}/${SUPPORT_TICKET_EVENT_ENUM.TOPIC_REF_MAIN_PATH}`
}

export const getEventCompanyTopicFromEncodedTicketId = (
	encodedTicketId: string,
	companyUuid: string
): string => {
	return `sup/${SUPPORT_TICKET_EVENT_ENUM.TOPIC_REF_PATH}/${encodedTicketId}/${SUPPORT_TICKET_EVENT_ENUM.TOPIC_REF_COMPANY_PATH}/${companyUuid}`
}

/**
 * Extracts a safe display title for ChatPage from a TNotificationItem
 */
export const getNotificationChatTitle = (
	notification: TNotificationItem,
	selectedApp: APP_FILTER
): string => {
	if (!notification?.event) {
		return ''
	}

	const topic = notification.event.topic ?? ''
	const inferredApp =
		selectedApp === APP_FILTER.ALL
			? (getAppFromNotification({ topic }) ?? APP_FILTER.ALL)
			: selectedApp

	const external = notification.event.channel
		?.externalContext as unknown as TExternalContextChannel
	const topicRef = notification.event.topicRef
		?.externalContext as unknown as TExternalContextChannel
	const extra = notification.event.extra as TEventExtraData

	switch (inferredApp) {
		case APP_FILTER.BOUEKI: {
			if (external?.title?._) {
				return external.title._
			}
			if (topicRef?.title?._) {
				return topicRef.title._
			}
			return ''
		}
		case APP_FILTER.SUPPORT: {
			if (external?.ticketTitle) {
				return external.ticketTitle
			}
			if (external?.title?._) {
				return external.title._
			}
			return ''
		}
		case APP_FILTER.ELEMATEC: {
			if (topicRef?.title?._) {
				return topicRef.title._
			}
			if (extra?.parent?.title && topicRef?.title?._) {
				return `${extra.parent.title} / ${topicRef.title._}`
			}
			if (external?.ticketTitle) {
				return external.ticketTitle
			}
			return ''
		}
		default:
			return ''
	}
}
