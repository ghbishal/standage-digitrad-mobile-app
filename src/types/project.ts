import type { TCompany } from '@/types/auth'
import type { TAssignee } from '@/types/common'

export type TResProjectByID = TResProject & {
	eventChannelId: string
	leadConciergeCompany: TAssignee | null
	sellerRepresentative: TAssignee | null
	salesRepresentative: TAssignee | null
	conciergeMembers: TAssignee[]
	leadConciergeMembers: TAssignee[]
	sellerMembers: TAssignee[]
	targetMarketAreaIds: number[]
	createdAt: Date
	leadByStandage: boolean
}

type TServiceProvisionDates = {
	id: number | null
	serviceStartDate: string | null
	serviceEndDate: string | null
}

type TResProject = {
	projectId: number
	isFavourite: boolean
	isParticipating: boolean
	projectTags: Array<{ tagId: number; content: string }>
	title: string
	serviceStartDate: Date | null
	serviceEndDate: Date | null
	categoryId: number | null
	sellerCompany: TCompany | null
	leadConcierge: TAssignee | null
	serviceProvisionDates: TServiceProvisionDates[]
	targetMarketAreaIds: number[]
	updatedAt: string
	counterpartyLastMainChatPostedAt: string
}
