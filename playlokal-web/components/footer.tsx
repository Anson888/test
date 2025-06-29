import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-4">
            <div className="footer-container mx-auto px-2 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-around gap-6">
                <a href='/'>
                    <img src="/PlayLokalLogo.avif" alt="PlayLokal Logo" className="h-max w-auto" />
                </a>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Company
                    </h1>
                    <ul>
                        <li>
                            <a href="/login">About Us</a>
                        </li>
                        <li>
                            <a href="/login">Mission & Vision</a>
                        </li>
                        <li>
                            <a href="/login">Privacy Policy</a>
                        </li>
                        <li>
                            <a href="/login">Terms and Conditions</a>
                        </li>
                        <li>
                            <a href="/login">Contact Us</a>
                        </li>
                    </ul>
                </div>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Features
                    </h1>
                    <ul>
                        <li>
                            <a href="/login">Login</a>
                        </li>
                        <li>
                            <a href="/register">Membership and Registrations</a>
                        </li>
                        <li>
                            <a href="/login">Online Payments</a>
                        </li>
                        <li>
                            <a href="/login">Scheduling</a>
                        </li>
                        <li>
                            <a href="/login">Community Insights</a>
                        </li>
                    </ul>
                </div>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Learn
                    </h1>
                    <ul>
                        <li>
                            <a href="/login">Video Tutorial</a>
                        </li>
                        <li>
                            <a href="/login">Help Center</a>
                        </li>
                        <li>
                            <a href="/login">News</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <button className="bg-blue-500 text-white px-4 py-4 hover:bg-blue-600 rounded-3xl">
                        Book a Demo
                    </button>
                </div>
            </div>
        </footer>
    );
}