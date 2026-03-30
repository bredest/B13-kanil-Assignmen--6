import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0f172a] text-gray-400 pt-20 pb-10">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 lg:col-span-2">
                        <h3 className="text-2xl font-bold text-white mb-4">DigiTools</h3>
                        <p className="text-sm leading-relaxed mb-6 max-w-sm">
                            Premium digital tools for creators, professionals, and businesses.
                            Build smarter with our library of curated assets.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Product</h4>
                        <ul className="space-y-4">
                            {['Features', 'Pricing', 'Templates', 'Integrations'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-4">
                            {['About', 'Blog', 'Careers', 'Press'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Social Links</h4>
                        <div className="flex gap-3">
                            {['facebook', 'twitter', 'linkedin'].map((social) => (
                                <a key={social} href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-purple-500 hover:text-white group transition-colors duration-200">
                                    <span className="text-xs text-[#0f172a] group-hover:text-white font-bold uppercase">{social[0]}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <p>© 2026 DigiTools. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
