import { CrimeSearchForm } from "./component/CrimeSearchForm";
import { Header } from "./component/Header";
import "./index.css";

function App() {
	return (
		<div className="min-h-screen bg-page">
			<Header />

			<main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
				<CrimeSearchForm />

				{/* Search results hereeee */}
			</main>
		</div>
	);
}

export default App;
