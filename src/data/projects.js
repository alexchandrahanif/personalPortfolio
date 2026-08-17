import { berandacfi, berandacmn, berandacprint, logincfi, logincmn } from '../assets';

const projects = [
	{
		slug: 'printhink-ecosystem',
		title: 'Printhink Ecosystem',
		type: 'Enterprise ERP',
		category: 'Fullstack',
		description:
			'An integrated ERP ecosystem that connects operational workflows with automated financial reporting.',
		overview:
			'I contributed to an enterprise platform that centralizes operational data, order processing, and financial workflows for a printing business ecosystem. The system integrates internal processes with Mekari Jurnal to reduce repetitive administrative work.',
		role: 'Backend & Integration Developer',
		status: 'Professional Project',
		confidential: true,
		link: 'http://sistem.printhink.id',
		tags: ['Node.js', 'PostgreSQL', 'REST API', 'Mekari Jurnal API'],
		highlights: [
			'Designed backend services for operational and financial workflows.',
			'Integrated accounting processes with the Mekari Jurnal API.',
			'Built maintainable APIs for multiple business modules.',
			'Improved consistency between operational and accounting data.',
		],
		challenges: [
			'Synchronizing data between internal workflows and an external accounting platform.',
			'Keeping complex financial transactions reliable and traceable.',
		],
		gallery: [berandacprint],
		id: {
			title: 'Ekosistem Printhink', status: 'Project Profesional',
			description: 'Ekosistem ERP terintegrasi yang menghubungkan alur operasional dengan pelaporan keuangan otomatis.',
			overview: 'Saya berkontribusi pada platform enterprise yang memusatkan data operasional, pemrosesan pesanan, dan alur keuangan untuk ekosistem bisnis percetakan. Sistem ini mengintegrasikan proses internal dengan Mekari Jurnal untuk mengurangi pekerjaan administratif berulang.',
			role: 'Backend & Integration Developer',
			highlights: ['Merancang layanan backend untuk alur operasional dan keuangan.', 'Mengintegrasikan proses akuntansi dengan API Mekari Jurnal.', 'Membangun API yang mudah dipelihara untuk berbagai modul bisnis.', 'Meningkatkan konsistensi data operasional dan akuntansi.'],
			challenges: ['Menyinkronkan data antara alur internal dan platform akuntansi eksternal.', 'Menjaga transaksi keuangan kompleks tetap andal dan dapat ditelusuri.'],
		},
	},
	{
		slug: 'citra-factory-management',
		title: 'Citra Factory Management',
		type: 'Warehouse & WMS',
		category: 'Backend',
		description:
			'Warehouse and factory management software for procurement, inventory, and machine monitoring.',
		overview:
			'A factory management platform designed to support vendor procurement, inventory visibility, production operations, and printing machine health monitoring in one connected system.',
		role: 'Backend Developer',
		status: 'Professional Project',
		confidential: true,
		link: null,
		tags: ['Fastify', 'PostgreSQL', 'Redis', 'WhatsApp API'],
		highlights: [
			'Developed APIs for warehouse, procurement, and production workflows.',
			'Implemented event-based notifications through WhatsApp integration.',
			'Optimized data access for operational dashboards.',
			'Helped maintain a large API ecosystem across business modules.',
		],
		challenges: [
			'Handling interconnected workflows across procurement, warehouse, and production.',
			'Ensuring operational data remained accurate across multiple modules.',
		],
		gallery: [logincmn, berandacmn],
		id: {
			title: 'Manajemen Pabrik Citra', status: 'Project Profesional',
			description: 'Sistem manajemen gudang dan pabrik untuk procurement, inventory, serta monitoring mesin.',
			overview: 'Platform manajemen pabrik yang dirancang untuk mendukung procurement vendor, visibilitas inventory, operasional produksi, dan monitoring kondisi mesin cetak dalam satu sistem terhubung.',
			role: 'Backend Developer',
			highlights: ['Mengembangkan API untuk alur gudang, procurement, dan produksi.', 'Menerapkan notifikasi berbasis event melalui integrasi WhatsApp.', 'Mengoptimalkan akses data untuk dashboard operasional.', 'Membantu memelihara ekosistem API besar pada berbagai modul bisnis.'],
			challenges: ['Menangani alur yang saling terhubung antara procurement, gudang, dan produksi.', 'Menjaga akurasi data operasional pada berbagai modul.'],
		},
	},
	{
		slug: 'healthcare-digital-service',
		title: 'Healthcare Digital Service',
		type: 'Telemedicine',
		category: 'Fullstack',
		description:
			'A digital healthcare service with doctor access and medical laboratory integration.',
		overview:
			'A healthcare platform supporting digital medical services across web and mobile applications. The backend connects internal healthcare flows with Prodia laboratory services for a more seamless patient experience.',
		role: 'Lead Fullstack Developer',
		status: 'Professional Project',
		confidential: true,
		link: null,
		tags: ['React', 'React Native', 'Fastify', 'Prodia API'],
		highlights: [
			'Led end-to-end development for the getDoctor initiative.',
			'Integrated medical laboratory services through the Prodia API.',
			'Built shared workflows for web and mobile products.',
			'Maintained secure data exchange with third-party healthcare systems.',
		],
		challenges: [
			'Integrating sensitive healthcare workflows with external services.',
			'Maintaining consistent behavior across web and mobile applications.',
		],
		gallery: [logincfi, berandacfi],
		id: {
			title: 'Layanan Kesehatan Digital', status: 'Project Profesional',
			description: 'Layanan kesehatan digital dengan akses dokter dan integrasi laboratorium medis.',
			overview: 'Platform kesehatan yang mendukung layanan medis digital pada aplikasi web dan mobile. Backend menghubungkan alur internal dengan layanan laboratorium Prodia untuk pengalaman pasien yang lebih seamless.',
			role: 'Lead Fullstack Developer',
			highlights: ['Memimpin pengembangan end-to-end untuk inisiatif getDoctor.', 'Mengintegrasikan layanan laboratorium medis melalui API Prodia.', 'Membangun alur bersama untuk produk web dan mobile.', 'Menjaga pertukaran data yang aman dengan sistem kesehatan pihak ketiga.'],
			challenges: ['Mengintegrasikan alur layanan kesehatan sensitif dengan layanan eksternal.', 'Menjaga perilaku sistem konsisten pada aplikasi web dan mobile.'],
		},
	},
	{
		slug: 'coal-logistics-integration',
		title: 'Coal Logistics Integration',
		type: 'Transportation System',
		category: 'Fullstack',
		description:
			'A logistics integration that connects coal operations with railway transportation workflows.',
		overview:
			'A mission-critical integration project connecting PT Bukit Asam operational systems with PT KAI railway services. The solution supports coal transportation planning and improves coordination between logistics workflows.',
		role: 'Fullstack Developer',
		status: 'Professional Project',
		confidential: true,
		link: null,
		tags: ['Express.js', 'Angular', 'PostgreSQL', 'System Integration'],
		highlights: [
			'Developed APIs for logistics and order-management workflows.',
			'Connected internal services with PT KAI transportation systems.',
			'Contributed to Angular-based operational interfaces.',
			'Optimized database structures for mission-critical logistics data.',
		],
		challenges: [
			'Coordinating data across large enterprise systems.',
			'Maintaining reliability for operationally critical integrations.',
		],
		gallery: [],
		id: {
			title: 'Integrasi Logistik Batu Bara', status: 'Project Profesional',
			description: 'Integrasi logistik yang menghubungkan operasional batu bara dengan alur transportasi kereta api.',
			overview: 'Project integrasi mission-critical yang menghubungkan sistem operasional PT Bukit Asam dengan layanan kereta api PT KAI. Solusi ini mendukung perencanaan transportasi batu bara dan meningkatkan koordinasi alur logistik.',
			role: 'Fullstack Developer',
			highlights: ['Mengembangkan API untuk alur logistik dan manajemen pesanan.', 'Menghubungkan layanan internal dengan sistem transportasi PT KAI.', 'Berkontribusi pada antarmuka operasional berbasis Angular.', 'Mengoptimalkan struktur database untuk data logistik yang kritis.'],
			challenges: ['Mengoordinasikan data pada sistem enterprise berskala besar.', 'Menjaga keandalan integrasi yang penting bagi operasional.'],
		},
	},
];

export default projects;
