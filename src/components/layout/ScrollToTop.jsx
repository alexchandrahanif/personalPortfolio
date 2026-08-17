import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (hash) {
			requestAnimationFrame(() => {
				document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
			});
			return;
		}

		window.scrollTo({ top: 0, behavior: 'auto' });
	}, [pathname, hash]);

	return null;
};

export default ScrollToTop;
