import type { TApiResponseContent } from '@standage-jp/digitrad-ui/apiSdk'
import type { ExternalClientPathsMap } from '@/config/network'

export type TGetSupportTicketResponseContent = TApiResponseContent<
	ExternalClientPathsMap['internal'],
	'/v1/tickets/{encodedTicketId}',
	'get'
>

export type TSupportTicketAssignee = NonNullable<
	TGetSupportTicketResponseContent['ticketMembers']['assignee']
>
