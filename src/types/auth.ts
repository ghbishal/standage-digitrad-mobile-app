import type { TApiResponseContent } from '@standage-jp/digitrad-ui/apiSdk'
import type { ExternalClientPathsMap } from '@/config/network'

export type TBase = {
	createdAt: string
	updatedAt: string
	uuid: string
}

export type TGetMeResponseContent = TApiResponseContent<
	ExternalClientPathsMap['admin'],
	'/v1/me',
	'get'
>

export type TLang = 'en' | 'ja'

export type TContent = {
	content: string
}

export type TLocalNames = Record<TLang, TContent>

export type TRefreshTokenPayload = {
	endpoint?: string
	keys?: Record<string, string>
	deviceInfo?: string
}

export type TUser = TBase & {
	photo: string | null
	lastLoggedInAt: string | null
	companyJoinedAt: string | null
	country: string | null
	language: string | null
	activatedAt: string | null
	activationExpired: boolean
	pwChangedAt: string | null
	email: string
	firstName: string
	lastName: string
	firstNameNative: string | null
	lastNameNative: string | null
	firstNameFurigana: string | null
	lastNameFurigana: string | null
	tel: string
	telAreaCode: string
	timezone: string | null
	department: string | null
	position: string | null
	roles: TUserRole[]
	company: TCompany | null
	invitedCompanyInvitations: TInvitedCompany[]
}

export type TUserRole = {
	id: number
	uuid: string
	type: string
	displayOrder: number
	companyRole?: TRole
}

export type TRole = TBase & {
	id: number
	companyRoleId: number
	type: string
	displayOrder: number
	service: TService | null
}

export type TService = TBase & {
	serviceName: string
	shortName: string
}

export type TInvitedCompany = TBase & {
	code: string
	company: TCompany
	email: string
	isRegistered: boolean
}

export type TCompany = TBase & {
	address1: string
	address2: string | null
	capitalization: string
	city: string
	companyName: string
	companyNameFurigana: string | null
	companyNameNative: string | null
	corporateNum: string | null
	country: string
	industry: TIndustry | null
	logo: string | null
	postalCode: string | null
	roles: TRole[]
	size: TSize | null
	state: string | null
	tel: string | null
	telAreaCode: string | number
	url: string | null
}

export type TSize = {
	uuid: string
	localNames: TLocalNames
}

export type TIndustry = TSize & {
	displayPriority: number
}
