import { refreshToken } from '@/features/auth/api/authApi'
import { getPushSubscriptionInfo } from '@/utils/getPushSubscriptionInfo'

export const subscribeToNotifications = async () => {
	const info = await getPushSubscriptionInfo()
	if (!info) {
		throw new Error('Subscription info not available') // ✅ explicitly throw
	}
	const { endpoint, keys, deviceInfo } = info

	return await refreshToken({
		endpoint,
		keys,
		deviceInfo
	})
}
