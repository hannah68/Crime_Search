import { useQueries } from "@tanstack/react-query";
import { fetchCrimeStreetData, type Crime } from "../api/crimeStreetApi";
import type { ResolvedPostcode } from "./usePostcodeQueries";

export const useCrimeQueries = (
	resolvedPostcodes: ResolvedPostcode,
	months: string[],
) => {
	const crimeQueries = useQueries({
		queries: resolvedPostcodes.flatMap((postcode) =>
			months.map((month) => ({
				queryKey: ["crimes", postcode.latitude, postcode.longitude, month],
				queryFn: ({ signal }) =>
					fetchCrimeStreetData(month, postcode.latitude, postcode.longitude, {
						signal,
					}),
				select: (data: Crime[]) =>
					data.map((crime) => ({
						...crime,
						postcode: postcode.postcode,
					})),
				staleTime: 1000 * 60 * 60 * 24,
				retry: false,
			})),
		),
	});

	const hasSuccessfulCrimeQuery = crimeQueries.some((query) => query.isSuccess);

	const crimeErrors = crimeQueries
		.filter((query) => query.isError)
		.map((query) => query.error.message);

	const crimes = crimeQueries.flatMap((query) => query.data ?? []);
	const isCrimeLoading = crimeQueries.some((query) => query.isPending);

	return {
		crimes,
		isCrimeLoading,
		crimeErrors: [...new Set(crimeErrors)],
		hasSuccessfulCrimeQuery,
	};
};
