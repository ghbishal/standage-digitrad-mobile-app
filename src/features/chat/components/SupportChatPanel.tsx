import type { STATUS_TYPE_ENUM } from '@standage-jp/digitrad-ui/Atoms/StatusTransition/constants'
import {
	STATUS_DISPLAY,
	STATUS_DISPLAY_BY_EXTERNAL
} from '@standage-jp/digitrad-ui/Atoms/StatusTransition/constants'
import type { ChatConfig } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import { ChatHOC } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import StatusTransitionChatElement from '@standage-jp/digitrad-ui/Molecules/StatusTransitionChatElement'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { INTERNAL_WEB_PATH } from '@/config/path'
import { useCurrentUser } from '@/features/auth/hooks/useAuth'
import { ChatPanelHeader } from '@/features/chat/components/ChatPanelHeader'
import { useGetSupportTicketById } from '@/features/chat/hooks/useChat'
import type { TEventStatusChangeExtraData } from '@/features/chat/types'
import {
	getEventMainTopicFromTicketId,
	REACT_APP_STANDAGE_COMPANY_UUID
} from '@/features/chat/utils'

type Props = {
	ticketId: string
	title?: string
	onClose: () => void
}

export const SupportChatPanel = ({ ticketId, title, onClose }: Props) => {
	const { data: currentUser } = useCurrentUser()
	const { t } = useTranslation()

	const { data: ticket } = useGetSupportTicketById(ticketId ?? '', {
		enabled: !!ticketId
	})

	const isSupport = !!ticketId

	const isInternalUser = useMemo(() => {
		return currentUser?.company?.uuid === REACT_APP_STANDAGE_COMPANY_UUID
	}, [currentUser])

	const { channelId, topic } = useMemo(() => {
		if (!ticket) {
			return {}
		}
		return {
			channelId: ticket.eventChannelId,
			topic: getEventMainTopicFromTicketId(ticket.ticketId)
		}
	}, [ticket])

	const getEventTypes = (
		eventTypeIds: number[]
	): Pick<ChatConfig, 'eventTypesToLoad' | 'eventTypesToPost'> => {
		return {
			eventTypesToLoad: new Map(
				eventTypeIds.map(eventTypeId => [
					eventTypeId,
					usefulData => {
						const { event } = usefulData
						if (event.eventTypeId === 6) {
							const {
								new: next,
								old,
								ts
							} = event.extra as TEventStatusChangeExtraData
							let currentStatus:
								| (typeof STATUS_DISPLAY)[keyof typeof STATUS_DISPLAY]
								| null = null
							let nextStatus:
								| (typeof STATUS_DISPLAY)[keyof typeof STATUS_DISPLAY]
								| null = null
							if (old?.status) {
								const statusId: STATUS_TYPE_ENUM = old.status
								currentStatus = isInternalUser
									? STATUS_DISPLAY[statusId]
									: STATUS_DISPLAY_BY_EXTERNAL[statusId]
							}
							if (next.status) {
								const statusId: STATUS_TYPE_ENUM = next.status
								nextStatus = isInternalUser
									? STATUS_DISPLAY[statusId]
									: STATUS_DISPLAY_BY_EXTERNAL[statusId]
							}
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
				eventTypeIds.map(eventTypeId => [eventTypeId, {}])
			)
		}
	}

	const isSupportReady =
		isSupport && !!(ticket && currentUser && topic && channelId)

	const onClickOpenInBrowser = () => {
		window.open(
			`${import.meta.env.REACT_APP_SUPPORT_FRONTEND_URL}/${INTERNAL_WEB_PATH.TICKET}#modal/${ticketId}`
		)
	}

	if (!isSupportReady) {
		return null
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
							searchForCompanyUuid: currentUser.company?.uuid || undefined
						},
						...getEventTypes([9, 6]),
						theme: {
							className: 'tw-bg-[#F5F5F5]'
						},
						filters: {}
					}
				]}
			/>
		</section>
	)
}
