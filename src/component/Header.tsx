export const Header = () => {
	return (
		<header className="bg-primary text-white">
			<div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
				<h1 className="text-2xl font-bold">Crime Dashboard</h1>
				<p className="mt-1 text-sm text-slate-300">
					Search reported crime by postcode and date range.
				</p>
			</div>
		</header>
	);
};
