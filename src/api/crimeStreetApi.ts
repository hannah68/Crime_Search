const CRIME_API_URL = "https://data.police.uk/api/crimes-street/all-crime";

export const fetchCrimeStreetData = async (
	month: string,
	latitude: number,
	longitude: number,
	{ signal }: { signal?: AbortSignal },
) => {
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
