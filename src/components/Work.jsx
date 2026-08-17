/** @format */

import { motion } from 'framer-motion';
import { ArrowRight, BriefcaseBusiness, Code2, Database, Globe, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

const projectIcons = {
	'Enterprise ERP': Database,
	'Warehouse & WMS': Terminal,
	Telemedicine: Globe,
	'Transportation System': Code2,
};

const Work = () => {
	const { language, isEnglish } = useLanguage();
	return (
		<section
			id="work"
			className="w-full py-24 bg-white dark:bg-dark-bg transition-colors duration-300">
			<div className="container mx-auto px-6 md:px-12">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
					<div className="max-w-2xl">
						<div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary font-bold text-sm mb-4">
							{isEnglish ? 'Portfolio' : 'Portofolio'}
						</div>
						<h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text">
							{isEnglish ? 'Selected ' : 'Pilihan '}<span className="text-primary">{isEnglish ? 'Works' : 'Project'}</span>
						</h2>
						<p className="mt-4 text-secondary dark:text-slate-400 leading-relaxed">
							{isEnglish ? 'A selection of systems and integrations I have helped build. Some details are intentionally limited due to professional confidentiality.' : 'Pilihan sistem dan integrasi yang telah saya bantu kembangkan. Sebagian detail sengaja dibatasi untuk menjaga kerahasiaan profesional.'}
						</p>
					</div>
					<Link
						to="/services"
						className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors">
						<BriefcaseBusiness size={18} /> {isEnglish ? 'Explore my services' : 'Lihat layanan saya'}
					</Link>
				</div>

				<div className="grid md:grid-cols-2 gap-6 lg:gap-8">
					{projects.map((project, index) => {
						const Icon = projectIcons[project.type] || Code2;

						return (
							<motion.article
								key={project.slug}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{ delay: index * 0.08 }}
								className="group relative overflow-hidden bg-slate-50 dark:bg-slate-900/60 p-7 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:shadow-premium transition-all">
								<div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-sky-400 to-cyan-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
								<div className="flex items-start justify-between gap-4 mb-7">
									<div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
										<Icon className="text-primary" size={30} />
									</div>
									<span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
										{project[language]?.status || project.status}
									</span>
								</div>

								<p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{project.type}</p>
								<h3 className="text-xl md:text-2xl font-bold text-light-text dark:text-white mb-4 group-hover:text-primary transition-colors">
									{project[language]?.title || project.title}
								</h3>
								<p className="text-sm md:text-base text-secondary dark:text-slate-400 leading-relaxed min-h-[72px]">
									{project[language]?.description || project.description}
								</p>

								<div className="mt-7 flex flex-wrap gap-2">
									{project.tags.slice(0, 3).map((tag) => (
										<span key={tag} className="text-xs font-medium px-3 py-1 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 rounded-lg border border-slate-100 dark:border-slate-700">
											#{tag}
										</span>
									))}
								</div>

								<Link
									to={`/projects/${project.slug}`}
									aria-label={`${isEnglish ? 'View' : 'Lihat'} ${project.title}`}
									className="mt-8 inline-flex items-center gap-2 font-bold text-sm text-light-text dark:text-white group-hover:text-primary transition-colors">
									{isEnglish ? 'View case study' : 'Lihat detail project'} <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
								</Link>
							</motion.article>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default Work;
