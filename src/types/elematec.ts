export type TResTicket = {
	id: number
	title: string
	requester: ITicketUser | null
	responder: ITicketUser | null
	nominatedResponder: ITicketUser | null
	originCountryId: number
	destinationCountryId: number
	isExport: boolean
	ticketStatusId: number
	eventChannelId: number
	estimateRequest?: IEstimateRequest
	createdAt: Date
	updatedAt: Date
}

interface ITicketUser {
	uuid: string
	photo: string | null
	firstName: string
	lastName: string
	firstNameNative: string | null
	lastNameNative: string | null
	firstNameFurigana: string | null
	lastNameFurigana: string | null
	company: {
		sid: string | null
		uuid: string
		companyName: string
		companyNameNative: string | null
		companyNameFurigana: string | null
		shortName: string
	}
	roleNames: string[]
}

interface IEstimateRequest {
	id: number
	createdAt: Date
}
