const CRIME_API_URL = "https://data.police.uk/api/crimes-street/all-crime";

export type CrimeWithPostcode = Crime & {
	postcode: string;
};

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

export const fetchCrimeStreetData = async (
	month: string,
	latitude: number,
	longitude: number,
	{ signal }: { signal?: AbortSignal },
): Promise<Crime[]> => {
	const params = new URLSearchParams({
		date: month,
		lat: String(latitude),
		lng: String(longitude),
	});

	const res = await fetch(`${CRIME_API_URL}?${params}`, {
		signal,
	});

	if (res.status === 404) {
		throw new Error(
			`Crime data is unavailable for ${month}. Please try an earlier month.`,
		);
	}

	if (!res.ok) {
		throw new Error(`Unable to fetch crime data for ${month}.`);
	}

	return res.json();
};
