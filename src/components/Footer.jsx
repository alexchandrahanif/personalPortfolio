/** @format */

import { Copyright } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
	// Mengambil tahun saat ini secara dinamis
	const currentYear = new Date().getFullYear();
	const { isEnglish } = useLanguage();

	return (
		<footer className="w-full bg-slate-50 dark:bg-dark-bg border-t border-slate-100 dark:border-slate-800 py-8 transition-colors duration-300">
			<div className="container mx-auto px-6 flex flex-col items-center justify-center gap-3">
				{/* Copyright Section */}
				<div className="flex items-center gap-2 text-secondary dark:text-slate-400">
					<Copyright
						size={16}
						className="text-primary"
					/>
					<p className="text-sm md:text-base font-medium font-inter">
						{currentYear} |{' '}
						<span className="text-light-text dark:text-white">
							Alex Chandra Hanif
						</span>
					</p>
				</div>

				{/* Tech Credits */}
				<p className="text-xs md:text-sm text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
					{isEnglish ? 'Designed and coded with' : 'Didesain dan dikembangkan dengan'}
					<span className="text-red-500 animate-pulse text-lg">❤️</span>
					{isEnglish ? 'by Alex Chandra Hanif' : 'oleh Alex Chandra Hanif'}
				</p>

				{/* Floating Indicator (Optional decoration) */}
				<div className="mt-4 w-12 h-1 bg-primary/20 rounded-full overflow-hidden">
					<div className="w-1/2 h-full bg-primary animate-[move_2s_linear_infinite]"></div>
				</div>
			</div>

		</footer>
	);
};

export default Footer;
