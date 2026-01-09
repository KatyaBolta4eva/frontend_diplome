// export const getLastPageFromLink = (links) => {
// 	const result = links.match(/_page=(\d{1,4})&_limit=\d{1,3}>; rel="last"/);

// 	return result ? Number(result[1]) : 1;
// };


export const getLastPageFromLink = (linkHeader) => {
	if (!linkHeader) return 1;

	console.log('Parsing link header:', linkHeader); // для отладки

	try {
		const links = linkHeader.split(', ');
		let lastPage = 1;

		// Проверяем все ссылки
		for (const link of links) {
			// Извлекаем URL
			const urlMatch = link.match(/<([^>]+)>/);
			if (!urlMatch) continue;

			const url = urlMatch[1];

			// Извлекаем номер страницы
			const pageMatch = url.match(/[?&]_page=(\d+)/);
			if (!pageMatch) continue;

			const pageNum = parseInt(pageMatch[1]);

			// Обновляем lastPage если нашли большую страницу
			if (pageNum > lastPage) {
				lastPage = pageNum;
			}

			// Если это ссылка на последнюю страницу, сразу возвращаем
			if (link.includes('rel="last"')) {
				console.log('Found explicit last page:', pageNum);
				return pageNum;
			}
		}

		console.log('Determined last page as:', lastPage);
		return lastPage;

	} catch (error) {
		console.error('Error parsing link header:', error);
		return 1;
	}
};
