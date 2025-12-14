import {
	useLocation,
	useNavigate,
	useParams,
	useSearchParams
} from 'react-router'
import { BouekiChatPanel } from '@/features/chat/components/BouekiChatPanel'
import { ElematecChatPanel } from '@/features/chat/components/ElematecChatPanel'
import { InternalChatPanel } from '@/features/chat/components/InternalChatPanel'
import { SupportChatPanel } from '@/features/chat/components/SupportChatPanel'
import type { TChatType } from '@/features/chat/types'
import type { TTaskType } from '@/features/notification/constant'

const ChatPage = () => {
	const {
		projectId,
		ticketId,
		chatType,
		typeTask,
		taskId,
		partnerEstimateId,
		buyerId
	} = useParams<{
		projectId: string
		ticketId?: string
		partnerEstimateId?: string
		chatType: TChatType
		typeTask: TTaskType
		taskId: string
		buyerId: string
	}>()
	const navigate = useNavigate()
	const location = useLocation()
	const [searchParams] = useSearchParams()

	const notificationContext = location.state
	const title = notificationContext?.title ?? ''

	// TODO: Refactor this logic using a hook useDerivedChatType
	// Fallback to typeTask for task-based routes
	let derivedChatType = chatType ?? typeTask
	if (!derivedChatType) {
		if (buyerId) {
			derivedChatType = 'buyers'
		}
	}

	const chatTypeFromQuery = searchParams.get('private_chat')

	const ElematecChatType =
		chatTypeFromQuery === 'partner_chat' ? 'partner_chat' : 'company_chat'

	// Determine which chat to render
	const isSupportChat = !!ticketId
	const isBouekiChat = !!projectId && !!derivedChatType

	if (!isSupportChat && !isBouekiChat) {
		console.error('Invalid chat route: missing projectId or ticketId')
		return null
	}

	const handleClose = () => navigate(-1)

	if (ticketId && location.pathname.startsWith('/elematec/tickets')) {
		return (
			<ElematecChatPanel
				chatType={ElematecChatType}
				ticketId={ticketId}
				title={title}
				partnerEstimateId={partnerEstimateId}
				onClose={handleClose}
			/>
		)
	}

	if (
		ticketId &&
		(derivedChatType === 'internal-chat' || derivedChatType === 'external-chat')
	) {
		return (
			<InternalChatPanel
				encodedTicketId={ticketId}
				chatType={derivedChatType}
				title={title}
				onClose={handleClose}
			/>
		)
	}

	if (isSupportChat) {
		return (
			<SupportChatPanel
				ticketId={ticketId}
				title={title}
				onClose={handleClose}
			/>
		)
	}

	if (isBouekiChat) {
		return (
			<BouekiChatPanel
				projectId={projectId}
				chatType={derivedChatType!}
				title={title}
				taskId={taskId}
				buyerId={buyerId}
				onClose={handleClose}
			/>
		)
	}

	return null
}
export default ChatPage
