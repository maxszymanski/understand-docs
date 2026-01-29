import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { dir } from 'i18next'

const interSans = Inter({
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: {
		template: 'Zrozum Pismo | %s ',
		default: 'Zrozum Pismo',
	},
	description: 'Analiza dokumentów prawnych',

	icons: {
		icon: [{ url: '/favicon.png' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }],
		apple: '/favicon-180.png',
	},

	// openGraph: {
	// 	type: 'website',
	// 	locale: 'en_US',
	// 	url: 'https:zrozumpismo.pl',
	// 	siteName: 'Zrozum Pismo',
	// 	title: 'Zrozum Pismo',
	// 	description: 'Analiza dokumentów prawnych',
	// 	images: [
	// 		{
	// 			url: 'https:zrozumpismo.pl/og-image.png',
	// 			width: 1200,
	// 			height: 630,
	// 			alt: '16px',
	// 		},
	// 	],
	// },

	// twitter: {
	// 	card: 'summary_large_image',
	// 	title: 'Zrozum Pismo',
	// 	description: 'Analiza dokumentów prawnych',
	// 	images: ['https:zrozumpismo.pl/og-image.png'],
	// },
}

export type Params = Promise<{ lng: string }>

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode
	params: Params
}>) {
	const { lng } = await params

	return (
		<html lang={lng} dir={dir(lng)}>
			<body className={`${interSans.className}  antialiased bg-background`}>{children}</body>
		</html>
	)
}
