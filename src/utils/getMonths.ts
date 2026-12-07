export const getMonths = (fromMonth: string, toMonth: string): string[] => {
	const months: string[] = [];
	const current = new Date(`${fromMonth}-01`);
	const end = new Date(`${toMonth}-01`);

	while (current <= end) {
		months.push(current.toISOString().slice(0, 7));
		current.setUTCMonth(current.getUTCMonth() + 1);
	}

	return months;
};
