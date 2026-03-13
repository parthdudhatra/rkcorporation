import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';

interface Service {
    id: number;
    title: string;
    description: string;
    longDescription: string;
    image: string;
    slug: string;
}

const servicesData: Service[] = [
    {
        id: 1,
        title: 'Gabion Structures',
        description: 'Durable stone-filled wire cages for erosion control, soil stabilization, and landscaping.',
        longDescription: 'Durable stone-filled wire cages ideal for erosion control, soil stabilization, and landscaping. Perfect for retaining walls, slopes, and riverbanks, gabion structures blend strength, flexibility, and eco-friendliness, providing both structural integrity and aesthetic value to any environment.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/textured-background-gabion-rock-wall-with-wire-meshed-fence-1-1024x683.jpg',
        slug: 'gabion-structures'
    },
    {
        id: 2,
        title: 'RCC road',
        description: 'Long-lasting, weather-resistant concrete roads designed for heavy traffic and minimal maintenance.',
        longDescription: 'Reinforced Cement Concrete (RCC) roads are highly durable and weather-resistant, ideal for heavy traffic. They offer long-lasting performance with minimal maintenance, ensuring smooth surfaces, strength, and reliability for urban and rural transportation infrastructure projects.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/forest-road-1024x684.jpg',
        slug: 'rcc-road'
    },
    {
        id: 3,
        title: 'Building structures',
        description: 'Strong, durable buildings tailored for residential, commercial, and industrial needs.',
        longDescription: 'We specialize in constructing strong, durable building structures tailored to various needs. Combining modern engineering techniques and premium materials, our structures deliver safety, longevity, and efficiency for residential, commercial, and industrial applications.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/crane-building-construction-1024x683.jpg',
        slug: 'building-structures'
    },
    {
        id: 4,
        title: 'Steel Shades Fabrication',
        description: 'Custom steel shades providing robust protection for industrial, commercial, and residential purposes.',
        longDescription: 'Customized steel shades fabricated for industrial, commercial, and residential use. Known for their durability and versatility, these structures provide robust protection, require low maintenance, and are ideal for warehouses, parking spaces, workshops, and agricultural storage facilities.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/interior-new-warehouse-1024x683.jpg',
        slug: 'steel-shades-fabrication'
    },
    {
        id: 5,
        title: 'Overhead water storage Tanks',
        description: 'Reliable water storage solutions ensuring safety and long-term performance.',
        longDescription: 'Reliable, high-capacity overhead water storage tanks built for efficient water management. These tanks ensure safe, long-term water storage solutions for residential, commercial, and industrial needs while adhering to quality and durability standards.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/new-modern-water-tower-background-blue-sky-forest-methods-water-storage-irrigation-agricultural-crops-difficult-climatic-weather-conditions-barrel-with-water-1024x683.jpg',
        slug: 'overhead-water-storage-tanks'
    },
    {
        id: 6,
        title: 'Paver Block Road',
        description: 'Attractive, durable, and low-maintenance roads ideal for urban and rural pathways.',
        longDescription: 'Paver block roads provide an attractive, low-maintenance solution for urban and rural pathways. Designed for strength and versatility, they ensure smooth traffic flow, are easy to install, and offer excellent resistance to wear, tear, and heavy loads.',
        image: 'https://rkcorporation.co/wp-content/uploads/2024/12/architecture-shadows-day-city-1024x683.jpg',
        slug: 'paver-block-road'
    },
];

const ServicesTabs = () => {
    const [activeTab, setActiveTab] = useState<number>(servicesData[0].id);

    const activeService = servicesData.find((s) => s.id === activeTab) || servicesData[0];

    return (
        <section className="py-20 bg-gray-50">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                    <div>
                        <h5 className="text-primary font-bold uppercase tracking-wide mb-2 text-sm">From planning to completion, we handle every aspect.</h5>
                        <h2 className="text-4xl font-heading font-extrabold text-dark max-w-lg">Solutions for underground & infrastructure</h2>
                    </div>
                    <Button as={Link} to="/contact-us" variant="primary" className="mt-6 md:mt-0">
                        Contact us
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 bg-white shadow-xl rounded-xl overflow-hidden min-h-[600px]">
                    {/* Vertical Tabs */}
                    <div className="w-full lg:w-2/5 flex flex-col border-r border-gray-100 overflow-y-auto max-h-[600px] custom-scrollbar">
                        {servicesData.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => setActiveTab(service.id)}
                                className={`text-left p-6 border-b border-gray-100 transition-all ${activeTab === service.id
                                        ? 'bg-primary/5 border-l-4 border-l-primary'
                                        : 'hover:bg-gray-50 border-l-4 border-transparent'
                                    }`}
                            >
                                <h3 className={`text-lg font-bold font-heading mb-2 ${activeTab === service.id ? 'text-primary' : 'text-dark'}`}>
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="w-full lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="animate-fade-in relative">
                            <div className="aspect-[4/3] w-full mb-8 overflow-hidden rounded-xl shadow-lg">
                                <img
                                    src={activeService.image}
                                    alt={activeService.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <h3 className="text-3xl font-heading font-bold text-dark mb-4">{activeService.title}</h3>
                            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                                {activeService.longDescription}
                            </p>
                            <Link
                                to={`/services/${activeService.slug}`}
                                className="inline-flex items-center text-primary font-bold hover:underline gap-2"
                            >
                                Read More
                                <span className="text-xl">&rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default ServicesTabs;
