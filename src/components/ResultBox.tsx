import LawCard from './LawCard'
import SummaryCard from './SummaryCard'

function ResultBox() {
	return (
		<section className="flex gap-2 lg:justify-between">
			<SummaryCard />
			<LawCard />
		</section>
	)
}

export default ResultBox
