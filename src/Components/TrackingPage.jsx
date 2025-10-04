import React from 'react';
import { Package, FileText, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import mack from "../Components/mack.png"
import air from "../Components/air.png"
import ipad from "../Components/ipad.png"
import maps from "../Components/maps.png"
import mapses from "../Components/mapses.png"
import logo from "../Components/logo.png"

export default function TrackingPage() {
    const orderItems = [
        {
            name: 'MacBook Pro 14"',
            specs: 'Space Gray | 32GB | 1 TB',
            price: '$2599.00',
            qty: 1,
            image: mack
        },
        {
            name: 'iPad Pro 12.9"',
            specs: 'Space Gray | 32GB | 1 TB',
            price: '$2599.00',
            qty: 1,
            image: ipad
        },
        {
            name: 'AirPods Max',
            specs: 'Space Gray | 32GB | 1 TB',
            price: '$2599.00',
            qty: 1,
            image: air
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="bg-white border-b border-gray-200 px-4 md:px-12 py-3" style={{ minHeight: '50px' }}>
                <div className="flex items-center justify-between h-full">
                    <Link to="/" className="flex items-center gap-2 cursor-pointer">
                        <img src={logo} alt="TrackIt Logo" className="w-6 h-6 md:w-8 md:h-8" />
                        <span className="text-lg md:text-xl font-bold text-gray-900">TrackIt</span>
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">

                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 mb-4 md:mb-6 overflow-x-auto">
                    <span>Home</span>
                    <ChevronRight size={16} className="flex-shrink-0" />
                    <span>Orders</span>
                    <ChevronRight size={16} className="flex-shrink-0" />
                    <span className="text-gray-900 whitespace-nowrap">ID 3352655445</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">

                    <div className="lg:col-span-8 space-y-4 md:space-y-6">

                        <div className="flex flex-col gap-4">
                            <div>
                                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 md:mb-4 break-words">
                                    Order ID: 3354654654526
                                </h1>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm md:text-base">
                                    <div>
                                        <span className="text-gray-600">Order date: </span>
                                        <span className="font-medium">Sep 20, 2025</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-teal-600">
                                        <Package size={18} className="flex-shrink-0" />
                                        <span className="font-medium">Estimated delivery: Oct 16, 2025</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                                <button className="px-4 py-2 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 text-sm md:text-base">
                                    <FileText size={18} />
                                    Invoice
                                </button>
                                <button className="px-4 py-2 bg-red-600 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-red-700 text-sm md:text-base">
                                    Track order
                                </button>
                            </div>
                        </div>


                        <div className="bg-white rounded-xl p-4 md:p-8 overflow-x-auto">
                            <div className="flex items-center justify-between min-w-[600px] md:min-w-0">
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-teal-600 rounded-full flex items-center justify-center mb-2">
                                        <Package className="text-white" size={20} />
                                    </div>
                                    <span className="font-semibold text-teal-600 text-xs md:text-base text-center">Order Confirmed</span>
                                    <span className="text-xs text-gray-500">Wed, 11th Jan</span>
                                </div>
                                <div className="flex-1 h-1 bg-gray-200 relative -mt-8 mx-2">
                                    <div className="absolute top-0 left-0 h-full w-0 bg-teal-600"></div>
                                </div>
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
                                        <Truck className="text-gray-400" size={20} />
                                    </div>
                                    <span className="font-semibold text-gray-400 text-xs md:text-base text-center">Shipped</span>
                                    <span className="text-xs text-gray-400">Wed, 11th Jan</span>
                                </div>
                                <div className="flex-1 h-1 bg-gray-200 -mt-8 mx-2"></div>
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
                                        <Package className="text-gray-400" size={20} />
                                    </div>
                                    <span className="font-semibold text-gray-400 text-xs md:text-base text-center">Out For Delivery</span>
                                    <span className="text-xs text-gray-400">Wed, 11th Jan</span>
                                </div>
                                <div className="flex-1 h-1 bg-gray-200 -mt-8 mx-2"></div>
                                <div className="flex flex-col items-center flex-1">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
                                        <Package className="text-gray-400" size={20} />
                                    </div>
                                    <span className="font-semibold text-gray-400 text-xs md:text-base text-center">Delivered</span>
                                    <span className="text-xs text-gray-400 text-center">Expected by, Mon 16th</span>
                                </div>
                            </div>
                        </div>


                        <div className="bg-white rounded-xl p-4 md:p-6 space-y-4">
                            {orderItems.map((item, idx) => (
                                <div key={idx} className="flex items-start sm:items-center gap-3 md:gap-4 pb-4 border-b last:border-b-0">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-sm sm:text-base md:text-lg mb-1 truncate">{item.name}</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm">{item.specs}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="font-bold text-sm sm:text-base md:text-lg mb-1">{item.price}</p>
                                        <p className="text-gray-500 text-xs sm:text-sm">Qty: {item.qty}</p>
                                    </div>
                                </div>
                            ))}
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            <div className="bg-white rounded-xl p-4 md:p-6">
                                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Payment</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-600 text-sm md:text-base">Visa **56</span>
                                    <div className="px-2 py-1 bg-blue-600 text-white text-xs rounded">VISA</div>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-4 md:p-6">
                                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Delivery</h3>
                                <div className="text-gray-600 space-y-1 text-sm md:text-base">
                                    <p className="text-xs md:text-sm font-medium text-gray-500">Address</p>
                                    <p>847 Royal street. 174</p>
                                    <p>Lagos, NG</p>
                                    <p>474-769-3919</p>
                                </div>
                            </div>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            <div className="bg-white rounded-xl p-4 md:p-6">
                                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Need Help</h3>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-between text-left hover:text-red-600 text-sm md:text-base">
                                        <span className="flex items-center gap-2">
                                            <Package size={18} className="flex-shrink-0" />
                                            Order Issues
                                        </span>
                                        <ChevronRight size={18} className="flex-shrink-0" />
                                    </button>
                                    <button className="w-full flex items-center justify-between text-left hover:text-red-600 text-sm md:text-base">
                                        <span className="flex items-center gap-2">
                                            <FileText size={18} className="flex-shrink-0" />
                                            Delivery Info
                                        </span>
                                        <ChevronRight size={18} className="flex-shrink-0" />
                                    </button>
                                    <button className="w-full flex items-center justify-between text-left hover:text-red-600 text-sm md:text-base">
                                        <span className="flex items-center gap-2">
                                            <RotateCcw size={18} className="flex-shrink-0" />
                                            Returns
                                        </span>
                                        <ChevronRight size={18} className="flex-shrink-0" />
                                    </button>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-4 md:p-6">
                                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Order Summary</h3>
                                <div className="space-y-2 md:space-y-3 text-sm md:text-base">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium">$5554</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Discount</span>
                                        <span className="font-medium">(20%) - $1109.40</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Delivery</span>
                                        <span className="font-medium">$0.00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax</span>
                                        <span className="font-medium">+$221.88</span>
                                    </div>
                                    <div className="flex justify-between pt-2 md:pt-3 border-t font-bold text-base md:text-lg">
                                        <span>Total</span>
                                        <span>$4666.48</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="lg:col-span-4 order-first lg:order-last">
                        <div className="bg-white rounded-xl overflow-hidden lg:sticky lg:top-6">
                            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[655px]">
                                <img src={maps} alt="Delivery map" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <img src={mapses} alt="Delivery route" className="w-full h-32 sm:h-40 md:h-48 lg:h-[235px] object-contain" />
                                </div>
                                <button className="absolute bottom-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-gray-700 bg-opacity-80 rounded-full flex items-center justify-center text-white text-lg md:text-xl hover:bg-opacity-100 shadow-lg">
                                    +
                                </button>
                                <button className="absolute bottom-16 md:bottom-20 right-4 w-10 h-10 md:w-12 md:h-12 bg-gray-700 bg-opacity-80 rounded-full flex items-center justify-center text-white text-lg md:text-xl hover:bg-opacity-100 shadow-lg">
                                    −
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}