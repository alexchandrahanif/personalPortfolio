import { ArrowRight, Check, Code2, Gauge, Globe2, LayoutDashboard, LifeBuoy, PlugZap, ServerCog, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const serviceIcons = [Globe2, Sparkles, LayoutDashboard, ServerCog, PlugZap, LifeBuoy];

const content = {
	en: {
		badge: 'Web Development Services', title: 'Digital solutions built for', accent: 'real business needs.',
		intro: 'I help businesses and individuals build professional websites, scalable APIs, internal dashboards, and custom web applications—from planning to deployment.',
		discuss: 'Discuss via WhatsApp', works: 'View selected works', help: 'What I can help with', servicesTitle: 'Services tailored to your goals',
		services: [
			['Company Profile Website', 'A professional, responsive website that builds trust and clearly presents your business.', ['Responsive design', 'SEO-ready structure', 'Contact integration']],
			['Landing Page', 'A focused, high-converting page for products, campaigns, events, or new services.', ['Clear conversion flow', 'Fast loading', 'Analytics-ready']],
			['Custom Web Application', 'A tailored dashboard or internal system designed around your operational workflow.', ['Role-based access', 'Business dashboards', 'Custom workflows']],
			['Backend & REST API', 'Reliable backend services and APIs for web, mobile, and third-party applications.', ['API architecture', 'Database design', 'Authentication']],
			['System Integration', 'Connect your application with payment, accounting, logistics, or other external services.', ['Third-party APIs', 'Data synchronization', 'Webhook processing']],
			['Maintenance & Improvement', 'Technical support for existing websites, including bug fixes and feature improvements.', ['Bug fixing', 'Performance review', 'Feature development']],
		],
		processLabel: 'How it works', processTitle: 'A clear process from idea to launch',
		process: [['Consultation', 'We discuss your goals, users, scope, and priorities.'], ['Planning', 'I translate the requirements into a clear technical plan.'], ['Development', 'The solution is built iteratively with regular progress updates.'], ['Review & Testing', 'We verify functionality, responsiveness, and reliability.'], ['Launch', 'The product is deployed and prepared for real users.'], ['Support', 'Maintenance and future improvements remain available.']],
		faqTitle: 'Frequently asked questions', faqIntro: 'Need something specific? Send me a short overview and I will help determine the best approach.',
		faqs: [['Can you work with an existing website?', 'Yes. I can review an existing codebase, fix issues, improve performance, or add new features.'], ['Do you provide hosting and domain setup?', 'I can help prepare deployment, domain connection, SSL, and hosting configuration based on the selected platform.'], ['How is project pricing determined?', 'Pricing depends on scope, complexity, integrations, timeline, and maintenance requirements. The initial consultation helps define it clearly.'], ['Can you build only the backend or API?', 'Yes. Services can cover backend development, database architecture, API integration, or a complete fullstack solution.']],
		ctaTitle: 'Ready to discuss your idea?', ctaText: 'Tell me what you want to build, the problem you want to solve, and your expected timeline.', ctaButton: 'Chat on WhatsApp',
	},
	id: {
		badge: 'Layanan Pengembangan Website', title: 'Solusi digital untuk', accent: 'kebutuhan bisnis nyata.',
		intro: 'Saya membantu bisnis dan individu membangun website profesional, API scalable, dashboard internal, serta aplikasi web khusus—mulai dari perencanaan hingga deployment.',
		discuss: 'Diskusi melalui WhatsApp', works: 'Lihat pilihan project', help: 'Yang dapat saya bantu', servicesTitle: 'Layanan yang disesuaikan dengan tujuan Anda',
		services: [
			['Website Company Profile', 'Website profesional dan responsif untuk membangun kepercayaan serta memperkenalkan bisnis Anda dengan jelas.', ['Desain responsif', 'Struktur SEO-ready', 'Integrasi kontak']],
			['Landing Page', 'Halaman yang fokus pada konversi untuk produk, campaign, event, atau layanan baru.', ['Alur konversi jelas', 'Loading cepat', 'Siap analytics']],
			['Aplikasi Web Custom', 'Dashboard atau sistem internal yang disesuaikan dengan alur operasional bisnis Anda.', ['Akses berbasis role', 'Dashboard bisnis', 'Alur kerja custom']],
			['Backend & REST API', 'Layanan backend dan API yang andal untuk aplikasi web, mobile, dan pihak ketiga.', ['Arsitektur API', 'Desain database', 'Autentikasi']],
			['Integrasi Sistem', 'Menghubungkan aplikasi dengan layanan pembayaran, akuntansi, logistik, atau sistem eksternal lainnya.', ['API pihak ketiga', 'Sinkronisasi data', 'Pemrosesan webhook']],
			['Maintenance & Improvement', 'Dukungan teknis untuk website yang sudah ada, termasuk perbaikan bug dan pengembangan fitur.', ['Perbaikan bug', 'Review performa', 'Pengembangan fitur']],
		],
		processLabel: 'Cara kerja', processTitle: 'Proses yang jelas dari ide hingga peluncuran',
		process: [['Konsultasi', 'Kita mendiskusikan tujuan, pengguna, ruang lingkup, dan prioritas Anda.'], ['Perencanaan', 'Kebutuhan diterjemahkan menjadi rencana teknis yang jelas.'], ['Pengembangan', 'Solusi dibangun secara bertahap dengan update progres rutin.'], ['Review & Testing', 'Kita memverifikasi fungsi, responsivitas, dan keandalan sistem.'], ['Peluncuran', 'Produk di-deploy dan dipersiapkan untuk pengguna nyata.'], ['Dukungan', 'Maintenance dan pengembangan lanjutan tetap tersedia.']],
		faqTitle: 'Pertanyaan yang sering diajukan', faqIntro: 'Memiliki kebutuhan khusus? Kirimkan gambaran singkat dan saya akan membantu menentukan pendekatan terbaik.',
		faqs: [['Apakah bisa mengerjakan website yang sudah ada?', 'Bisa. Saya dapat meninjau codebase, memperbaiki masalah, meningkatkan performa, atau menambahkan fitur baru.'], ['Apakah menyediakan setup hosting dan domain?', 'Saya dapat membantu deployment, koneksi domain, SSL, dan konfigurasi hosting sesuai platform yang dipilih.'], ['Bagaimana harga project ditentukan?', 'Harga bergantung pada ruang lingkup, kompleksitas, integrasi, timeline, dan kebutuhan maintenance. Konsultasi awal membantu menentukannya dengan jelas.'], ['Apakah bisa membuat backend atau API saja?', 'Bisa. Layanan dapat mencakup backend, arsitektur database, integrasi API, atau solusi fullstack lengkap.']],
		ctaTitle: 'Siap mendiskusikan ide Anda?', ctaText: 'Ceritakan apa yang ingin Anda bangun, masalah yang ingin diselesaikan, dan target waktu yang diharapkan.', ctaButton: 'Chat melalui WhatsApp',
	},
};

const Services = () => {
	const { language } = useLanguage();
	const copy = content[language];
	const whatsappMessage = encodeURIComponent(language === 'en' ? 'Hi Alex, I found your portfolio at alexchandrahanif.id and would like to discuss a website or software project. Here is a brief overview of what I need: ' : 'Hi Alex, saya melihat portfolio kamu di alexchandrahanif.id dan ingin berdiskusi mengenai pembuatan website atau software. Berikut gambaran singkat kebutuhan saya: ');
	const whatsappUrl = `https://wa.me/6282388197372?text=${whatsappMessage}`;

	return (
		<main className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text pt-28 pb-20">
			<section className="container mx-auto px-6 md:px-12 py-12 md:py-20"><div className="max-w-4xl"><div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary font-bold text-sm mb-6"><Code2 size={16} /> {copy.badge}</div><h1 className="text-4xl md:text-7xl font-bold leading-[1.08]">{copy.title} <span className="text-primary">{copy.accent}</span></h1><p className="mt-7 text-lg md:text-xl text-secondary dark:text-slate-400 leading-relaxed max-w-3xl">{copy.intro}</p><div className="mt-9 flex flex-wrap gap-4"><a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20">{copy.discuss} <ArrowRight size={18} /></a><Link to="/#work" className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3.5 rounded-xl font-bold hover:border-primary">{copy.works}</Link></div></div></section>
			<section className="container mx-auto px-6 md:px-12 py-16"><div className="mb-10"><p className="text-primary font-bold mb-3">{copy.help}</p><h2 className="text-3xl md:text-5xl font-bold">{copy.servicesTitle}</h2></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{copy.services.map(([title, description, features], index) => { const Icon = serviceIcons[index]; return <article key={title} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-7 hover:border-primary/50 hover:shadow-premium transition-all"><div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6"><Icon size={28} /></div><h3 className="text-xl font-bold mb-3">{title}</h3><p className="text-secondary dark:text-slate-400 leading-relaxed mb-6">{description}</p><ul className="space-y-2">{features.map((feature) => <li key={feature} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><Check size={16} className="text-primary" />{feature}</li>)}</ul></article>; })}</div></section>
			<section className="mt-12 bg-slate-900 text-white py-20"><div className="container mx-auto px-6 md:px-12"><div className="max-w-2xl mb-12"><p className="text-blue-400 font-bold mb-3">{copy.processLabel}</p><h2 className="text-3xl md:text-5xl font-bold">{copy.processTitle}</h2></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-700 border border-slate-700 rounded-3xl overflow-hidden">{copy.process.map(([title, description], index) => <div key={title} className="bg-slate-900 p-7 md:p-8"><span className="text-primary font-bold text-sm">{String(index + 1).padStart(2, '0')}</span><h3 className="text-xl font-bold mt-4 mb-3">{title}</h3><p className="text-slate-400 leading-relaxed">{description}</p></div>)}</div></div></section>
			<section className="container mx-auto px-6 md:px-12 py-20 grid lg:grid-cols-[0.7fr_1.3fr] gap-12"><div><div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5"><Gauge size={28} /></div><h2 className="text-3xl md:text-4xl font-bold mb-4">{copy.faqTitle}</h2><p className="text-secondary dark:text-slate-400 leading-relaxed">{copy.faqIntro}</p></div><div className="space-y-4">{copy.faqs.map(([question, answer]) => <details key={question} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6"><summary className="cursor-pointer list-none font-bold flex justify-between gap-4">{question}<span className="text-primary group-open:rotate-45 transition-transform text-xl">+</span></summary><p className="mt-4 text-secondary dark:text-slate-400 leading-relaxed">{answer}</p></details>)}</div></section>
			<section className="container mx-auto px-6 md:px-12"><div className="rounded-3xl bg-gradient-to-br from-primary to-blue-700 text-white p-8 md:p-14 text-center"><h2 className="text-3xl md:text-5xl font-bold">{copy.ctaTitle}</h2><p className="mt-4 text-blue-100 max-w-2xl mx-auto leading-relaxed">{copy.ctaText}</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white text-primary px-7 py-4 rounded-xl font-bold shadow-xl">{copy.ctaButton} <ArrowRight size={18} /></a></div></section>
		</main>
	);
};

export default Services;
