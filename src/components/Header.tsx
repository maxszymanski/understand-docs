import { getT } from '@/app/i18n'
import Logo from './Logo'

async function Header() {
	const { t } = await getT('transition')
	return (
		<header
			className="py-8 px-4 w-full flex items-center 
	 justify-center">
			<div className="flex flex-col gap-5 items-center md:gap-6">
				<h1 className=" text-3xl md:text-5xl text-dark2 flex items-center gap-3 md:gap-5 font-medium">
					<Logo /> {t('header.title')}
				</h1>
				<p className="text-grayscale-200 text-center text-sm md:text-base tracking-wider">
					{t('header.subtitle')}
				</p>
			</div>
		</header>
	)
}

export default Header
