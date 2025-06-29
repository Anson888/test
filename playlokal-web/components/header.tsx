import React from 'react';

export default function Header() {
    return (
        <header className="bg-gray-800 text-white py-4">
            <div className='header-container mx-auto px-2 flex flex-row items-center justify-around'>
                <div>
                    <a href='/'>
                        <img src="/PlayLokalLogo.avif" alt="PlayLokal Logo" className="h-max w-auto" />
                    </a>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Features
                    </h1>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        About Us
                    </h1>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Sports
                    </h1>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Pricing
                    </h1>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Learn
                    </h1>
                </div>
                <div>
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        <a href='/login'>Login</a>
                    </h1>
                </div>
                <div>
                    <button className="bg-blue-500 text-white px-4 py-4 hover:bg-blue-600 rounded-3xl">
                        Book a Demo
                    </button>
                </div>
            </div>
        </header>
    );
}