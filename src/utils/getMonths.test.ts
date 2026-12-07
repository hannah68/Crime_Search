import { describe, it, expect } from "vitest";
import { getMonths } from "./getMonths";

describe("getMonths", () => {
	it("should return an array of months between fromMonth and toMonth", () => {
		const fromMonth = "2023-01";
		const toMonth = "2023-03";
		const expectedMonths = ["2023-01", "2023-02", "2023-03"];
		expect(getMonths(fromMonth, toMonth)).toEqual(expectedMonths);
	});

	it("should return an empty array if fromMonth is after toMonth", () => {
		const fromMonth = "2023-04";
		const toMonth = "2023-03";
		expect(getMonths(fromMonth, toMonth)).toEqual([]);
	});

	it("should handle the same month for fromMonth and toMonth", () => {
		const fromMonth = "2023-05";
		const toMonth = "2023-05";
		const expectedMonths = ["2023-05"];
		expect(getMonths(fromMonth, toMonth)).toEqual(expectedMonths);
	});

	it("should handle year transitions correctly", () => {
		const fromMonth = "2023-11";
		const toMonth = "2024-02";
		const expectedMonths = ["2023-11", "2023-12", "2024-01", "2024-02"];
		expect(getMonths(fromMonth, toMonth)).toEqual(expectedMonths);
	});
});
