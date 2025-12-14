import { networkManagerInstance } from '@standage-jp/digitrad-ui/apiSdk'
import { useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
	getElematecTicketById,
	getInternalTicketById,
	getProjectById,
	getSupportTicketById
} from '@/features/chat/api/chatApi'
import type { TResBouekiTaskById } from '@/types/bouekiTypes'
import type { TResTicket } from '@/types/elematec'
import type { TGetSupportTicketResponseContent } from '@/types/internalTypes'

export const useGetProjectById = (id: string, options?: { enabled: boolean }) =>
	useQuery({
		queryKey: ['project', id],
		queryFn: () => getProjectById(id),
		...options
	})

export const useGetSupportTicketById = (
	ticketId: string,
	options?: { enabled: boolean }
) =>
	useQuery({
		queryKey: ['supportTicket', ticketId],
		queryFn: () => getSupportTicketById(ticketId),
		enabled: !!ticketId,
		staleTime: Infinity,
		gcTime: Infinity,
		...options
	})

export const useGetInternalTicketById = (
	ticketId: string,
	options?: { enabled: boolean }
) =>
	useQuery<TGetSupportTicketResponseContent, AxiosError>({
		queryKey: ['internalTicket', ticketId],
		queryFn: () => getInternalTicketById(ticketId),
		enabled: !!ticketId,
		...options
	})

export const useGetElematecTicketById = (
	ticketId: string,
	options?: { enabled: boolean }
) =>
	useQuery<TResTicket, AxiosError>({
		queryKey: ['elematecTicket', ticketId],
		queryFn: () => getElematecTicketById(ticketId),
		enabled: !!ticketId,
		// TODO: Use the user role to determine if the query should be enabled
		// enabled: userRole !== EUserRole.Partner && enabled
		...options
	})

export const useGetBouekiTaskById = (
	projectId: string,
	taskId: string,
	options?: { enabled: boolean }
) => {
	return useQuery<TResBouekiTaskById>({
		queryKey: ['task', projectId, taskId],
		queryFn: async () => {
			const boueki = networkManagerInstance
				.getInstance()
				.getSDKClientInstance('boueki')
			const { data } = await boueki.GET(
				'/projects/{projectId}/tasks/{taskId}',
				{
					params: {
						path: {
							projectId: Number(projectId),
							taskId: Number(taskId)
						}
					}
				}
			)
			return data as TResBouekiTaskById
		},
		enabled: !!taskId && !!projectId,
		...options
	})
}
