'use client';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { signOut, useSession } from 'next-auth/react';
export default function Header() {
    const { data: session } = useSession();
    return (
        <header className="bg-gray-800 text-white py-4">
            <div className='header-container mx-auto px-2 flex flex-row items-center justify-around'>
                <div className='relative w-32 h-12'>
                    <Link href='/'>
                        <Image fill src="/PlayLokalLogo.avif" alt="PlayLokal Logo" className="h-max w-auto" />
                    </Link>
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
                {session ? (
                    <div>
                        <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                            <Link href="#" onClick={() => signOut()} className="cursor-pointer">Logout</Link>
                        </h1>
                    </div>
                ) : (
                    <div>
                        <h1 className='font-bold text-2xl mb-2 uppercase tracking-wide'>
                            <Link href='/login'>Login</Link>
                        </h1>
                    </div>
                )}
                <div>
                    <button className="bg-blue-500 text-white px-4 py-4 hover:bg-blue-600 rounded-3xl">
                        Book a Demo
                    </button>
                </div>
            </div>
        </header>
    );
}