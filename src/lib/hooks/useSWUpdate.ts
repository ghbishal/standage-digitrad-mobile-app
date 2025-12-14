import { useRegisterSW } from 'virtual:pwa-register/react'

export const useSWUpdate = () => {
	const {
		needRefresh: [needRefresh],
		updateServiceWorker
	} = useRegisterSW()

	const safeReload = () => {
		if (needRefresh) {
			updateServiceWorker(true)
		} else {
			window.location.reload()
		}
	}
	return {
		safeReload
	}
}
