import type { TEventSocketJoinStatusData } from '@standage-jp/digitrad-ui/utils'
import type { Socket } from 'socket.io-client'
import { getTokenForSocket } from '@/config/client'
import { socketInstance } from '@/config/network'

type TEventSocket = {
	socket: Socket
	disconnect: () => void
	emitSubscribe: (
		payload: {
			channelId: number
			topic: string
			expiredBearerToken?: string
		},
		skipAlreadySubscribeCheck?: boolean
	) => Promise<void>
	createOnJoinStatus: (payload: {
		channelId: number
		topic: string
	}) => (data: TEventSocketJoinStatusData) => Promise<void>
}

let instance: TEventSocket | undefined
const subscribeSet = new Set<string>()
let cachedBearerToken = ''

const emitSubscribe: TEventSocket['emitSubscribe'] = async (
	{ channelId, topic, expiredBearerToken },
	skipAlreadySubscribeCheck = false
) => {
	const key = `${channelId}|${topic}`
	if (!skipAlreadySubscribeCheck && subscribeSet.has(key)) {
		return
	}

	cachedBearerToken = await getTokenForSocket(expiredBearerToken)

	instance?.socket.emit('subscribe-channel-topic-events', {
		channelId,
		topic,
		bearerToken: cachedBearerToken
	})

	subscribeSet.add(key)
}

const createOnJoinStatus: TEventSocket['createOnJoinStatus'] = ({
	channelId,
	topic
}) => {
	return async (data: TEventSocketJoinStatusData) => {
		if (data.status !== 'failed') {
			return
		}

		if (
			data.error?.name === 'AUTH_EXPIRED' &&
			data.data.channelId === channelId &&
			data.data.topic === topic
		) {
			await emitSubscribe(
				{ channelId, topic, expiredBearerToken: cachedBearerToken },
				true
			)
		} else if (data.error?.name !== 'AUTH_EXPIRED') {
			console.error('Socket error during join status:', data)
		}
	}
}

const initSocket = (): TEventSocket => ({
	socket: socketInstance,
	emitSubscribe,
	createOnJoinStatus,
	disconnect: () => subscribeSet.clear()
})

export const eventSocketSingleton = {
	getInstance: () => {
		if (!instance) {
			instance = initSocket()
		}
		return instance
	},
	hasInstance: () => !!instance,
	closeSocket: () => {
		instance = undefined
	}
}
