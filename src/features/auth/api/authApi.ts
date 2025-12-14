import { axiosAuth } from '@/config/client'
import type { TRefreshTokenPayload } from '@/types/auth'

export const refreshToken = async (payload?: TRefreshTokenPayload) => {
	// `payload` is optional for normal refresh, required for push updates
	const { data } = await axiosAuth.post('/auth/refresh', payload)
	return data
}
