import { useQueries } from "@tanstack/react-query";
import { fetchPostcodeData } from "../api/postcodeApi";

export const usePostcodeQueries = (postcodes: string[]) => {
	const postcodeQueries = useQueries({
		queries:
			postcodes.map((postcode) => ({
				queryKey: ["postcode", postcode],
				queryFn: ({ signal }) => fetchPostcodeData(postcode, { signal }),
				staleTime: 1000 * 60 * 60 * 24, // 24 hours
			})) || [],
	});

	const postcodeResults = postcodeQueries.map((query, index) => {
		const postcode = postcodes[index];

		if (query.isPending) {
			return {
				postcode,
				status: "loading" as const,
			};
		}

		if (query.isError) {
			return {
				postcode,
				status: "error" as const,
				error: query.error.message,
			};
		}

		if (query.data?.status !== "match" || !query.data?.data) {
			return {
				postcode,
				status: "error" as const,
				error: query.data?.error || "No data found for this postcode",
			};
		}

		return {
			postcode,
			status: "success" as const,
			latitude: query.data.data.latitude,
			longitude: query.data.data.longitude,
		};
	});

	const resolvedPostcodes = postcodeResults.filter(
		(result) => result.status === "success",
	);

	const failedPostcodes = postcodeResults
		.filter((result) => result.status === "error")
		.map((result) => result.postcode);

	const isPostcodeLoading = postcodeResults.some(
		(result) => result.status === "loading",
	);

	return {
		postcodeResults,
		resolvedPostcodes,
		failedPostcodes,
		isPostcodeLoading,
	};
};
