import { describe, expect, it } from "vitest";

import { filterCrimes } from "./filterCrimes";
import type { CrimeWithPostcode } from "../api/crimeStreetApi";

const crimes: CrimeWithPostcode[] = [
	{
		id: 1,
		postcode: "CB4 1AA",
		category: "burglary",
		month: "2023-01",
		persistent_id: "crime-1",
		location: {
			latitude: "52.20",
			longitude: "0.12",
			street: { id: 1, name: "Milton Road" },
		},
		outcome_status: {
			category: "Under investigation",
			date: "2023-01",
		},
	},
	{
		id: 2,
		postcode: "CB2 1TN",
		category: "robbery",
		month: "2023-01",
		persistent_id: "crime-2",
		location: {
			latitude: "52.21",
			longitude: "0.13",
			street: { id: 2, name: "Station Road" },
		},
		outcome_status: null,
	},
	{
		id: 3,
		postcode: "CB4 1AA",
		category: "robbery",
		month: "2023-02",
		persistent_id: "crime-3",
		location: {
			latitude: "52.22",
			longitude: "0.14",
			street: { id: 3, name: "Victoria Road" },
		},
		outcome_status: {
			category: "Under investigation",
			date: "2023-02",
		},
	},
];

describe("filterCrimes", () => {
	it("should return all crimes when no filters are applied", () => {
		expect(filterCrimes(crimes, [])).toEqual(crimes);
	});

	it("should filter crimes by postcode", () => {
		const filters = [{ id: "postcode", value: "CB4 1AA" }];

		expect(filterCrimes(crimes, filters)).toEqual([crimes[0], crimes[2]]);
	});

	it("should filter crimes by category", () => {
		const filters = [{ id: "category", value: "robbery" }];

		expect(filterCrimes(crimes, filters)).toEqual([crimes[1], crimes[2]]);
	});

	it("should filter crimes by outcome status", () => {
		const filters = [{ id: "outcome", value: "Under investigation" }];

		expect(filterCrimes(crimes, filters)).toEqual([crimes[0], crimes[2]]);
	});

	it("should handle crimes with no outcome recorded", () => {
		const filters = [{ id: "outcome", value: "No outcome recorded" }];

		expect(filterCrimes(crimes, filters)).toEqual([crimes[1]]);
	});

	it("should apply multiple filters together", () => {
		const filters = [
			{ id: "postcode", value: "CB4 1AA" },
			{ id: "category", value: "robbery" },
		];

		expect(filterCrimes(crimes, filters)).toEqual([crimes[2]]);
	});

	it("should return an empty array when no crimes match", () => {
		const filters = [{ id: "category", value: "shoplifting" }];

		expect(filterCrimes(crimes, filters)).toEqual([]);
	});

	it("should return an empty array when there are no crimes", () => {
		const filters = [{ id: "category", value: "robbery" }];

		expect(filterCrimes([], filters)).toEqual([]);
	});
});
