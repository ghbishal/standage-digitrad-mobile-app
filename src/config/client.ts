import { createAxiosClient } from '@/config/axiosClient'
import { tokenInstance } from '@/config/network'

export const axiosAuth = createAxiosClient('/admin/v1')
export const axiosEvent = createAxiosClient('/event')
export const axiosFile = createAxiosClient('/file')
export const axiosProject = createAxiosClient('/boueki/projects')
export const SupportApi = createAxiosClient('/support/v1')
export const InternalApi = createAxiosClient('/internal/v1')
export const ElematecApi = createAxiosClient('/elema/v1')

export const getTokenForSocket = async (expiredToken?: string) => {
	return tokenInstance.getAccessToken(expiredToken)
}
