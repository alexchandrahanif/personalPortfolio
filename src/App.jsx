import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/layout/ScrollToTop';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';

function App() {
	return (
		<LanguageProvider>
			<BrowserRouter>
				<ScrollToTop />
				<div className="flex flex-col w-full min-h-screen">
					<Navbar />
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/projects/:projectSlug" element={<ProjectDetail />} />
						<Route path="/services" element={<Services />} />
						<Route path="*" element={<ProjectDetail />} />
					</Routes>
					<Footer />
				</div>
			</BrowserRouter>
		</LanguageProvider>
	);
}

export default App;
