import type { ChatConfig } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import { ChatHOC } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import { toast } from '@standage-jp/digitrad-ui/Molecules/Notification'
import { useMemo } from 'react'
import { ChatPanelHeader } from '@/features/chat/components/ChatPanelHeader'
import { useGetElematecTicketById } from '@/features/chat/hooks/useChat'
import {
	APP_FILTER,
	EVENT_TYPE_ID_ELEMATEC,
	getBaseUrlForApp
} from '@/features/notification/utils/appFilter'

type Props = {
	chatType: 'partner_chat' | 'company_chat'
	ticketId: string
	title?: string
	partnerEstimateId?: string
	onClose: () => void
}
export const ElematecChatPanel = ({
	ticketId,
	title,
	chatType,
	partnerEstimateId,
	onClose
}: Props) => {
	const { data: ticket } = useGetElematecTicketById(ticketId)

	const chatConfig: ChatConfig[] = useMemo(() => {
		if (!ticket) {
			return []
		}

		if (chatType === 'company_chat') {
			return [
				{
					channelId: ticket.eventChannelId,
					topic: `elema/tickets/${ticketId}/main_chat`,
					eventTypesToLoad: new Map(
						EVENT_TYPE_ID_ELEMATEC.MAIN_CHAT.map(eventId => [
							eventId,
							undefined
						])
					),
					eventTypesToPost: new Map(
						EVENT_TYPE_ID_ELEMATEC.MAIN_CHAT.map(eventId => [
							eventId,
							undefined
						])
					),
					theme: {
						className: 'tw-bg-message-base/10'
					},
					filters: {}
				}
			]
		}

		if (chatType === 'partner_chat' && partnerEstimateId) {
			return [
				{
					channelId: ticket.eventChannelId,
					topic: `elema/tickets/${ticketId}/partner_estimates/${partnerEstimateId}/partner_chat`,
					eventTypesToLoad: new Map(
						EVENT_TYPE_ID_ELEMATEC.PARTNER_CHAT.map(eventId => [
							eventId,
							undefined
						])
					),
					eventTypesToPost: new Map(
						EVENT_TYPE_ID_ELEMATEC.PARTNER_CHAT.map(eventId => [
							eventId,
							undefined
						])
					),
					theme: {
						className: 'tw-bg-primary-base/10'
					},
					filters: {}
				}
			]
		}

		return []
	}, [chatType, partnerEstimateId, ticket, ticketId])

	const onClickOpenInBrowser = () => {
		const baseUrl = getBaseUrlForApp(APP_FILTER.ELEMATEC)
		if (!baseUrl) {
			toast.error({
				title: 'Failed to open',
				content: 'Could not find base URL for Elematec app.'
			})
			return
		}

		let fullUrl = ''

		if (chatType === 'company_chat') {
			fullUrl = `${baseUrl}/tickets/${ticketId}?private_chat=company_chat`
		} else if (chatType === 'partner_chat' && partnerEstimateId) {
			fullUrl = `${baseUrl}/tickets/${ticketId}/partner-estimates/${partnerEstimateId}?private_chat=partner_chat`
		} else {
			toast.error({
				title: 'Unsupported Chat',
				content: 'Cannot determine URL for this chat type.'
			})
			return
		}

		window.open(fullUrl, '_blank')
	}

	if (!ticket) {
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

			<ChatHOC chatConfigs={chatConfig} />
		</section>
	)
}
