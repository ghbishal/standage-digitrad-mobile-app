import { ChatHOC } from '@standage-jp/digitrad-ui/Feature/ChatHOC'
import { toast } from '@standage-jp/digitrad-ui/Molecules/Notification'
import { useMemo } from 'react'
import { PATH } from '@/config/path'
import { useCurrentUser } from '@/features/auth/hooks/useAuth'
import { ChatPanelHeader } from '@/features/chat/components/ChatPanelHeader'
import {
	useGetBouekiTaskById,
	useGetProjectById
} from '@/features/chat/hooks/useChat'
import type { TChatType } from '@/features/chat/types'
import type { TTaskType } from '@/features/notification/constant'
import {
	EVENT_TYPE_ID_CODE,
	PRIVATE_CHAT_QUERY,
	PROJECT_SIDEBAR_PRIVATE_CHAT,
	TASK_TYPE
} from '@/features/notification/constant'
import {
	APP_FILTER,
	getBaseUrlForApp
} from '@/features/notification/utils/appFilter'

type Props = {
	projectId: string
	chatType: TChatType | TTaskType
	title?: string
	taskId?: string
	buyerId?: string
	onClose: () => void
}

export const BouekiChatPanel = ({
	projectId,
	chatType,
	title,
	onClose,
	taskId,
	buyerId
}: Props) => {
	const { data: currentUser } = useCurrentUser()

	const { data: project } = useGetProjectById(projectId, {
		enabled: !!projectId
	})

	const { data: currTask } = useGetBouekiTaskById(projectId, taskId!)

	const chatTopic = useMemo(() => {
		if (!projectId || !currentUser) {
			return null
		}

		switch (chatType) {
			case 'main':
				return `bec/projects/${projectId}/main_chat`
			case 'concierge':
				return `bec/projects/${projectId}/concierges_chat`
			case 'company':
				return `bec/projects/${projectId}/company_chats/${currentUser.company?.uuid}`
			case 'buyers':
				return `bec/projects/${projectId}/_/buyers/${buyerId}`
			case 'chat-main':
				return currTask?.isPrivate
					? `bec/projects/${projectId}/OU-${currentUser?.company?.uuid}_/tasks/${taskId}`
					: `bec/projects/${projectId}/tasks/${taskId}`
			default:
				return null
		}
	}, [projectId, currentUser, chatType, buyerId, currTask?.isPrivate, taskId])

	const chatEventTypeId = useMemo(() => {
		switch (chatType) {
			case 'main':
				return EVENT_TYPE_ID_CODE.MAIN_CHAT
			case 'company':
				return EVENT_TYPE_ID_CODE.COMPANY_CHAT
			case 'concierge':
				return EVENT_TYPE_ID_CODE.CONCIERGE_CHAT
			case 'buyers':
				return EVENT_TYPE_ID_CODE.BUYER_CHAT
			case 'chat-main':
				return currTask?.isPrivate
					? EVENT_TYPE_ID_CODE.COMPANY_CHAT
					: EVENT_TYPE_ID_CODE.MAIN_CHAT
			default:
				return EVENT_TYPE_ID_CODE.MAIN_CHAT
		}
	}, [chatType, currTask?.isPrivate])

	if (!project || !currentUser || !chatTopic) {
		return null
	}

	const onClickOpenInBrowser = () => {
		const baseUrl = getBaseUrlForApp(APP_FILTER.BOUEKI)

		let urlPath = ''

		switch (chatType) {
			case 'main':
				urlPath = `/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${PATH.PROJECT.DETAIL.MESSAGE}`
				break
			case 'concierge':
				urlPath = `/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${PATH.PROJECT.DETAIL.PRODUCT_LIST.ROOT}/${PATH.PROJECT.DETAIL.PRODUCT_LIST.PRODUCTS}?${PRIVATE_CHAT_QUERY}=${PROJECT_SIDEBAR_PRIVATE_CHAT.CONCIERGE_CHAT}`
				break
			case 'company':
				urlPath = `/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${PATH.PROJECT.DETAIL.MESSAGE}?${PRIVATE_CHAT_QUERY}=${PROJECT_SIDEBAR_PRIVATE_CHAT.COMPANY_CHAT}`
				break
			case 'buyers':
				urlPath = `/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${PATH.PROJECT.DETAIL.CUSTOMER_LIST.ROOT}/detail/${buyerId}/chat`
				break
			case 'chat-main':
				if (!taskId) {
					toast.error({
						title: 'Missing task',
						content: 'Task ID is required for this chat.'
					})
					return
				}
				urlPath = `/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${PATH.PROJECT.DETAIL.SCHEDULE_MANAGEMENT.ROOT}/${taskId}/${TASK_TYPE.CHAT_MAIN}`
				break
			default:
				toast.error({
					title: 'Unsupported Chat Type',
					content: `Chat type '${chatType}' is not supported for opening in browser.`
				})
				return
		}

		window.open(`${baseUrl}${urlPath}`, '_blank')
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
						channelId: Number(project.eventChannelId),
						eventTypesToLoad: new Map([[chatEventTypeId, undefined]]),
						eventTypesToPost: new Map([[chatEventTypeId, undefined]]),
						limit: 50,
						topic: chatTopic,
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
