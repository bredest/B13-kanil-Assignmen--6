import React from 'react';

const statsData = [
    { value: '50K+', label: 'Active Users' },
    { value: '200+', label: 'Premium Tools' },
    { value: '4.9', label: 'Rating' },
];

const Stats = () => {
    return (
        <section className="bg-purple-600 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-purple-400">
                    {statsData.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center w-full md:w-1/3 py-4 md:py-0"
                        >
                            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2">{stat.value}</h3>
                            <p className="text-sm md:text-base text-purple-100 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
