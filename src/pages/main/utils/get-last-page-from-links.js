export const getLastPageFromLink = (linkHeader) => {
	if (!linkHeader) return 1;

	try {
		const links = linkHeader.split(', ');
		let lastPage = 1;

		for (const link of links) {
			const urlMatch = link.match(/<([^>]+)>/);
			if (!urlMatch) continue;

			const url = urlMatch[1];

			const pageMatch = url.match(/[?&]_page=(\d+)/);
			if (!pageMatch) continue;

			const pageNum = parseInt(pageMatch[1]);

			if (pageNum > lastPage) {
				lastPage = pageNum;
			}

			if (link.includes('rel="last"')) {
				return pageNum;
			}
		}

		return lastPage;
	} catch (error) {
		return 1;
	}
};
