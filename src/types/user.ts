import type {
	TApiRequestParameters,
	TApiResponseContent
} from '@standage-jp/digitrad-ui/apiSdk'
import type { ExternalClientPathsMap } from '@/config/network'

export type TGetUserListResponseContent = TApiResponseContent<
	ExternalClientPathsMap['internal'],
	'/v1/users',
	'get'
>

export type TUserList = TGetUserListResponseContent['rows']

export type TGetUserListRequestParameters = TApiRequestParameters<
	ExternalClientPathsMap['internal'],
	'/v1/users',
	'get'
>

export type TGetUserListQuery = NonNullable<
	NonNullable<TGetUserListRequestParameters>['query']
>
