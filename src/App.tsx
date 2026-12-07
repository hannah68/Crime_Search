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
	const [invalidPostcodes, setInvalidPostcodes] = useState<string[]>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

	const { updateSearchParams, crimeSearchParams } = useCrimeSearchParams();

	const { resolvedPostcodes, failedPostcodes, isPostcodeLoading } =
		usePostcodeQueries(crimeSearchParams?.postcodes || []);

	const months = crimeSearchParams
		? getMonths(crimeSearchParams.fromMonth, crimeSearchParams.toMonth)
		: [];

	const { crimes, crimeErrors, isCrimeLoading, hasSuccessfulCrimeQuery } =
		useCrimeQueries(resolvedPostcodes, months);

	const filteredCrimes = filterCrimes(crimes, columnFilters);

	const handleSearch = (
		params: CrimeSearchParams,
		invalidPostcodes: string[],
	) => {
		setInvalidPostcodes(invalidPostcodes);
		setColumnFilters([]);
		updateSearchParams(params);
	};

	const hasNoCrimes =
		!isPostcodeLoading &&
		!isCrimeLoading &&
		hasSuccessfulCrimeQuery &&
		crimes.length === 0;

	const filterOptions = {
		postcode: [...new Set(crimes.map((crime) => crime.postcode))].sort(),
		category: [...new Set(crimes.map((crime) => crime.category))].sort(),
		outcome: [
			...new Set(
				crimes.map(
					(crime) => crime.outcome_status?.category ?? "No outcome recorded",
				),
			),
		].sort(),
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

				{invalidPostcodes.length > 0 && (
					<div
						role="alert"
						className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4"
					>
						<h3 className="mb-2 text-sm font-semibold text-amber-800">
							Some postcodes were ignored
						</h3>

						<p className="text-sm text-amber-700">
							Invalid postcodes: {invalidPostcodes.join(", ")}. Searching for
							the remaining valid postcodes.
						</p>
					</div>
				)}

				{(isPostcodeLoading || isCrimeLoading) && (
					<p role="status" className="mt-4 text-sm text-slate-600">
						{isPostcodeLoading
							? "Loading postcode data..."
							: "Loading crime data..."}
					</p>
				)}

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

				{hasNoCrimes && (
					<div className="mt-5 rounded-lg border border-slate-200 bg-white p-8 text-center">
						<h3 className="font-semibold text-slate-800">No crimes found</h3>
						<p className="mt-2 text-sm text-slate-500">
							No crime records were found for the available data. Try another
							postcode or date range.
						</p>
					</div>
				)}

				{crimes.length > 0 && (
					<>
						<CrimeOverview crimes={filteredCrimes} />
						<CrimeTable
							crimes={filteredCrimes}
							columnFilters={columnFilters}
							onColumnFiltersChange={setColumnFilters}
							filterOptions={filterOptions}
						/>
					</>
				)}
			</main>
		</div>
	);
}

export default App;
