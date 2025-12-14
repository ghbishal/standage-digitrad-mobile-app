import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// ** Locale
import '@/i18n'
// ** Style
import '@/index.css'
import { App } from '@/app'
import { initSW } from '@/utils/registerServiceWorker'

initSW()
createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>
)
