const API_URL = "http://api.getthedata.com/postcode";

export const fetchPostcodeData = async (
	postcode: string,
	{ signal }: { signal?: AbortSignal },
) => {
	const res = await fetch(`${API_URL}/${encodeURIComponent(postcode)}`, {
		signal,
	});
	if (!res.ok) {
		throw new Error(`Failed to fetch data for postcode: ${postcode}`);
	}
	const data = await res.json();
	return data;
};
