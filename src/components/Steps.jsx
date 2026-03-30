import React from 'react';

const stepsData = [
    {
        step: '1',
        title: 'Create Account',
        description: 'Sign up for a free account to access our curated library of premium tools.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        step: '2',
        title: 'Choose Products',
        description: 'Browse our diverse library and add the best tools to your cart.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
    },
    {
        step: '3',
        title: 'Start Creating',
        description: 'Download and launch your tools to build fast and creatively.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
];

const Steps = () => {
    return (
        <section id="steps" className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-[40px] font-extrabold text-gray-900 mb-4">
                        Get Started In 3 Steps
                    </h2>
                    <p className="text-gray-500 max-w-lg mx-auto text-base">
                        Start your journey in creating digital products without hassle.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {stepsData.map((item, idx) => (
                        <div key={idx} className="relative bg-white rounded-2xl p-8 pt-12 shadow-sm border border-gray-100 text-center hover:shadow-md transition-all duration-300">
                            {/* Step Number Badge */}
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold shadow-md ring-4 ring-gray-50">
                                {item.step}
                            </div>

                            {/* Icon */}
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 outline-4 outline-purple-50/50">
                                {item.icon}
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Steps;
