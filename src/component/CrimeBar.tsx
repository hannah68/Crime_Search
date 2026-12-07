type CrimeBarProps = {
	title: string;
	counts: Record<string, number>;
	total: number;
};

export const CrimeBar = ({ title, counts, total }: CrimeBarProps) => {
	const entries = Object.entries(counts).sort(([, a], [, b]) => b - a);

	return (
		<section className="rounded-lg border border-slate-200 bg-white p-5">
			<h3 className="mb-5 font-semibold text-slate-900">{title}</h3>

			<div className="space-y-4">
				{entries.map(([label, count]) => (
					<div key={label}>
						<div className="mb-1 flex justify-between gap-4 text-sm">
							<span className="capitalize">{label.replaceAll("-", " ")}</span>
							<span className="font-medium">{count}</span>
						</div>

						<div className="h-2 rounded bg-slate-100">
							<div
								className="h-full rounded bg-primary"
								style={{
									width: `${total ? (count / total) * 100 : 0}%`,
								}}
							/>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};
