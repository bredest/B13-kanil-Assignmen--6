import React from 'react';

const Banner = () => {
    return (
        <section className="bg-white py-10 md:py-16">
            <div className="max-w-[1100px] mx-auto px-8 md:px-12 lg:px-16">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                    {/* Text Content */}
                    <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-50 border border-purple-100 rounded-full text-sm font-semibold text-purple-600 mb-6">
                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                            New: AI-Powered Tools Available
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-gray-900 leading-[1.1] mb-4">
                            Supercharge Your<br />
                            Digital Workflow
                        </h1>
                        <p className="text-base text-gray-500 leading-relaxed max-w-xl mb-1">
                            Access premium AI tools, design assets, templates, and productivity
                            software—all in one place. Start creating faster today.
                        </p>
                        <p className="text-base text-gray-500 mb-5">Explore Products</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                            <a href="#products" className="btn bg-purple-600 hover:bg-purple-700 text-white border-none rounded-full px-7 shadow-md hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 text-sm font-semibold">
                                Explore Products
                            </a>
                            <button className="btn btn-outline border-gray-200 rounded-full px-7 text-purple-600 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700 transition-all duration-300 text-sm font-semibold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                                Watch Demo
                            </button>
                        </div>
                    </div>

                    {/* Banner Image */}
                    <div className="flex-1 flex justify-center">
                        <img
                            src="/assets/banner.png"
                            alt="Digital Tools Platform"
                            className="rounded-2xl max-w-full h-auto w-full md:w-[480px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
