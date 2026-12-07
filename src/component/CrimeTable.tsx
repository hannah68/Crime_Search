import type { CrimeWithPostcode } from "../api/crimeStreetApi";
import {
	type ColumnFiltersState,
	type OnChangeFn,
	useReactTable,
	getCoreRowModel,
	flexRender,
	type ColumnDef,
	type CellContext,
	getPaginationRowModel,
} from "@tanstack/react-table";
import { FilterSelect } from "./FilterSelect";

type CrimeTableProps = {
	crimes: CrimeWithPostcode[];
	columnFilters: ColumnFiltersState;
	onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
	filterOptions: {
		postcode: string[];
		category: string[];
		outcome: string[];
	};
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
	},
	{
		id: "outcome",
		accessorFn: (row) => row.outcome_status?.category ?? "No outcome recorded",
		header: "Outcome status",
		cell: FilterableCell,
	},
];

export const CrimeTable = ({
	crimes,
	columnFilters,
	filterOptions,
	onColumnFiltersChange,
}: CrimeTableProps) => {
	const table = useReactTable({
		data: crimes,
		columns,
		getPaginationRowModel: getPaginationRowModel(),
		getCoreRowModel: getCoreRowModel(),
		manualFiltering: true,
		state: {
			columnFilters,
		},
		onColumnFiltersChange,
		initialState: {
			pagination: {
				pageIndex: 0,
				pageSize: 10,
			},
		},
		autoResetPageIndex: true,
	});

	return (
		<div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
			<div className="grid grid-cols-1 gap-4 px-4 py-4 sm:grid-cols-3">
				<FilterSelect
					label="Postcode"
					placeholder="All postcodes"
					options={filterOptions.postcode}
					value={String(table.getColumn("postcode")?.getFilterValue() ?? "")}
					onChange={(value) =>
						table.getColumn("postcode")?.setFilterValue(value || undefined)
					}
				/>

				<FilterSelect
					label="Crime type"
					placeholder="All crime types"
					options={filterOptions.category}
					value={String(table.getColumn("category")?.getFilterValue() ?? "")}
					onChange={(value) =>
						table.getColumn("category")?.setFilterValue(value || undefined)
					}
				/>

				<FilterSelect
					label="Outcome status"
					placeholder="All outcomes"
					options={filterOptions.outcome}
					value={String(table.getColumn("outcome")?.getFilterValue() ?? "")}
					onChange={(value) =>
						table.getColumn("outcome")?.setFilterValue(value || undefined)
					}
				/>
			</div>
			<div className="flex min-h-14 flex-wrap items-center gap-3 px-4 py-3">
				<span className="text-sm font-medium text-slate-700">Filters:</span>
				{columnFilters.map((filter) => (
					<button
						type="button"
						key={filter.id}
						onClick={() =>
							table.getColumn(filter.id)?.setFilterValue(undefined)
						}
						className="cursor-pointer rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-primary transition-colors hover:bg-blue-100"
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
						<tr
							key={row.id}
							className="odd:bg-white even:bg-slate-50/60 hover:bg-blue-50/50"
						>
							{row.getVisibleCells().map((cell) => (
								<td key={cell.id} className="px-4 py-3">
									{flexRender(cell.column.columnDef.cell, cell.getContext())}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
			<div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-4 py-3">
				<span className="text-sm text-slate-600">
					Page {table.getState().pagination.pageIndex + 1} of{" "}
					{Math.max(1, table.getPageCount())}
				</span>

				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
						className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
					>
						Previous
					</button>

					<button
						type="button"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
						className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
					>
						Next
					</button>
				</div>
			</div>
		</div>
	);
};
