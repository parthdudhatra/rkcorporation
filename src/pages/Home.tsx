import HeroSection from '../sections/hero/HeroSection';
import AboutPreviewSection from '../sections/about/AboutPreviewSection';
import ServicesTabs from '../sections/services/ServicesTabs';
import ProjectsSection from '../sections/projects/ProjectsSection';

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutPreviewSection />
            <ServicesTabs />
            <ProjectsSection />
        </>
    );
};

export default Home;
