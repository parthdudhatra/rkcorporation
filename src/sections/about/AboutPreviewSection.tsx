import { Link } from 'react-router-dom';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import SectionTitle from '../../components/ui/SectionTitle';

const AboutPreviewSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <Container>
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
                            <img
                                src="https://rkcorporation.co/wp-content/uploads/2024/12/heavy-machines-construction-workers-working-building.jpg"
                                alt="Construction site"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        {/* Design Element */}
                        <div className="absolute -bottom-8 -left-8 w-48 h-64 bg-primary/10 object-cover z-0 hidden md:block">
                            <img
                                src="https://rkcorporation.co/wp-content/uploads/2024/11/Rectangle-4240.png"
                                className="w-full h-full object-cover opacity-30"
                                alt="Pattern"
                            />
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2">
                        <SectionTitle
                            title="Creating Strong Foundations for Lasting Infrastructure."
                            subtitle="Laying the Foundation for India's Glorious Future"
                        />

                        <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                            We specialize in comprehensive construction services, including gabion structures,
                            RCC roads, retaining walls, green space development, and storm drain construction.
                            With expertise in steel shade fabrication, overhead water tanks, and paver block roads,
                            we deliver quality and precision for commercial, residential, and public infrastructure projects across India.
                        </p>

                        <Button as={Link} to="/services" variant="primary">
                            Find out more
                        </Button>
                    </div>

                </div>
            </Container>
        </section>
    );
};

export default AboutPreviewSection;
