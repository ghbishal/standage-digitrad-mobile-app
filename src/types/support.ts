import type { TAssignee } from '@/types/common'

export type TResSupportTicket = {
	ticketId: string
	requester: TAssignee
	title: string | null
	triageAgent: TAssignee | null
	projectId: number | null
	ticketTypeIds: number[] | null
	assignee: TAssignee | null
	bizSupport: TAssignee[] | null
	techSupport: TAssignee[] | null
	statusId: number
	priorityId: number | null
	createdAt: Date
	updatedAt: Date
	eventChannelId: number
}
