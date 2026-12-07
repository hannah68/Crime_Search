type FilterSelectProps = {
	label: string;
	placeholder: string;
	options: string[];
	value: string;
	onChange: (value: string) => void;
};

export const FilterSelect = ({
	label,
	placeholder,
	options,
	value,
	onChange,
}: FilterSelectProps) => {
	return (
		<label className="flex flex-col gap-1.5">
			<span className="text-sm font-medium text-slate-700">{label}</span>

			<select
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className="w-full cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
			>
				<option value="">{placeholder}</option>

				{options.map((option) => (
					<option key={option} value={option}>
						{option}
					</option>
				))}
			</select>
		</label>
	);
};
