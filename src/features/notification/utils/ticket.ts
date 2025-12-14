import type { UserMentionItem } from '@standage-jp/digitrad-ui/Form/Atoms/TextEditor'
import { REACT_APP_STANDAGE_COMPANY_UUID } from '@/features/chat/utils'
import { TICKET_USER_MENTION_INTERNAL_FIELDS } from '@/features/notification/constant'
import type { TGetMeResponseContent } from '@/types/auth'
import type {
	TGetSupportTicketResponseContent,
	TSupportTicketAssignee
} from '@/types/internalTypes'
import type { TUserList } from '@/types/user'

export const getUserMentions = (
	ticket: TGetSupportTicketResponseContent | null,
	searchUsers?: TUserList
): UserMentionItem[] => {
	const users: UserMentionItem[] = []

	if (ticket) {
		for (const fieldName of TICKET_USER_MENTION_INTERNAL_FIELDS) {
			const data = ticket[fieldName as keyof typeof ticket]

			let usersJoinned: TSupportTicketAssignee[] = []
			if (data) {
				if (Array.isArray(data)) {
					usersJoinned = data as unknown as TSupportTicketAssignee[]
				} else {
					usersJoinned.push(data as TSupportTicketAssignee)
				}
			}

			if (usersJoinned.length) {
				for (const userJoinned of usersJoinned) {
					if (
						userJoinned &&
						users.filter(item => item.uuid === userJoinned.uuid).length
					) {
						continue
					}

					if (userJoinned.company?.uuid !== REACT_APP_STANDAGE_COMPANY_UUID) {
						continue
					}

					users.push({
						id: userJoinned.uuid,
						type: 'user' as const,
						photo: userJoinned.photo,
						label: `${userJoinned.lastName} ${userJoinned.firstName}`,
						nativeName: `${userJoinned.lastNameNative} ${userJoinned.firstNameNative}`,
						lastReadMsgTs: null
					})
				}
			}
		}
	}
	if (searchUsers?.length) {
		for (const user of searchUsers) {
			if (users.filter(item => item.uuid === user.uuid).length) {
				continue
			}

			users.push({
				id: user.uuid,
				type: 'user',
				photo: user.photo ?? null,
				label: `${user.lastName} ${user.firstName}`,
				nativeName: `${user.lastNameNative} ${user.firstNameNative}`,
				lastReadMsgTs: null
			})
		}
	}
	return users
}

export const canPostMessage = (
	ticket: TGetSupportTicketResponseContent,
	currentUser: TGetMeResponseContent
): boolean => {
	if (!ticket || !currentUser) {
		return false
	}

	const isSameCompany =
		ticket.ticketMembers?.requester?.company?.uuid === currentUser.company?.uuid
	const isAssignee = ticket.ticketMembers?.assignee?.uuid === currentUser.uuid

	return isSameCompany || isAssignee
}
