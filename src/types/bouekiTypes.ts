import type {
	ClientPathsMap,
	TApiResponseContent
} from '@standage-jp/digitrad-ui/apiSdk'

export type TResBouekiTaskById = TApiResponseContent<
	ClientPathsMap['boueki'],
	'/projects/{projectId}/tasks/{taskId}',
	'get'
>
