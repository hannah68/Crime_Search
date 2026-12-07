import type { Crime } from "../api/crimeStreetApi";
import { calculateCrimeStats } from "../utils/calculateCrimeStats";
import { CrimeBar } from "./CrimeBar";

type CrimeOverviewProps = {
	crimes: Crime[];
};

export const CrimeOverview = ({ crimes }: CrimeOverviewProps) => {
	const { totalCrimes, categoryCounts, outcomeCounts } =
		calculateCrimeStats(crimes);

	return (
		<section className="space-y-4">
			<h2 className="text-xl font-semibold mt-2">Crime overview</h2>

			<div className="rounded-lg border border-slate-200 bg-white p-5">
				<p className="text-sm text-slate-600">Total reported crimes</p>
				<p className="mt-2 text-3xl font-bold text-primary">{totalCrimes}</p>
			</div>

			<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<CrimeBar
					title="Crimes by category"
					counts={categoryCounts}
					total={totalCrimes}
				/>

				<CrimeBar
					title="Crimes by outcome"
					counts={outcomeCounts}
					total={totalCrimes}
				/>
			</div>
		</section>
	);
};
