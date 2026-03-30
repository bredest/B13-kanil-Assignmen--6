import React, { useState } from 'react';

const ProductCard = ({ product, onAddToCart, isInCart }) => {
    const [buttonText, setButtonText] = useState('Buy Now');

    // Badge styles based on screenshot
    const getTagStyle = (tagType) => {
        switch (tagType) {
            case 'popular': return 'bg-purple-100 text-purple-600';
            case 'new': return 'bg-green-100 text-green-600';
            case 'best-seller': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-blue-100 text-blue-600';
        }
    };

    const getPeriodLabel = (period) => {
        switch (period) {
            case 'one-time': return 'One-Time';
            case 'monthly': return '/Mo';
            case 'yearly': return '/Year';
            default: return '';
        }
    };

    const handleBuyNow = () => {
        onAddToCart(product);
        if (!isInCart) {
            setButtonText('Added to Cart');
            setTimeout(() => setButtonText('Buy Now'), 2000);
        }
    };

    return (
        <div className="card bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="card-body p-6 flex flex-col h-full">
                {/* Header: Icon (Left) + Tag (Right) */}
                <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-purple-50 transition-colors duration-300">
                        <img src={product.icon} alt={product.name} className="w-6 h-6 object-contain" />
                    </div>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full ${getTagStyle(product.tagType)}`}>
                        {product.tag}
                    </span>
                </div>

                {/* Name & Description */}
                <h3 className="card-title text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 grow">{product.description}</p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-3xl font-extrabold text-gray-900">${product.price}</span>
                    <span className="text-sm text-gray-400 font-medium">{getPeriodLabel(product.period)}</span>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                    {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600">
                            <div className="mt-0.5 rounded-full bg-green-100 p-0.5 shrink-0">
                                <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Buy Now Button */}
                <div className="card-actions mt-auto border-t border-gray-50 pt-5">
                    <button
                        onClick={handleBuyNow}
                        className={`btn w-full rounded-full h-11 min-h-11 ${isInCart
                            ? 'btn-disabled bg-gray-100 text-gray-400'
                            : 'bg-purple-600 hover:bg-purple-700 text-white border-none shadow-md'
                            } transition-all duration-300 text-sm font-semibold`}
                        disabled={isInCart}
                    >
                        {isInCart ? 'Added to Cart' : buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
