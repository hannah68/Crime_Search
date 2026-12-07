import { describe, it, expect } from "vitest";
import { calculateCrimeStats } from "./calculateCrimeStats";
import type { Crime } from "../api/crimeStreetApi";

const crimes: Crime[] = [
	{
		id: 1,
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
		category: "burglary",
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

describe("calculateCrimeStats", () => {
	it("should return the correct total number of crimes", () => {
		const result = calculateCrimeStats(crimes);

		expect(result.totalCrimes).toBe(3);
	});

	it("should count crimes by category", () => {
		const result = calculateCrimeStats(crimes);

		expect(result.categoryCounts).toEqual({
			burglary: 2,
			robbery: 1,
		});
	});

	it("should count crimes by outcome status", () => {
		const result = calculateCrimeStats(crimes);

		expect(result.outcomeCounts).toEqual({
			"Under investigation": 2,
			"No outcome recorded": 1,
		});
	});

	it("should handle crimes with null outcome status", () => {
		const result = calculateCrimeStats([crimes[1]]);

		expect(result.outcomeCounts).toEqual({
			"No outcome recorded": 1,
		});
	});

	it("should return zero total and empty counts for an empty array", () => {
		expect(calculateCrimeStats([])).toEqual({
			totalCrimes: 0,
			categoryCounts: {},
			outcomeCounts: {},
		});
	});

	it("should return correct counts for a single crime", () => {
		expect(calculateCrimeStats([crimes[0]])).toEqual({
			totalCrimes: 1,
			categoryCounts: {
				burglary: 1,
			},
			outcomeCounts: {
				"Under investigation": 1,
			},
		});
	});
});
