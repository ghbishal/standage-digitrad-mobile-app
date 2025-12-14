import {
	axiosProject,
	ElematecApi,
	InternalApi,
	SupportApi
} from '@/config/client'

import type { TResTicket } from '@/types/elematec'
import type { TGetSupportTicketResponseContent } from '@/types/internalTypes'
import type { TResProjectByID } from '@/types/project'
import type { TResSupportTicket } from '@/types/support'
import type { TGetUserListQuery } from '@/types/user'

export const getProjectById = async (id: string): Promise<TResProjectByID> => {
	const { data } = await axiosProject.get(`/${id}`)
	return data
}

export const getSupportTicketById = async (
	id: string
): Promise<TResSupportTicket> => {
	const { data } = await SupportApi.get(`/tickets/${id}`)
	return data
}

export const getInternalTicketById = async (
	ticketId: string
): Promise<TGetSupportTicketResponseContent> => {
	const { data } = await InternalApi.get(`/tickets/${ticketId}`)
	return data
}

export const getElematecTicketById = async (
	ticketId: string
): Promise<TResTicket> => {
	const { data } = await ElematecApi.get(`/tickets/${ticketId}`)
	return data
}

export const getUsers = async (params: TGetUserListQuery) => {
	const { data } = await InternalApi.get('/users', {
		params
	})

	return data
}
