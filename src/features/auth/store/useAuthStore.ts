import { create } from 'zustand'
import { EUserRole } from '@/features/auth/types'
import type { TResLanguages } from '@/types/common'

type AuthState = {
	userUuidEnv: string | undefined
	userRole: EUserRole
	currentLng: TResLanguages | undefined
	setUserUuidEnv: (uuid: string | undefined) => void
	setUserRole: (role: EUserRole) => void
	setCurrentLng: (lng: TResLanguages) => void
}

export const useAuthStore = create<AuthState>(set => ({
	userUuidEnv: undefined,
	userRole: EUserRole.MAIN_CONCIERGE,
	currentLng: undefined,
	setUserUuidEnv: uuid => set({ userUuidEnv: uuid }),
	setUserRole: role => set({ userRole: role }),
	setCurrentLng: lng => set({ currentLng: lng })
}))
