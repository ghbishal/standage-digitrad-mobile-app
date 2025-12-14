import type { TNotificationItem } from '@standage-jp/digitrad-ui/Feature/NotificationHOC'
import {
	NotificationConsumer,
	useNotificationContext
} from '@standage-jp/digitrad-ui/Feature/NotificationHOC'
import { useCallback, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { ELEMATEC_WEB_PATH, PATH } from '@/config/path'
import { useCurrentUser } from '@/features/auth/hooks/useAuth'
import { getNotificationChatTitle } from '@/features/chat/utils'
import { NotificationGuide } from '@/features/notification/components/NotificationGuide'
import { EVENT_TYPE_ID_CODE, TASK_TYPE } from '@/features/notification/constant'
import {
	getAccessibleAppsForUser,
	hasInternalSupportRole
} from '@/features/notification/utils/appAccess'
import {
	APP_FILTER,
	EVENT_TYPE_ID_ELEMATEC,
	getAppFilterLabel,
	getAppFromNotification,
	getNotificationConfigForApp
} from '@/features/notification/utils/appFilter'
import { getBaseUrlForApp } from '@/features/notification/utils/appFilter'
import { useBadgeSelectStore } from '@/store/useBadgeSelectStore'

function NotificationPage() {
	const { data: currentUser } = useCurrentUser()
	const setOptions = useBadgeSelectStore(s => s.setOptions)
	const selectedApp = useBadgeSelectStore(s => s.selectedApp)
	const navigate = useNavigate()
	const { t } = useTranslation()

	const { setIsOpen } = useNotificationContext(state => ({
		filter: state.filter,
		isUnreadOnly: state.isUnreadOnly,
		setFilter: state.setFilter,
		setIsUnreadOnly: state.setIsUnreadOnly,
		setIsOpen: state.setIsOpen
	}))

	useEffect(() => {
		if (!currentUser) {
			return
		}
		const apps = getAccessibleAppsForUser(currentUser)
		const options = apps.map(app => ({
			label: getAppFilterLabel(app, t),
			value: app
		}))
		setOptions(options)
	}, [currentUser, setOptions, t])

	const openInBrowser = useCallback((app: APP_FILTER, path: string) => {
		const baseUrl = getBaseUrlForApp(app)
		if (!baseUrl) {
			return
		}
		window.open(`${baseUrl}${path}`, '_blank')
	}, [])

	const handleNotificationClick = useCallback(
		(notifications: TNotificationItem[]) => {
			const latestNotification = notifications[0]

			const topic = latestNotification?.event?.topic ?? ''
			const externalContextChannel =
				latestNotification?.event?.channel?.externalContext
			const inferredApp =
				selectedApp === APP_FILTER.ALL
					? (getAppFromNotification({ topic }) ?? APP_FILTER.ALL)
					: selectedApp

			if (inferredApp === APP_FILTER.ALL) {
				return
			}

			switch (inferredApp) {
				case APP_FILTER.BOUEKI: {
					const projectId = externalContextChannel?.id as string
					const eventTypeId = latestNotification?.event?.eventTypeId
					const regexTaskChat =
						/^bec\/projects\/([^/]+)(?:\/OU-([^/_]+)_)?\/tasks\/(\d+)$/
					const regexBuyerChat = /^bec\/projects\/([^/]+)\/_\/buyers\/(\d+)$/

					// Task chat
					if (
						eventTypeId &&
						(+eventTypeId === EVENT_TYPE_ID_CODE.MAIN_CHAT ||
							+eventTypeId === EVENT_TYPE_ID_CODE.COMPANY_CHAT) &&
						regexTaskChat.test(latestNotification?.event?.topic ?? '')
					) {
						const match =
							latestNotification?.event?.topic?.match(/tasks\/(\d+)$/)
						const taskId = match ? match[1] : null
						navigate(
							`/project/detail/${projectId}/schedule-management/${taskId}/${TASK_TYPE.CHAT_MAIN}`,
							{
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							}
						)
						return
					}

					// Buyer
					if (
						eventTypeId &&
						+eventTypeId === EVENT_TYPE_ID_CODE.BUYER_CHAT &&
						regexBuyerChat.test(latestNotification?.event?.topic ?? '')
					) {
						const match =
							latestNotification?.event?.topic?.match(/buyers\/(\d+)$/)
						const buyerId = match ? match[1] : null
						navigate(
							`/project/detail/${projectId}/customer-list/detail/${buyerId}/chat`,
							{
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							}
						)

						return
					}

					if (projectId && eventTypeId) {
						const p = PATH.PROJECT.DETAIL
						if (+eventTypeId === EVENT_TYPE_ID_CODE.MAIN_CHAT) {
							navigate(`/project/detail/${projectId}/chat/main`, {
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							})
							setIsOpen?.(false)
						} else if (+eventTypeId === EVENT_TYPE_ID_CODE.CONCIERGE_CHAT) {
							navigate(`/project/detail/${projectId}/chat/concierge`, {
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							})
							setIsOpen?.(false)
						} else if (+eventTypeId === EVENT_TYPE_ID_CODE.COMPANY_CHAT) {
							navigate(`/project/detail/${projectId}/chat/company`, {
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							})
							setIsOpen?.(false)
						} else if (
							eventTypeId === EVENT_TYPE_ID_CODE.USER_PROJECT_ASSIGNED
						) {
							navigate(`/project/detail/${projectId}/chat/main`, {
								state: {
									title: getNotificationChatTitle(
										latestNotification,
										inferredApp
									)
								}
							})
							setIsOpen?.(false)
						} else if (eventTypeId === EVENT_TYPE_ID_CODE.USER_TASK_ASSIGNED) {
							const taskId =
								latestNotification?.event?.topic?.match(/tasks\/(\d+)$/)?.[1]
							if (taskId) {
								openInBrowser(
									inferredApp,
									`/${PATH.PROJECT.ROOT}/${PATH.PROJECT.DETAIL.ROOT.split('/')[0]}/${projectId}/${p.SCHEDULE_MANAGEMENT.ROOT}/${taskId}/${TASK_TYPE.DETAIL_MAIN}`
								)
							}
						}
					}
					break
				}

				case APP_FILTER.ELEMATEC: {
					const ticketId = externalContextChannel?.ticketId
					const partnerEstimateId =
						latestNotification?.event?.topicRef?.externalContext
							?.partnerEstimateId
					const eventTypeId = latestNotification?.event?.eventTypeId
					const topic = latestNotification?.event?.topic ?? ''
					const regexPartnerChat = /\/partner_chat/

					if (ticketId && eventTypeId) {
						if (
							EVENT_TYPE_ID_ELEMATEC.MAIN_CHAT.includes(+eventTypeId) &&
							!regexPartnerChat.test(topic || '')
						) {
							navigate(
								`/elematec/tickets/${ticketId}?private_chat=company_chat`,
								{
									state: {
										title: getNotificationChatTitle(
											latestNotification,
											inferredApp
										)
									}
								}
							)
							setIsOpen?.(false)
						} else if (
							partnerEstimateId &&
							EVENT_TYPE_ID_ELEMATEC.PARTNER_CHAT.includes(+eventTypeId) &&
							regexPartnerChat.test(topic || '')
						) {
							navigate(
								`/elematec/tickets/${ticketId}/partner-estimates/${partnerEstimateId}?private_chat=partner_chat`,
								{
									state: {
										title: getNotificationChatTitle(
											latestNotification,
											inferredApp
										)
									}
								}
							)
							setIsOpen?.(false)
						} else if (
							EVENT_TYPE_ID_ELEMATEC.ASSIGNMENT.includes(+eventTypeId)
						) {
							openInBrowser(
								inferredApp,
								`${ELEMATEC_WEB_PATH.TICKET.ROOT}/${ticketId}`
							)
						} else if (
							partnerEstimateId &&
							EVENT_TYPE_ID_ELEMATEC.ESTIMATE_UPDATE.includes(+eventTypeId)
						) {
							openInBrowser(
								inferredApp,
								`${ELEMATEC_WEB_PATH.TICKET.ROOT}/${ticketId}/${ELEMATEC_WEB_PATH.TICKET.DETAIL.PARTNER_ESTIMATES.ROOT}/${partnerEstimateId}`
							)
						}
					}
					break
				}

				case APP_FILTER.SUPPORT: {
					const ticketId =
						externalContextChannel && 'ticketId' in externalContextChannel
							? externalContextChannel.ticketId
							: null

					const eventTypeId = latestNotification?.event?.eventTypeId
					const isInternalUser =
						currentUser && hasInternalSupportRole(currentUser)

					if (!ticketId) {
						break
					}

					if (isInternalUser) {
						const chatRoute =
							eventTypeId === 2 ? 'internal-chat' : 'external-chat'
						navigate(`/internal/ticket/${ticketId}/${chatRoute}`, {
							state: {
								title: getNotificationChatTitle(latestNotification, inferredApp)
							}
						})
					} else {
						navigate(`/support/ticket/${ticketId}/chat`, {
							state: {
								title: getNotificationChatTitle(latestNotification, inferredApp)
							}
						})
					}
					setIsOpen?.(false)

					break
				}

				default:
					break
			}
		},
		[currentUser, navigate, openInBrowser, selectedApp, setIsOpen]
	)

	const notificationConfig = useMemo(
		() => ({ ...getNotificationConfigForApp(selectedApp) }),
		[selectedApp]
	)

	return (
		<>
			<NotificationGuide />
			<section
				className='tw-relative'
				data-testid='NotificationContentComponent'
			>
				<div className='tw-flex tw-items-center'>
					{currentUser && (
						<NotificationConsumer
							notificationQuery={notificationConfig}
							onClickNotification={handleNotificationClick}
							eventTypeIdToLoad={new Map()}
							isMobile={true}
							hasBell={false}
						/>
					)}
				</div>
			</section>
		</>
	)
}

export default NotificationPage
