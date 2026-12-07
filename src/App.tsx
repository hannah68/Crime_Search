import { useEffect } from "react";
import { CrimeSearchForm } from "./component/CrimeSearchForm";
import { Header } from "./component/Header";
import { useCrimeSearchParams } from "./hooks/useCrimeSearchParams";
import "./index.css";

function App() {
	useEffect(() => {
		const fetchData = async () => {
			const res = await fetch("http://api.getthedata.com/postcode/sw1a1aa");
			const data = await res.json();
			console.log(data);
			return data;
		};

		fetchData();
	}, []);

	const { updateSearchParams, crimeSearchParams } = useCrimeSearchParams();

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

				{/* Search results hereeee */}
			</main>
		</div>
	);
}

export default App;
