export const PATH = {
	HOME: '/',
	PROJECT: {
		ROOT: `project`,
		DETAIL: {
			ROOT: 'detail/:projectId',
			CHAT: 'chat/:chatType',
			MESSAGE: 'message',

			PRODUCT_LIST: {
				ROOT: 'product-list',
				PRODUCTS: 'products',
				PRODUCT_DETAIL: 'detail/:productId'
			},
			SCHEDULE_MANAGEMENT: {
				ROOT: 'schedule-management',
				TASK_DETAIL: ':taskId/:typeTask'
			},
			CUSTOMER_LIST: {
				ROOT: 'customer-list',
				BUYERS: 'buyers',
				DETAIL_BUYER: {
					CHAT: `detail/:buyerId/chat`
				}
			}
		},

		// DO not remove this, it is used in NotificationPage, @ghbishal is using it as a reference

		// 	DOCUMENT_LIST: { ROOT: 'document-list', DOCUMENT: 'document' },
		// 	MANAGERMENT: 'management',
		// 	MEMO_LIST: {
		// 		ROOT: 'memo-list',
		// 		DETAIL: 'detail/:memoId'
		// 	},
		// 	SETTING: 'setting',
		// 	ORDER_LIST: {
		// 		ROOT: 'order-list',
		// 		ORDERS: 'orders',
		// CREATE: 'create',
		// 		EDIT: 'edit'
		// 	},
		// 	TRACKING: 'tracking'
		// },
		ADD_PROJECT: 'add-project',
		BUYER_DETAIL: 'buyer-detail/:buyerId'
	},
	SUPPORT: {
		ROOT: `support`,
		TICKET: {
			ROOT: 'ticket/:ticketId',
			CHAT: 'chat'
		}
	},
	INTERNAL: {
		ROOT: `internal`,
		TICKET: {
			ROOT: 'ticket/:ticketId',
			CHAT: ':chatType'
		}
	},
	ELEMATEC: {
		ROOT: `elematec`,
		TICKET: {
			ROOT: 'tickets/:ticketId',

			DETAIL: {
				ROOT: ':ticketId',
				ESTIMATES: {
					ROOT: 'estimate-requests',
					ESTIMATE: ':estimateRequestId/estimates/:estimateId'
				},
				PARTNER_ESTIMATES: {
					ROOT: 'partner-estimates',
					DETAIL: ':partnerEstimateId'
				}
			}
		}
	}
}

export const INTERNAL_WEB_PATH = {
	TICKET: 'tickets'
}

export const ELEMATEC_WEB_PATH = {
	HOME: `/`,
	TICKET: {
		ROOT: `/tickets`,
		LIST: '',
		CREATE_TICKET: 'create-ticket',
		DETAIL: {
			ROOT: ':ticketId',
			ESTIMATES: {
				ROOT: 'estimate-requests',
				ESTIMATE: ':estimateRequestId/estimates/:estimateId'
			},
			PARTNER_ESTIMATES: {
				ROOT: 'partner-estimates',
				DETAIL: ':partnerEstimateId'
			}
		}
	}
}
