import AuthButton from '@standage-jp/digitrad-ui/Atoms/AuthButton'
import { BadgeSelect } from '@standage-jp/digitrad-ui/Form/Molecules/BadgeSelect'
import { MainLayout } from '@standage-jp/digitrad-ui/Layout/MainLayout'
import { useCallback } from 'react'
import { Home, Settings } from 'react-feather'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import { axiosAuth } from '@/config/client'
import { useCurrentUser } from '@/features/auth/hooks/useAuth'
import { NotificationToggle } from '@/features/notification/components/NotificationToggle'
import type { APP_FILTER } from '@/features/notification/utils/appFilter'
import { useBadgeSelectStore } from '@/store/useBadgeSelectStore'

const AppLayout = () => {
	const { data: user, isLoading } = useCurrentUser()
	const { t } = useTranslation()

	const { selectedApp, setSelectedApp, options } = useBadgeSelectStore()

	const handleLogout = useCallback(async () => {
		const registration = await navigator.serviceWorker.ready
		const subscription = await registration.pushManager.getSubscription()

		if (subscription?.endpoint) {
			await axiosAuth.post('/auth/logout', {
				endpoint: subscription.endpoint
			})
		}
	}, [])

	const handleOpenUserSettings = useCallback(() => {
		const url = `${import.meta.env.REACT_APP_ADMIN_FRONTEND_URL}/user-settings`
		window.open(url, '_blank')
	}, [])

	const handleOpenCompanySettings = useCallback(() => {
		const url = `${import.meta.env.REACT_APP_ADMIN_FRONTEND_URL}/company-settings`
		window.open(url, '_blank')
	}, [])

	return (
		<MainLayout
			logo={
				user ? (
					<BadgeSelect
						options={options}
						value={selectedApp}
						onValueChange={val => setSelectedApp(val as APP_FILTER)}
					/>
				) : (
					<></>
				)
			}
			loginButton={
				<AuthButton
					hidden={isLoading || !!user}
					authPath={import.meta.env.REACT_APP_ADMIN_FRONTEND_URL}
				/>
			}
			isLoggedIn={!isLoading && !!user}
			userData={user}
			userDropDownOptions={[
				{
					header: 'common.menu_user',
					value: 'common.user_settings',
					label: t('common.user_settings'),
					name: 'common.user_settings',
					iconElement: (
						<Settings className='tw-self-center' width={14} height={14} />
					)
				},
				{
					value: 'common.company_settings',
					label: t('common.company_settings'),
					name: 'common.company_settings',
					iconElement: (
						<Home className='tw-self-center' width={14} height={14} />
					)
				}
			]}
			onUserDropDownEmit={option => {
				if (option.value === 'common.menu_logout') {
					handleLogout()
				}
				if (option.value === 'common.user_settings') {
					handleOpenUserSettings()
				}
				if (option.value === 'common.company_settings') {
					handleOpenCompanySettings()
				}
			}}
			notification={<NotificationToggle />}
		>
			<main className='tw-flex tw-flex-col'>
				<Outlet />
			</main>
		</MainLayout>
	)
}

export default AppLayout
