import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, LockKeyhole } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

const ProjectDetail = () => {
	const { projectSlug } = useParams();
	const { language, isEnglish } = useLanguage();
	const sourceProject = projects.find(({ slug }) => slug === projectSlug);
	const project = sourceProject ? { ...sourceProject, ...(sourceProject[language] || {}) } : null;

	if (!project) {
		return (
			<main className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center px-6 pt-24">
				<div className="max-w-xl text-center">
					<p className="text-primary font-bold mb-3">404</p>
					<h1 className="text-4xl font-bold text-light-text dark:text-white mb-4">{isEnglish ? 'Project not found' : 'Project tidak ditemukan'}</h1>
					<p className="text-secondary dark:text-slate-400 mb-8">{isEnglish ? 'The project may have been moved or is not publicly available.' : 'Project mungkin telah dipindahkan atau tidak tersedia untuk publik.'}</p>
					<Link to="/#work" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold">
						<ArrowLeft size={18} /> {isEnglish ? 'Back to projects' : 'Kembali ke project'}
					</Link>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text pt-28 pb-20">
			<section className="container mx-auto px-6 md:px-12">
				<Link to="/#work" className="inline-flex items-center gap-2 text-secondary hover:text-primary dark:text-slate-400 transition-colors mb-10">
					<ArrowLeft size={18} /> {isEnglish ? 'Back to selected works' : 'Kembali ke pilihan project'}
				</Link>

				<div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-10 items-start">
					<div>
						<div className="flex flex-wrap gap-3 mb-5">
							<span className="px-3 py-1 rounded-full text-xs font-bold text-primary bg-primary/10 border border-primary/20">{project.type}</span>
							<span className="px-3 py-1 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">{project.status}</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">{project.title}</h1>
						<p className="text-lg md:text-xl text-secondary dark:text-slate-400 leading-relaxed max-w-3xl">{project.overview}</p>
					</div>

					<aside className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
						<p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">{isEnglish ? 'My role' : 'Peran saya'}</p>
						<p className="font-bold text-lg mb-6">{project.role}</p>
						<p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3">{isEnglish ? 'Technology' : 'Teknologi'}</p>
						<div className="flex flex-wrap gap-2">
							{project.tags.map((tag) => <span key={tag} className="px-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{tag}</span>)}
						</div>
						{project.link && (
							<a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-primary font-bold text-sm">
								{isEnglish ? 'Visit project' : 'Kunjungi project'} <ExternalLink size={16} />
							</a>
						)}
					</aside>
				</div>
			</section>

			{project.gallery.length > 0 && (
				<section className="container mx-auto px-6 md:px-12 mt-16">
					<div className={`grid gap-6 ${project.gallery.length > 1 ? 'lg:grid-cols-2' : ''}`}>
						{project.gallery.map((image, index) => (
							<div key={image} className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
								<img src={image} alt={`${project.title} interface ${index + 1}`} className="w-full aspect-video object-cover object-top" />
							</div>
						))}
					</div>
				</section>
			)}

			<section className="container mx-auto px-6 md:px-12 mt-16 grid md:grid-cols-2 gap-8">
				<div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-7 md:p-9">
					<h2 className="text-2xl font-bold mb-6">{isEnglish ? 'Key contributions' : 'Kontribusi utama'}</h2>
					<ul className="space-y-4">
						{project.highlights.map((item) => (
							<li key={item} className="flex gap-3 text-secondary dark:text-slate-400 leading-relaxed"><CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />{item}</li>
						))}
					</ul>
				</div>
				<div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-7 md:p-9">
					<h2 className="text-2xl font-bold mb-6">{isEnglish ? 'Technical challenges' : 'Tantangan teknis'}</h2>
					<ul className="space-y-4 text-slate-300">
						{project.challenges.map((item) => <li key={item} className="pl-5 relative leading-relaxed before:absolute before:left-0 before:top-2.5 before:w-2 before:h-2 before:bg-primary before:rounded-full">{item}</li>)}
					</ul>
				</div>
			</section>

			{project.confidential && (
				<section className="container mx-auto px-6 md:px-12 mt-8">
					<div className="flex gap-4 p-6 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-900 dark:text-amber-200">
						<LockKeyhole className="shrink-0" size={22} />
						<p className="text-sm leading-relaxed"><strong>{isEnglish ? 'Confidentiality notice:' : 'Pemberitahuan kerahasiaan:'}</strong> {isEnglish ? 'Some implementation details, business data, and screenshots are intentionally omitted because this is a professional project.' : 'Sebagian detail implementasi, data bisnis, dan screenshot sengaja tidak ditampilkan karena ini merupakan project profesional.'}</p>
					</div>
				</section>
			)}

			<section className="container mx-auto px-6 md:px-12 mt-16">
				<div className="rounded-3xl bg-gradient-to-br from-primary to-blue-700 text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
					<div><p className="text-blue-100 font-bold mb-2">{isEnglish ? 'Have a similar project?' : 'Memiliki project serupa?'}</p><h2 className="text-3xl md:text-4xl font-bold">{isEnglish ? 'Let’s build a reliable solution.' : 'Mari bangun solusi yang andal.'}</h2></div>
					<Link to="/services" className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3.5 rounded-xl font-bold shadow-lg">{isEnglish ? 'Explore services' : 'Lihat layanan'} <ArrowRight size={18} /></Link>
				</div>
			</section>
		</main>
	);
};

export default ProjectDetail;
