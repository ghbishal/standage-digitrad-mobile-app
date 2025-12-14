import { RootProvider } from '@/app/RootProvider'
import { AppRouter } from '@/app/router'

export const App = () => {
	return (
		<RootProvider>
			<AppRouter />
		</RootProvider>
	)
}
