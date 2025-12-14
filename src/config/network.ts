import type { external as externalAuth } from '@standage-jp/digitrad-admin-api-sdk'
import type { external as externalCurrency } from '@standage-jp/digitrad-currency-api-sdk'
import type { external as externalEvent } from '@standage-jp/digitrad-event-api-sdk'
import type { external as externalFile } from '@standage-jp/digitrad-file-api-sdk'
import type { external as externalInternal } from '@standage-jp/digitrad-internal-api-sdk'
import type { external as externalSupport } from '@standage-jp/digitrad-support-api-sdk'
import { networkManagerInstance } from '@standage-jp/digitrad-ui/apiSdk'
import type { AxiosInstance } from 'axios'

export type ExternalClientPathsMap = {
	currency: externalCurrency.paths
	support: externalSupport.paths
	internal: externalInternal.paths
	admin: externalAuth.paths
	file: externalFile.paths
	event: externalEvent.paths
}

export const tokenInstance = networkManagerInstance.getInstance({
	baseUrl: import.meta.env.REACT_APP_BACKEND_URL,
	socketConfig: {
		socketUrl: '/event'
	},
	env: import.meta.env.REACT_APP_ENV_SHORT_NAME
}).tokenInstance

export const socketInstance: ReturnType<
	ReturnType<typeof networkManagerInstance.getInstance>['getSocketInstance']
> = networkManagerInstance.getInstance().getSocketInstance()

export const axiosInstance: AxiosInstance =
	networkManagerInstance.getInstance().axiosInstance
