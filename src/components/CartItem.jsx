import React from 'react';

const CartItem = ({ item, onRemove }) => {
    return (
        <div className="flex items-center gap-4 p-4 bg-[#F8F9FB] rounded-2xl">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-gray-50">
                <img src={item.icon} alt={item.name} className="w-6 h-6 object-contain" />
            </div>

            {/* Name & Price */}
            <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-900 truncate mb-1 text-[15px]">{item.name}</h4>
                <p className="text-sm text-gray-400 font-medium">${item.price}</p>
            </div>

            {/* Remove Button */}
            <button
                onClick={() => onRemove(item.id)}
                className="btn btn-ghost px-2 text-[#fb4b73] hover:bg-rose-50 hover:text-rose-600 transition-colors bg-transparent border-none text-sm font-medium"
            >
                Remove
            </button>
        </div>
    );
};

export default CartItem;
