import React from 'react';

const CTA = () => {
    return (
        <section className="bg-purple-600 py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-[40px] font-extrabold text-white mb-4">
                    Ready To Transform Your Workflow?
                </h2>
                <p className="text-purple-100 max-w-2xl mx-auto text-base mb-10">
                    Join thousands of creators who use our library of digital assets daily.
                    Start your journey today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a href="#products" className="btn bg-white hover:bg-gray-50 text-purple-600 border-none rounded-full px-8 shadow-md">
                        Explore Products
                    </a>
                    <a href="#pricing" className="btn btn-outline border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-8">
                        View Pricing
                    </a>
                </div>
                <div className="mt-8 text-xs text-purple-200/60 font-medium">
                    14-day free trial on all plans. No credit card required.
                </div>
            </div>
        </section>
    );
};

export default CTA;
