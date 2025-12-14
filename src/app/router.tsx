import type { TGetMe } from '@standage-jp/digitrad-ui/apiSdk'
import { networkManagerInstance } from '@standage-jp/digitrad-ui/apiSdk'
import AuthIframe from '@standage-jp/digitrad-ui/Atoms/AuthIframe'
import Spinner from '@standage-jp/digitrad-ui/Atoms/Spinner'
import { DebugLogProvider } from '@standage-jp/digitrad-ui/debug'
import { SystemMaintenanceProvider } from '@standage-jp/digitrad-ui/providers/SystemMaintenanceProvider'
import { useQueryClient } from '@tanstack/react-query'
import React, { useCallback, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import ChatPage from '@/app/routes/chat/ChatPage'
import NotificationPage from '@/app/routes/notification/NotificationPage'
import AppLayout from '@/components/layout/AppLayout/AppLayout'
import { PATH } from '@/config/path'
import { useCurrentUser, useLogout } from '@/features/auth/hooks/useAuth'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { subscribeToNotifications } from '@/features/notification/api/notificationApi'
import { useAppBadgeCountListener } from '@/lib/hooks/useAppBadgeCountListener'
import { useSWUpdate } from '@/lib/hooks/useSWUpdate'

const PATH_PREFIX = process.env.PATH_PREFIX ?? ''
const { REACT_APP_EVENT_MAINTENANCE_CHANNEL_ID } = import.meta.env

export const router = createBrowserRouter(
	[
		{
			path: PATH.HOME,
			element: <AppLayout />,

			children: [
				{ index: true, element: <NotificationPage /> },

				// Boueki Chat Page
				{
					path: `${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT}/${PATH.PROJECT.DETAIL.CHAT}`,
					element: <ChatPage />
				},
				// Boueki Task Chat Page
				{
					path: `${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT}/${PATH.PROJECT.DETAIL.SCHEDULE_MANAGEMENT.ROOT}/${PATH.PROJECT.DETAIL.SCHEDULE_MANAGEMENT.TASK_DETAIL}`,
					element: <ChatPage />
				},
				// Boueki Buyer Chat Page
				{
					path: `${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT}/${PATH.PROJECT.DETAIL.CUSTOMER_LIST.ROOT}/${PATH.PROJECT.DETAIL.CUSTOMER_LIST.DETAIL_BUYER.CHAT}`,
					element: <ChatPage />
				},
				// Support: ticket-based chat
				{
					path: `${PATH.SUPPORT.ROOT}/${PATH.SUPPORT.TICKET.ROOT}/${PATH.SUPPORT.TICKET.CHAT}`,
					element: <ChatPage />
				},
				// Internal chat
				{
					path: `${PATH.INTERNAL.ROOT}/${PATH.INTERNAL.TICKET.ROOT}/${PATH.INTERNAL.TICKET.CHAT}`,
					element: <ChatPage />
				},
				// Elematec company_chat
				{
					path: `/${PATH.ELEMATEC.ROOT}/${PATH.ELEMATEC.TICKET.ROOT}`,
					element: <ChatPage />
				},
				// Elematec chat partner_chat
				{
					path: `/${PATH.ELEMATEC.ROOT}/${PATH.ELEMATEC.TICKET.ROOT}/${PATH.ELEMATEC.TICKET.DETAIL.PARTNER_ESTIMATES.ROOT}/${PATH.ELEMATEC.TICKET.DETAIL.PARTNER_ESTIMATES.DETAIL}`,
					element: <ChatPage />
				}
			]
		}
	],
	{
		basename: `/${PATH_PREFIX}`
	}
)

export const AppRouter = () => {
	const setUserUuidEnv = useAuthStore(state => state.setUserUuidEnv)
	const currentUuidEnv = useAuthStore(state => state.userUuidEnv)
	const queryClient = useQueryClient()

	const [hasCheckedLoginTrigger, setHasCheckedLoginTrigger] = useState(false)
	const [isRouterReady, setIsRouterReady] = useState(false)

	const isLoggedIn = !!currentUuidEnv
	const { data: currentUser, isLoading } = useCurrentUser()
	const { mutateAsync: logout } = useLogout()

	useAppBadgeCountListener()

	// Trigger logout if currentUser exists but env uuid is missing
	React.useEffect(() => {
		if (currentUser && !currentUuidEnv) {
			logout()
		}
	}, [currentUuidEnv, logout, currentUser, queryClient])

	//  Subscribe to notifications after login
	React.useEffect(() => {
		if (currentUser) {
			subscribeToNotifications()
		}
	}, [currentUser])

	//  Called from iframe after login completes
	const handleSetCurrentUserUuidEnv = useCallback(
		(userUuidEnv?: string) => {
			setUserUuidEnv(userUuidEnv)
			setHasCheckedLoginTrigger(true)
		},
		[setUserUuidEnv, setHasCheckedLoginTrigger]
	)

	//  Enable Router when login status is resolved
	React.useEffect(() => {
		// If not login, accept to load login page
		if (hasCheckedLoginTrigger && !isLoggedIn) {
			setIsRouterReady(true)
			return
		}

		// If loged in, wait getMe finish
		if (isLoggedIn && !isLoading) {
			setIsRouterReady(true)
		}
	}, [isLoggedIn, isLoading, hasCheckedLoginTrigger])

	const { safeReload } = useSWUpdate()

	// TODO: Setting default language

	return (
		<DebugLogProvider
			_socket={networkManagerInstance.getInstance().getSocketInstance()}
			_axios={networkManagerInstance.getInstance().axiosInstance}
			currentUser={currentUser as TGetMe}
		>
			<AuthIframe
				tokenInstance={networkManagerInstance.getInstance().tokenInstance}
				setUserUuidEnv={handleSetCurrentUserUuidEnv}
			/>

			<SystemMaintenanceProvider
				channelId={Number(REACT_APP_EVENT_MAINTENANCE_CHANNEL_ID)}
				alertClassName='tw-relative'
				onReload={safeReload}
			>
				{isRouterReady ? (
					<RouterProvider router={router} />
				) : (
					<div className='tw-flex tw-h-screen tw-w-screen tw-items-center tw-justify-center'>
						<Spinner type='loader' size='lg' />
					</div>
				)}
			</SystemMaintenanceProvider>
		</DebugLogProvider>
	)
}
