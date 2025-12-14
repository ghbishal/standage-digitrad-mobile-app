import type { STATUS_TYPE_ENUM } from '@standage-jp/digitrad-ui/Atoms/StatusTransition/constants'
import { STATUS_DISPLAY } from '@standage-jp/digitrad-ui/Atoms/StatusTransition/constants'
import type { SharedChatEventTypeToPostConfig } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import {
	type ChatConfig,
	ChatHOC
} from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import StatusTransitionChatElement from '@standage-jp/digitrad-ui/Molecules/StatusTransitionChatElement'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { INTERNAL_WEB_PATH } from '@/config/path'
import { useCurrentUser } from '@/features/auth/hooks/useAuth'
import { ChatPanelHeader } from '@/features/chat/components/ChatPanelHeader'
import { useGetInternalTicketById } from '@/features/chat/hooks/useChat'
import type {
	TChatType,
	TEventStatusChangeExtraData
} from '@/features/chat/types'
import {
	getEventCompanyTopicFromEncodedTicketId,
	getEventMainTopicFromTicketId,
	REACT_APP_STANDAGE_COMPANY_UUID
} from '@/features/chat/utils'
import { canPostMessage } from '@/features/notification/utils/ticket'

type Props = {
	encodedTicketId: string
	title?: string
	chatType: Extract<TChatType, 'internal-chat' | 'external-chat'>
	onClose: () => void
}

export const InternalChatPanel = ({
	encodedTicketId,
	chatType,
	title,
	onClose
}: Props) => {
	const { t } = useTranslation()
	const { data: currentUser } = useCurrentUser()
	const { data: ticket } = useGetInternalTicketById(encodedTicketId)

	const { channelId, topic, eventTypeIds } = useMemo(() => {
		if (!ticket) {
			return {}
		}
		return {
			channelId: ticket.eventChannelId,
			eventTypeIds: chatType === 'internal-chat' ? [2] : [9, 6],
			topic:
				chatType === 'internal-chat'
					? getEventCompanyTopicFromEncodedTicketId(
							ticket.encodedTicketId,
							REACT_APP_STANDAGE_COMPANY_UUID
						)
					: getEventMainTopicFromTicketId(ticket.encodedTicketId)
		}
	}, [chatType, ticket])

	const getEventTypes = useMemo((): Pick<
		ChatConfig,
		'eventTypesToLoad' | 'eventTypesToPost'
	> => {
		const optionPostConfig: SharedChatEventTypeToPostConfig = {}
		if (chatType === 'external-chat' && currentUser && ticket) {
			const shouldNotPreventPosting = canPostMessage(ticket, currentUser)

			if (!shouldNotPreventPosting) {
				optionPostConfig.preventPosting = true
			}
		}

		return {
			eventTypesToLoad: new Map(
				eventTypeIds?.map(eventTypeId => [
					eventTypeId,
					usefulData => {
						const { event } = usefulData
						if (event.eventTypeId === 6) {
							const {
								new: next,
								old,
								ts
							} = event.extra as TEventStatusChangeExtraData
							const currentStatus = old?.status
								? STATUS_DISPLAY[old.status as STATUS_TYPE_ENUM]
								: null
							const nextStatus = next.status
								? STATUS_DISPLAY[next.status as STATUS_TYPE_ENUM]
								: null
							return {
								posterRendering: 'exclude',
								showTime: false,
								preserveChatMargins: false,
								showReadIndicators: false,
								component: (
									<StatusTransitionChatElement
										className='tw-m-0 tw-w-full'
										timestamp={dayjs(ts).format('HH:mm')}
										currentStatus={
											currentStatus
												? t(`cui_status_transition.${currentStatus.localize}`)
												: undefined
										}
										currentStatusColor={currentStatus?.color}
										nextStatus={
											nextStatus
												? t(`cui_status_transition.${nextStatus.localize}`)
												: undefined
										}
										nextStatusColor={nextStatus?.color}
									/>
								)
							}
						}
						return undefined
					}
				])
			),
			eventTypesToPost: new Map(
				eventTypeIds?.map(eventTypeId => [eventTypeId, optionPostConfig])
			)
		}
	}, [chatType, currentUser, ticket, eventTypeIds, t])

	if (!currentUser || !channelId || !topic) {
		return null
	}

	const onClickOpenInBrowser = () => {
		window.open(
			`${import.meta.env.REACT_APP_INTERNAL_FRONTEND_URL}/${INTERNAL_WEB_PATH.TICKET}#modal/${encodedTicketId}/${chatType}`
		)
	}
	return (
		<section className='tw-absolute tw-flex tw-h-full tw-w-full tw-flex-1 tw-flex-col'>
			<div className='tw-sticky tw-flex tw-cursor-pointer tw-justify-between tw-bg-white tw-p-4'>
				<ChatPanelHeader
					title={title}
					onClose={onClose}
					onClickOpenInBrowser={onClickOpenInBrowser}
				/>
			</div>

			<ChatHOC
				chatConfigs={[
					{
						channelId,
						topic,
						mention: {
							searchForCompanyUuid: REACT_APP_STANDAGE_COMPANY_UUID
						},
						filters: {},
						...getEventTypes
					}
				]}
			/>
		</section>
	)
}
