import { APP_FILTER } from '@/features/notification/utils/appFilter'
import type { TGetMeResponseContent } from '@/types/auth'

const ROLE_MAP = {
	INTERNAL: {
		userRoles: new Set(['admin', 'fe_tech_support', 'infra_admin', 'cs_admin']),
		companyRoles: new Set(['admin'])
	},
	ELEMATEC: {
		userRoles: new Set(['requester', 'responder', 'partner']),
		companyRoles: new Set(['elematec', 'partner'])
	},
	BOUEKI: {
		userRoles: new Set(['admin']),
		companyRoles: new Set([
			'main_concierge',
			'sub_concierge',
			'supplier',
			'standage'
		])
	}
}

/**
 * Check if user has internal portal access.
 */
export const hasInternalSupportRole = (
	user: TGetMeResponseContent
): boolean => {
	if (!Array.isArray(user.roles)) {
		return false
	}

	return user.roles.some(role => {
		const userRoleType = role.type
		const companyRoleType = role.companyRole?.type ?? ''
		return (
			ROLE_MAP.INTERNAL.userRoles.has(userRoleType) &&
			ROLE_MAP.INTERNAL.companyRoles.has(companyRoleType)
		)
	})
}
/**
 * Return list of accessible apps for dropdown filter.
 */
export const getAccessibleAppsForUser = (
	user: TGetMeResponseContent
): APP_FILTER[] => {
	const apps = new Set<APP_FILTER>()

	if (!user.roles || user.roles.length === 0) {
		return [APP_FILTER.ALL]
	}

	for (const role of user.roles) {
		const userRoleType = role.type
		const companyRoleType = role.companyRole?.type ?? ''

		// Support/Internal logic
		if (
			ROLE_MAP.INTERNAL.userRoles.has(userRoleType) &&
			ROLE_MAP.INTERNAL.companyRoles.has(companyRoleType)
		) {
			apps.add(APP_FILTER.SUPPORT)
		}

		// Elematec logic
		if (
			ROLE_MAP.ELEMATEC.userRoles.has(userRoleType) &&
			ROLE_MAP.ELEMATEC.companyRoles.has(companyRoleType)
		) {
			apps.add(APP_FILTER.ELEMATEC)
		}

		// Boueki Cloud logic
		if (
			ROLE_MAP.BOUEKI.userRoles.has(userRoleType) &&
			ROLE_MAP.BOUEKI.companyRoles.has(companyRoleType)
		) {
			apps.add(APP_FILTER.BOUEKI)
		}
	}

	return [APP_FILTER.ALL, ...Array.from(apps)]
}
