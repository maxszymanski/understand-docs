import Image from 'next/image'

function SummaryCard() {
	return (
		<div className="w-full   rounded-lg border-2 border-grayscale pt-5 pb-6 px-4  bg-white flex flex-col items-center lg:max-w-[375px]">
			<Image src="/summary.png" alt="summary icon" width={103} height={76} quality={100} />
			<h3 className="text-xl text-dark2 font-semibold mt-6 mb-2">Streszczenie pisma</h3>
			<p className="text-dark text-sm">Kluczowe informację w punktach</p>
		</div>
	)
}

export default SummaryCard
