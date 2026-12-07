import { CrimeSearchForm } from "./component/CrimeSearchForm";
import { Header } from "./component/Header";
import {
	useCrimeSearchParams,
	type CrimeSearchParams,
} from "./hooks/useCrimeSearchParams";
import "./index.css";
import { usePostcodeQueries } from "./hooks/usePostcodeQueries";
import { useCrimeQueries } from "./hooks/useCrimeQueries";
import { getMonths } from "./utils/getMonths";
import { CrimeOverview } from "./component/CrimeOverview";
import type { ColumnFiltersState } from "@tanstack/react-table";
import { useState } from "react";
import { CrimeTable } from "./component/CrimeTable";
import { filterCrimes } from "./utils/filterCrimes";

function App() {
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const { updateSearchParams, crimeSearchParams } = useCrimeSearchParams();

	const { resolvedPostcodes, failedPostcodes, isPostcodeLoading } =
		usePostcodeQueries(crimeSearchParams?.postcodes || []);

	const months = crimeSearchParams
		? getMonths(crimeSearchParams.fromMonth, crimeSearchParams.toMonth)
		: [];

	const { crimes, crimeErrors, isCrimeLoading } = useCrimeQueries(
		resolvedPostcodes,
		months,
	);

	const filteredCrimes = filterCrimes(crimes, columnFilters);

	const handleSearch = (params: CrimeSearchParams) => {
		setColumnFilters([]);
		updateSearchParams(params);
	};

	return (
		<div className="min-h-screen bg-page">
			<Header />

			<main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
				<CrimeSearchForm
					key={JSON.stringify(crimeSearchParams)}
					onSearch={handleSearch}
					crimeSearchParams={crimeSearchParams}
				/>

				{isPostcodeLoading && <p>Loading postcode data...</p>}

				{failedPostcodes.length > 0 && (
					<div
						role="alert"
						className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4"
					>
						<h3 className="mb-2 text-sm font-semibold text-red-800">
							Unable to look up some postcodes
						</h3>

						<p className="mb-2 text-sm text-red-700">
							Please check the following postcodes or try again later:
						</p>

						<ul className="list-disc pl-5 text-sm text-red-700">
							{failedPostcodes.map((postcode) => (
								<li key={postcode}>{postcode}</li>
							))}
						</ul>

						{resolvedPostcodes.length > 0 && (
							<p className="mt-3 text-sm text-red-700">
								Your search will continue for the remaining postcodes.
							</p>
						)}
					</div>
				)}

				{isCrimeLoading && <p>Loading crime data...</p>}

				{crimeErrors.length > 0 && (
					<div
						role="alert"
						className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4"
					>
						<h3 className="mb-2 text-sm font-semibold text-red-800">
							Some crime data could not be retrieved
						</h3>

						<ul className="list-disc pl-5 text-sm text-red-700">
							{crimeErrors.map((error) => (
								<li key={error}>{error}</li>
							))}
						</ul>
					</div>
				)}

				{crimes.length > 0 && (
					<>
						<CrimeOverview crimes={filteredCrimes} />
						<CrimeTable
							crimes={filteredCrimes}
							columnFilters={columnFilters}
							onColumnFiltersChange={setColumnFilters}
						/>
					</>
				)}
			</main>
		</div>
	);
}

export default App;
