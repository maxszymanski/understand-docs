import Header from '@/src/components/Header'
import { getT } from '../i18n'
import { languages } from '../i18n/settings'
import { Params } from './layout'
import FileForm from '@/src/components/FileForm'
import ResultBox from '@/src/components/ResultBox'

export async function generateStaticParams() {
	return languages.map(lng => ({ lng }))
}

export default async function Home({ params }: { params: Params }) {
	// const { lng } = await params
	const { t } = await getT('transition')
	return (
		<>
			<Header />
			<main className="w-full max-w-6xl px-4 xl:px-0 mx-auto pb-20">
				<FileForm />
				<div className="w-full h-px bg-grayscale my-6 rounded-full"></div>
				<ResultBox />
			</main>
		</>
	)
}
