export type TChatType =
	| 'main'
	| 'concierge'
	| 'company'
	| 'chat-main'
	| 'buyers'
	| 'internal-chat'
	| 'external-chat'
	| 'elematec-company'
	| 'elematec-partner'

export enum SUPPORT_TICKET_EVENT_ENUM {
	STATUS_ID = 1,
	CHANNEL_TYPE_ID = 2,
	TOPIC_REF_PATH = 'tickets',
	TOPIC_REF_MAIN_PATH = 'main_chat',
	TOPIC_REF_COMPANY_PATH = 'company_chats'
}

export type TEventStatusChangeExtraData = {
	by: {
		name: string
		uuid: string
	}
	new: {
		status: number
	}
	old?: {
		status: number | null
	}
	ts: string
}
