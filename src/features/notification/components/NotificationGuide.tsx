import Dialog from '@standage-jp/digitrad-ui/Atoms/Dialog'
import { Button } from '@standage-jp/digitrad-ui/Control/Buttons/Button'
import { X } from 'react-feather'
import { NotificationToggle } from '@/features/notification/components/NotificationToggle'
import { useNotificationGuideStore } from '@/features/notification/store/useNotificationGuideStore'

export const NotificationGuide = () => {
	const { showGuide, setShowGuide, setIsDismissed } =
		useNotificationGuideStore()

	const handleClose = () => {
		setShowGuide(false)
		setIsDismissed(true)
	}

	return (
		<Dialog isOpen={showGuide} toggle={setShowGuide}>
			<div
				className='tw-pointer-events-auto tw-z-[9999] tw-overflow-y-hidden'
				onClick={e => e.stopPropagation()}
			>
				<div className='tw-flex tw-items-center tw-justify-between tw-border-b tw-border-[#000]/20 tw-px-4 tw-py-2'>
					<h1 className='tw-font-bold'>Here’s How to Enable Notifications</h1>
					<button onClick={() => setShowGuide(false)} aria-label='Close'>
						<X />
					</button>
				</div>
				<div className='tw-space-y-3 tw-px-4 tw-py-3'>
					<p>To stay updated in real-time, please enable push notifications.</p>

					<div className='tw-bg-gray-100 tw-flex tw-items-center tw-gap-2 tw-rounded-md'>
						<span>1:</span>
						<span className='tw-flex'>
							Tap this icon 👉 (
							<NotificationToggle iconColorClassName='tw-text-primary-base' /> )
							or in the top-right corner.
						</span>
					</div>

					<div className='tw-text-gray-500 tw-leading-snug'>
						<span>2:</span> If you've blocked notifications, enable them in your
						settings
						<br />
					</div>
				</div>

				<div className='tw-flex tw-justify-end tw-border-t tw-border-[#000]/20 tw-px-4 tw-py-2'>
					<Button onClick={handleClose}>Got it!</Button>
				</div>
			</div>
		</Dialog>
	)
}
