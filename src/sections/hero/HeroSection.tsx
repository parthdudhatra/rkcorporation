import { Link } from 'react-router-dom';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';

const HeroSection = () => {
    return (
        <section className="relative min-h-[85vh] flex items-center bg-gray-50 overflow-hidden">
            {/* Background Image / Pattern Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-white to-white/70 sm:from-white/90" />
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://rkcorporation.co/wp-content/uploads/2024/11/Rectangle-4240.png')", opacity: 0.1 }}
                />
            </div>

            <Container className="relative z-10 w-full">
                <div className="max-w-2xl py-12 lg:py-24">
                    <h1 className="text-4xl md:text-5xl lg:text-[-64px] font-heading font-extrabold text-dark leading-tight mb-6">
                        RK Corporation: The Cornerstone of Modern Infrastructure.
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl">
                        Delivering durable, reliable, and innovative solutions for construction, landscaping, and infrastructure development with unmatched quality and expertise.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button as={Link} to="/about-us" variant="primary" className="text-lg px-8 py-3 w-full sm:w-auto">
                            Find out more
                        </Button>
                        <Button as={Link} to="/contact-us" variant="secondary" className="text-lg px-8 py-3 w-full sm:w-auto">
                            Contact us
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default HeroSection;
