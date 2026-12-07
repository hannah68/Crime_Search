import { useState } from "react";
import type { CrimeSearchParams } from "../hooks/useCrimeSearchParams";

interface CrimeSearchFormProps {
	onSearch: (crimeSearchParams: CrimeSearchParams) => void;
	crimeSearchParams: CrimeSearchParams | null;
}

const currentMonth = new Date().toISOString().slice(0, 7);

export const CrimeSearchForm = ({
	onSearch,
	crimeSearchParams,
}: CrimeSearchFormProps) => {
	const [formData, setFormData] = useState({
		postcode: crimeSearchParams?.postcodes.join(",") || "",
		fromMonth: crimeSearchParams?.fromMonth || currentMonth,
		toMonth: crimeSearchParams?.toMonth || currentMonth,
	});

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const postcodes = formData.postcode
			.split(",")
			.map((p) => p.trim())
			.filter(Boolean);
		const crimeSearchParams = {
			postcodes: postcodes,
			fromMonth: formData.fromMonth,
			toMonth: formData.toMonth,
		};
		onSearch(crimeSearchParams);
	};

	return (
		<section
			aria-labelledby="search-heading"
			className="rounded-lg border border-gray-200 bg-white p-6"
		>
			<h2 id="search-heading" className="mb-6 text-xl font-semibold">
				Search crime data
			</h2>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div>
					<label htmlFor="postcode" className="mb-2 block text-sm font-medium">
						Postcode
					</label>

					<input
						id="postcode"
						name="postcode"
						type="text"
						placeholder="e.g. CB1 2AB, CB4 2XR"
						value={formData.postcode}
						onChange={(e) =>
							setFormData((prev) => ({
								...prev,
								postcode: e.target.value,
							}))
						}
						aria-describedby="postcode-help"
						className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
					/>

					<p id="postcode-help" className="mt-1 text-sm text-gray-500">
						Enter one or more UK postcodes, separated by commas.
					</p>
				</div>

				<div>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div>
							<label
								htmlFor="from-month"
								className="mb-2 block text-sm font-medium"
							>
								From month
							</label>

							<input
								id="from-month"
								name="fromMonth"
								type="month"
								value={formData.fromMonth}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										fromMonth: e.target.value,
									}))
								}
								aria-describedby="date-range-help"
								className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
							/>
						</div>

						<div>
							<label
								htmlFor="to-month"
								className="mb-2 block text-sm font-medium"
							>
								To month
							</label>

							<input
								id="to-month"
								name="toMonth"
								type="month"
								value={formData.toMonth}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										toMonth: e.target.value,
									}))
								}
								aria-describedby="date-range-help"
								className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
							/>
						</div>
					</div>

					<p id="date-range-help" className="mt-2 text-sm text-gray-500">
						Select the date range you want to explore.
					</p>
				</div>

				<button
					type="submit"
					className="w-full rounded-md bg-primary px-4 py-3 font-medium text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
				>
					Search
				</button>
			</form>
		</section>
	);
};
