import { useCurrentUser as useGetMe } from '@standage-jp/digitrad-ui/hooks'
import {
	useMutation,
	type UseMutationOptions,
	useQueryClient,
	type UseQueryOptions
} from '@tanstack/react-query'
import { socketInstance, tokenInstance } from '@/config/network'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import type { TGetMeResponseContent } from '@/types/auth'

export const useCurrentUser = (
	options?: Omit<
		UseQueryOptions<TGetMeResponseContent | undefined>,
		'queryKey' | 'queryFn'
	>
) => {
	const { enabled = true, ...restOptions } = options || {}
	const currentUuidEnv = useAuthStore(state => state.userUuidEnv)
	return useGetMe({
		enabled: enabled && !!currentUuidEnv,
		...restOptions
	})
}

export const useLogout = (options?: Omit<UseMutationOptions, 'mutationFn'>) => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: () => tokenInstance.logout(),
		onSuccess: () => {
			if (socketInstance) {
				socketInstance.close()
			}
			queryClient
				.getQueryCache()
				.findAll({ queryKey: ['me'] })
				.forEach(query => query.reset())
		},
		...options
	})
}
