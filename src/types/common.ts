import type { TCompany, TUser } from '@/types/auth'

export type TResLanguages = {
	id: number
	isoCode: string
}

export type TCompanyBasic = Pick<
	TCompany,
	'companyName' | 'companyNameFurigana' | 'companyNameNative' | 'uuid'
>

export type TUserBasic = Pick<
	TUser,
	| 'uuid'
	| 'photo'
	| 'firstName'
	| 'lastName'
	| 'firstNameNative'
	| 'lastNameNative'
	| 'firstNameFurigana'
	| 'lastNameFurigana'
	| 'email'
>

export type TAssignee = TUserBasic & {
	company: TCompanyAssign
}

type TCompanyAssign = TCompanyBasic & {
	shortName: string | null
}
