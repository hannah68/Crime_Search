import type { ColumnFiltersState } from "@tanstack/react-table";
import type { CrimeWithPostcode } from "../api/crimeStreetApi";

export const filterCrimes = (
	crimes: CrimeWithPostcode[],
	filters: ColumnFiltersState,
): CrimeWithPostcode[] => {
	return crimes.filter((crime) =>
		filters.every(({ id, value }) => {
			switch (id) {
				case "postcode":
					return crime.postcode === value;

				case "category":
					return crime.category === value;

				case "outcome":
					return (
						(crime.outcome_status?.category ?? "No outcome recorded") === value
					);

				default:
					return true;
			}
		}),
	);
};
