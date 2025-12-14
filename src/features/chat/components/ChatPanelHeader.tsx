import { TextLink } from '@standage-jp/digitrad-ui/Typography/TextLink'
import { ArrowUpRight, ChevronLeft } from 'react-feather'

type Props = {
	title?: string
	onClose: () => void
	onClickOpenInBrowser: () => void
}

export const ChatPanelHeader = ({
	title,
	onClose,
	onClickOpenInBrowser
}: Props) => {
	return (
		<>
			<TextLink iconPrefix={<ChevronLeft />} onClick={onClose} />

			<TextLink bold>{title}</TextLink>

			<TextLink
				iconSuffix={<ArrowUpRight />}
				onClick={onClickOpenInBrowser}
				className='tw-underline'
			>
				Open
			</TextLink>
		</>
	)
}
