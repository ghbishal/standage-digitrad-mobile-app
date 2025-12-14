import Spinner from '@standage-jp/digitrad-ui/Atoms/Spinner'
import { NotificationProvider } from '@standage-jp/digitrad-ui/Feature/NotificationHOC'
import Notification from '@standage-jp/digitrad-ui/Molecules/Notification'
import { FileServiceProvider } from '@standage-jp/digitrad-ui/providers/FileServiceProvider'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React from 'react'
import { axiosFile } from '@/config/client'

type RootProviderProps = {
	children: React.ReactNode
}

export const RootProvider = ({ children }: RootProviderProps) => {
	const [queryClient] = React.useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						staleTime: Infinity,
						gcTime: Infinity,
						refetchOnWindowFocus: false,
						refetchOnReconnect: false,
						retry: 0 // Not retry
					}
				}
			})
	)

	return (
		<React.Suspense
			fallback={
				<div className='flex h-screen w-screen items-center justify-center'>
					<Spinner type='loader' size='lg' />
				</div>
			}
		>
			<QueryClientProvider client={queryClient}>
				<NotificationProvider>
					<FileServiceProvider axios={axiosFile}>
						{children}
					</FileServiceProvider>
				</NotificationProvider>
				<Notification />
				<ReactQueryDevtools buttonPosition='top-left' />
			</QueryClientProvider>
		</React.Suspense>
	)
}
