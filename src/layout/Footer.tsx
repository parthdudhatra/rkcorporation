import type { FormEvent } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
    };

    return (
        <footer className="bg-dark text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    <div className="space-y-4">
                        <img
                            src="https://rkcorporation.co/wp-content/uploads/2024/11/Group-1-1.png"
                            className="h-12 bg-white px-2 py-1 rounded"
                            alt="RK Logo"
                        />
                        <p className="text-gray-300 text-sm mt-4">
                            RK Corporation is committed to delivering excellence in construction, infrastructure, and engineering solutions pan-India.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-heading font-bold mb-6 text-primary">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about-us" className="text-gray-300 hover:text-primary transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-primary transition-colors text-sm">Services</Link></li>
                            <li><Link to="/projects" className="text-gray-300 hover:text-primary transition-colors text-sm">Projects</Link></li>
                            <li><Link to="/gallery" className="text-gray-300 hover:text-primary transition-colors text-sm">Gallery</Link></li>
                            <li><Link to="/contact-us" className="text-gray-300 hover:text-primary transition-colors text-sm">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-heading font-bold mb-6 text-primary">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-300">
                                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                                <span>Rajkot, Gujarat, India</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300">
                                <Phone className="text-primary shrink-0" size={18} />
                                <span>+91 12345 67890</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300">
                                <Mail className="text-primary shrink-0" size={18} />
                                <span>info@rkcorporation.co</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-heading font-bold mb-6 text-primary">Newsletter</h3>
                        <p className="text-gray-300 text-sm mb-4">Subscribe to our newsletter for updates & insights.</p>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded focus:outline-none focus:border-primary w-full"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2 rounded transition-colors w-full"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} RK Corporation. All Rights Reserved.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
