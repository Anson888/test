import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-4">
            <div className="footer-container mx-auto px-2 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-around gap-6">
                <div className='relative w-32 h-12'>
                    <Link href='/'>
                        <Image fill src="/PlayLokalLogo.avif" alt="PlayLokal Logo" className="h-max w-auto" />
                    </Link>
                </div>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Company
                    </h1>
                    <ul>
                        <li>
                            <Link href="/login">About Us</Link>
                        </li>
                        <li>
                            <Link href="/login">Mission & Vision</Link>
                        </li>
                        <li>
                            <Link href="/login">Privacy Policy</Link>
                        </li>
                        <li>
                            <Link href="/login">Terms and Conditions</Link>
                        </li>
                        <li>
                            <Link href="/login">Contact Us</Link>
                        </li>
                    </ul>
                </div>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Features
                    </h1>
                    <ul>
                        <li>
                            <Link href="/login">Login</Link>
                        </li>
                        <li>
                            <Link href="/register">Membership and Registrations</Link>
                        </li>
                        <li>
                            <Link href="/login">Online Payments</Link>
                        </li>
                        <li>
                            <Link href="/login">Scheduling</Link>
                        </li>
                        <li>
                            <Link href="/login">Community Insights</Link>
                        </li>
                    </ul>
                </div>
                <div className="text-center md:text-left">
                    <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                        Learn
                    </h1>
                    <ul>
                        <li>
                            <Link href="/login">Video Tutorial</Link>
                        </li>
                        <li>
                            <Link href="/login">Help Center</Link>
                        </li>
                        <li>
                            <Link href="/login">News</Link>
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