export enum PROJECT_SIDEBAR_PRIVATE_CHAT {
	CONCIERGE_CHAT = 'concierge_chat',
	COMPANY_CHAT = 'company_chat'
}

export const PRIVATE_CHAT_QUERY: string = 'private_chat'

export const EVENT_TYPE_ID_CODE = Object.freeze({
	MAIN_CHAT: 1,
	CONCIERGE_CHAT: 5,
	COMPANY_CHAT: 2,
	USER_PROJECT_ASSIGNED: 19,
	USER_TASK_ASSIGNED: 20,
	BUYER_CHAT: 3
})
export const EVENT_TOPIC_TYPE = Object.freeze({
	BOUEKI_TASK_CHAT: 'chat_log'
})

export const TASK_TYPE = {
	DETAIL: 'detail',
	CHAT: 'chat',
	DETAIL_MAIN: 'detail-main',
	CHAT_MAIN: 'chat-main'
}

export const TICKET_USER_MENTION_INTERNAL_FIELDS: string[] = [
	'requester',
	'triageAgent',
	'assignee',
	'bizSupport',
	'techSupport'
]

export type TTaskType = (typeof TASK_TYPE)[keyof typeof TASK_TYPE]
