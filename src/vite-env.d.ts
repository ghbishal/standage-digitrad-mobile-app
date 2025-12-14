/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

interface ImportMetaEnv {
	readonly REACT_APP_BACKEND_URL: string
	readonly REACT_APP_ADMIN_FRONTEND_URL: string
	readonly REACT_APP_ENV_SHORT_NAME: string

	readonly REACT_APP_BOUEKI_FRONTEND_URL: string
	readonly REACT_APP_SUPPORT_FRONTEND_URL: string
	readonly REACT_APP_INTERNAL_FRONTEND_URL: string
	readonly REACT_APP_ELEMATEC_FRONTEND_URL: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
