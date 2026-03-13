import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Projects from '../pages/Projects';
import Gallery from '../pages/Gallery';
import Contact from '../pages/Contact';

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about-us" element={<About />} />
                    <Route path="services" element={<Services />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="gallery" element={<Gallery />} />
                    <Route path="contact-us" element={<Contact />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;
