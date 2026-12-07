import type { CrimeWithPostcode } from "../api/crimeStreetApi";
import {
	getFilteredRowModel,
	type ColumnFiltersState,
	type OnChangeFn,
	useReactTable,
	getCoreRowModel,
	flexRender,
	type ColumnDef,
	type CellContext,
} from "@tanstack/react-table";

type CrimeTableProps = {
	crimes: CrimeWithPostcode[];
	columnFilters: ColumnFiltersState;
	onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
};

const FilterableCell = ({
	getValue,
	column,
}: CellContext<CrimeWithPostcode, unknown>) => {
	const value = String(getValue());
	const isActive = column.getFilterValue() === value;

	return (
		<button
			type="button"
			aria-pressed={isActive}
			className="cursor-pointer text-primary hover:underline"
			onClick={() => column.setFilterValue(isActive ? undefined : value)}
		>
			{value}
		</button>
	);
};

const columns: ColumnDef<CrimeWithPostcode>[] = [
	{
		accessorKey: "postcode",
		header: "Search postcode",
		cell: FilterableCell,
		filterFn: "equals",
	},
	{
		accessorKey: "month",
		header: "Date",
	},
	{
		accessorKey: "location.street.name",
		header: "Approximate street",
	},
	{
		accessorKey: "category",
		header: "Crime type",
		cell: FilterableCell,
		filterFn: "equals",
	},
	{
		id: "outcome",
		accessorFn: (row) => row.outcome_status?.category ?? "No outcome recorded",
		header: "Outcome status",
		cell: FilterableCell,
		filterFn: "equals",
	},
];

export const CrimeTable = ({
	crimes,
	columnFilters,
	onColumnFiltersChange,
}: CrimeTableProps) => {
	const table = useReactTable({
		data: crimes,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		state: {
			columnFilters,
		},
		onColumnFiltersChange,
	});

	return (
		<div className="overflow-x-auto rounded-lg border border-slate-200 mt-5">
			<div className="mb-4 pl-2 flex min-h-10 flex-wrap items-center gap-2">
				{columnFilters.map((filter) => (
					<button
						type="button"
						key={filter.id}
						onClick={() =>
							table.getColumn(filter.id)?.setFilterValue(undefined)
						}
						className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-900 cursor-pointer"
					>
						{String(filter.value)} ×
					</button>
				))}

				{columnFilters.length > 0 ? (
					<button
						type="button"
						onClick={() => table.resetColumnFilters()}
						className="text-sm underline cursor-pointer"
					>
						Clear all
					</button>
				) : (
					<span className="text-sm text-slate-500">No active filters</span>
				)}
			</div>
			<table className="w-full table-fixed text-left text-sm">
				<thead className="bg-primary text-white">
					{table.getHeaderGroups().map((headerGroup) => (
						<tr key={headerGroup.id}>
							{headerGroup.headers.map((header) => (
								<th key={header.id} className="px-4 py-3 font-semibold">
									{header.isPlaceholder
										? null
										: flexRender(
												header.column.columnDef.header,
												header.getContext(),
											)}
								</th>
							))}
						</tr>
					))}
				</thead>

				<tbody className="divide-y divide-slate-200">
					{table.getRowModel().rows.map((row) => (
						<tr key={row.id} className="bg-white hover:bg-slate-50">
							{row.getVisibleCells().map((cell) => (
								<td key={cell.id} className="px-4 py-3">
									{flexRender(cell.column.columnDef.cell, cell.getContext())}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
