import { useSearchParams } from "react-router";

export type CrimeSearchParams = {
	postcodes: string[];
	fromMonth: string;
	toMonth: string;
};

export const useCrimeSearchParams = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	const updateSearchParams = (crimeSearchParams: CrimeSearchParams) => {
		const { postcodes, fromMonth, toMonth } = crimeSearchParams;
		setSearchParams({
			postcodes: postcodes.join(","),
			fromMonth,
			toMonth,
		});
	};

	const getSearchParams = (): CrimeSearchParams | null => {
		const postcodesParam = searchParams.get("postcodes") || "";
		const fromMonthParam = searchParams.get("fromMonth") || "";
		const toMonthParam = searchParams.get("toMonth") || "";
		return {
			postcodes: postcodesParam
				.split(",")
				.map((p) => p.trim())
				.filter(Boolean),
			fromMonth: fromMonthParam,
			toMonth: toMonthParam,
		};
	};

	return { updateSearchParams, crimeSearchParams: getSearchParams() };
};
