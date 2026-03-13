import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Container from '../../components/ui/Container';
import SectionTitle from '../../components/ui/SectionTitle';
import ProjectCard from './ProjectCard';
import type { ProjectType } from './ProjectCard';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const projects: ProjectType[] = [
    {
        id: '1',
        title: 'Veraval Drainage System',
        category: 'Storm Drain Construction',
        location: 'Veraval',
        image: 'https://rkcorporation.co/wp-content/uploads/2025/04/Manhole-Excavation.webp',
    },
    {
        id: '2',
        title: 'Junagadh Retaining Wall',
        category: 'Retaining Walls',
        location: 'Junagadh',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/contrasting-outdoor-textures-1024x683.jpg',
    },
    {
        id: '3',
        title: 'Rajkot Highway RCC',
        category: 'RCC road',
        location: 'Rajkot',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/forest-road-1024x684.jpg',
    },
    {
        id: '4',
        title: 'Dhoraji Green Park',
        category: 'Green space',
        location: 'Dhoraji',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/analog-city-landscape-with-buildings-daylight-1024x683.jpg',
    },
];

const ProjectsSection = () => {
    return (
        <section className="py-24 bg-white">
            <Container>
                <SectionTitle
                    title="Our Projects"
                    subtitle="Intelligent ground engineering solutions executed pan-India"
                    align="center"
                />

                <div className="mt-12">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="pb-16"
                    >
                        {projects.map((project) => (
                            <SwiperSlide key={project.id}>
                                <ProjectCard project={project} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </Container>
        </section>
    );
};

export default ProjectsSection;
