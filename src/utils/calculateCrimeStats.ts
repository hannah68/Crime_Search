export type Crime = {
	id: number;
	category: string;
	month: string;
	persistent_id: string;
	location: {
		latitude: string;
		longitude: string;
		street: {
			id: number;
			name: string;
		};
	};
	outcome_status: {
		category: string;
		date: string;
	} | null;
};

export const calculateCrimeStats = (crimes: Crime[]) => {
	const categoryCounts: Record<string, number> = {};
	const outcomeCounts: Record<string, number> = {};

	for (const crime of crimes) {
		const category = crime.category;
		const outcome = crime.outcome_status?.category ?? "No outcome recorded";

		categoryCounts[category] = (categoryCounts[category] ?? 0) + 1;

		outcomeCounts[outcome] = (outcomeCounts[outcome] ?? 0) + 1;
	}

	return {
		totalCrimes: crimes.length,
		categoryCounts,
		outcomeCounts,
	};
};
