"use client";
import { useState } from 'react';
import Link from 'next/link';
import First from "../BikesRental/First";
import Second from "../BikesRental/Second";
import Third from "../BikesRental/Third";
import Forth from "../BikesRental/Forth";

const BikeRentalMaster = () => {
    const [selectedSite, setSelectedSite] = useState('second'); 

    const sites = [
        { id: 'first', name: 'Light Theme (Original)' },
        { id: 'second', name: 'Dark Theme (Cyber)' },
        { id: 'third', name: 'Vintage Moto (Classic)' },
        { id: 'forth', name: 'Eco-Motion (Minimalist)' },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
            {/* Navbar */}
            <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold text-blue-600 tracking-tight">
                        BikeRentals
                    </div>
                    
                    {/* Website Switcher Dropdown */}
                    <div className="relative">
                        <select 
                            value={selectedSite}
                            onChange={(e) => setSelectedSite(e.target.value)}
                            className="appearance-none bg-gray-100 border border-gray-200 text-gray-700 py-2 pl-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-blue-500 transition-colors cursor-pointer font-medium"
                        >
                            {sites.map((site) => (
                                <option key={site.id} value={site.id}>
                                    {site.name}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>

                    <nav className="hidden md:flex space-x-8 font-medium">
                        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
                        <Link href="#bikes" className="hover:text-blue-600 transition-colors">Bikes</Link>
                        <Link href="#about" className="hover:text-blue-600 transition-colors">About</Link>
                        <Link href="#testimonials" className="hover:text-blue-600 transition-colors">Testimonials</Link>
                    </nav>
                    <div className="hidden md:block">
                        <Link href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
                            Contact Us
                        </Link>
                    </div>
                    {/* Mobile Menu Button (Placeholder) */}
                    <button className="md:hidden text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {selectedSite === 'first' && <First />}
                {selectedSite === 'second' && <Second />}
                {selectedSite === 'third' && <Third />}
                {selectedSite === 'forth' && <Forth />}
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white pt-12 pb-6">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-blue-500">BikeRentals</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Experience the city like never before. Premium bikes for every journey, from daily commutes to weekend adventures.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                                <li><Link href="#bikes" className="hover:text-blue-400 transition-colors">Our Fleet</Link></li>
                                <li><Link href="#about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                                <li><Link href="#contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
                            <div className="flex space-x-4 mb-4">
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                    <span className="sr-only">Instagram</span>
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                    <span className="sr-only">Facebook</span>
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                                </a>
                            </div>
                            <p className="text-gray-400 text-sm">
                                123 Bike Street, Cityville<br />
                                State 12345
                            </p>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} BikeRentals. Created by You.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default BikeRentalMaster;