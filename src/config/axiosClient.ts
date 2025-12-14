import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios'
import axios from 'axios'
import { API_URL } from '@/config/const'
import { tokenInstance } from '@/config/network'
import { ERROR_STATUS_CODES } from '@/lib/const/statusCode'

type TErrorResponse = {
	statusCode: number
	message: string
	errors: {
		message: string
		field: string
	}[]
	meta: {
		[key: string]: string
	}
}

export const createAxiosClient = (basePath: string): AxiosInstance => {
	const instance = axios.create({
		baseURL: `${API_URL}${basePath}`,
		timeout: 30000
	})

	instance.interceptors.request.use(async config => {
		const token = await tokenInstance.getAccessToken()
		config.withCredentials = config.url?.includes('/admin')
		if (token) {
			config.headers.Authorization = `Bearer ${token}`
		}
		return config
	})

	instance.interceptors.response.use(
		(res: AxiosResponse) => res,
		async (error: AxiosError<TErrorResponse>) => {
			const status = error.response?.status

			if (
				status &&
				status === ERROR_STATUS_CODES.UNAUTHORIZED &&
				error.config
			) {
				const originalRequest = error.config
				const expiredBearerToken =
					originalRequest.headers.Authorization?.toString()

				if (expiredBearerToken) {
					const [expiredToken] = expiredBearerToken
						.toString()
						.split(' ')
						.slice(-1)
					const newToken = await tokenInstance.getAccessToken(expiredToken)
					if (newToken) {
						originalRequest.headers['authorization'] = `Bearer ${newToken}`
						return await instance(originalRequest)
					}
				}
			}

			return Promise.reject(error)
		}
	)

	return instance
}
