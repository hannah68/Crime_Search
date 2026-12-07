import { CrimeSearchForm } from "./component/CrimeSearchForm";
import { Header } from "./component/Header";
import { useCrimeSearchParams } from "./hooks/useCrimeSearchParams";
import "./index.css";
import { usePostcodeQueries } from "./hooks/usePostcodeQueries";

function App() {
	const { updateSearchParams, crimeSearchParams } = useCrimeSearchParams();

	const {
		postcodeResults,
		resolvedPostcodes,
		failedPostcodes,
		isPostcodeLoading,
	} = usePostcodeQueries(crimeSearchParams?.postcodes || []);

	console.log(postcodeResults);
	console.log(111, resolvedPostcodes);
	console.log(222, failedPostcodes);
	console.log(333, isPostcodeLoading);

	console.log(crimeSearchParams);

	return (
		<div className="min-h-screen bg-page">
			<Header />

			<main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
				<CrimeSearchForm
					key={JSON.stringify(crimeSearchParams)}
					onSearch={updateSearchParams}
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
			</main>
		</div>
	);
}

export default App;
