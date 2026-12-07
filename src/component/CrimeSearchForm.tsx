export const CrimeSearchForm = () => {
	return (
		<section
			aria-labelledby="search-heading"
			className="rounded-lg border border-gray-200 bg-white p-6"
		>
			<h2 id="search-heading" className="mb-6 text-xl font-semibold">
				Search crime data
			</h2>

			<form className="space-y-6">
				<div>
					<label htmlFor="postcode" className="mb-2 block text-sm font-medium">
						Postcode
					</label>

					<input
						id="postcode"
						name="postcode"
						type="text"
						placeholder="e.g. CB1 2AB"
						aria-describedby="postcode-help"
						className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
					/>

					<p id="postcode-help" className="mt-1 text-sm text-gray-500">
						Enter a valid UK postcode.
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
