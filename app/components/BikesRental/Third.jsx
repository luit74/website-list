import Image from 'next/image';
import Link from 'next/link';

const Third = () => {
    const motorcycles = [
        { id: 1, name: "Royal Enfield Classic", price: 2500, category: "Classic", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80" },
        { id: 2, name: "Harley Davidson Iron", price: 4500, category: "Cruiser", image: "https://images.unsplash.com/photo-1558981806-ec527fa84c3d?auto=format&fit=crop&w=800&q=80" },
        { id: 3, name: "Triumph Bonneville", price: 3800, category: "Cafe Racer", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80" },
        { id: 4, name: "Ducati Scrambler", price: 4200, category: "Scrambler", image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=800&q=80" },
        { id: 5, name: "Indian Scout", price: 5000, category: "Cruiser", image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=800&q=80" },
        { id: 6, name: "BMW R nineT", price: 4800, category: "Roadster", image: "https://images.unsplash.com/photo-1622185135505-2d795043906a?auto=format&fit=crop&w=800&q=80" },
    ];

    return (
        <div className="bg-[#f5f0e6] text-[#2c2c2c] min-h-screen font-serif selection:bg-amber-700 selection:text-white">
            {/* Vintage Header */}
            <div className="border-b-4 border-amber-800 py-2 bg-[#e8e1d5] text-center">
                <p className="text-sm font-bold tracking-[0.2em] text-amber-900 uppercase">Est. 1985 • Premium Motorcycle Rentals • Open Daily</p>
            </div>

            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=2070&q=80" 
                        alt="Vintage Motorcycle" 
                        className="w-full h-full object-cover sepia-[.3] contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#f5f0e6]/90 via-[#f5f0e6]/40 to-[#f5f0e6]"></div>
                </div>
                
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <div className="mb-6 flex justify-center">
                        <div className="w-24 h-1 bg-amber-800"></div>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-6 text-[#1a1a1a] tracking-tight leading-none drop-shadow-sm">
                        THE OPEN <br/>
                        <span className="text-amber-800 italic font-serif">ROAD AWAITS</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 text-[#4a4a4a] font-sans max-w-2xl mx-auto leading-relaxed">
                        Rediscover the soul of motorcycling. Authentic classics and modern legends, ready for your next great escape.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link 
                            href="#collection" 
                            className="bg-amber-800 text-white px-10 py-4 text-lg font-bold tracking-widest hover:bg-amber-900 transition-colors shadow-lg shadow-amber-900/20 uppercase"
                        >
                            View Collection
                        </Link>
                        <Link 
                            href="#journal" 
                            className="border-2 border-amber-800 text-amber-800 px-10 py-4 text-lg font-bold tracking-widest hover:bg-amber-800 hover:text-white transition-colors uppercase"
                        >
                            Our Journal
                        </Link>
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 px-6 bg-[#e8e1d5]">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2">
                            <div className="relative p-4 border-2 border-amber-800/20">
                                <img 
                                    src="https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80" 
                                    alt="Workshop" 
                                    className="w-full grayscale contrast-125 shadow-xl"
                                />
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-800 flex items-center justify-center text-white p-4 text-center">
                                    <span className="font-bold leading-tight">PREMIUM QUALITY</span>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-amber-800 font-bold tracking-widest mb-4 uppercase">About Us</h3>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-[#1a1a1a]">Not Just a Rental,<br/>But a Legacy.</h2>
                            <p className="text-lg text-[#4a4a4a] mb-6 font-sans leading-relaxed">
                                We believe every ride tells a story. That's why we curate only the finest machines, each with its own character and soul. From the rumble of a V-twin to the purr of a parallel twin, we offer an auditory and tactile experience like no other.
                            </p>
                            <div className="flex gap-12 mt-12 border-t border-amber-800/20 pt-8">
                                <div>
                                    <div className="text-4xl font-black text-amber-800 mb-1">35+</div>
                                    <div className="text-sm font-bold tracking-widest uppercase text-[#4a4a4a]">Classic Bikes</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-black text-amber-800 mb-1">15k</div>
                                    <div className="text-sm font-bold tracking-widest uppercase text-[#4a4a4a]">Miles Ridden</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Collection Grid */}
            <section id="collection" className="py-32 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-20">
                        <span className="text-amber-800 font-bold tracking-[0.2em] uppercase text-sm">The Garage</span>
                        <h2 className="text-5xl font-black mt-4 mb-6 text-[#1a1a1a]">Curated Machines</h2>
                        <div className="w-16 h-1 bg-amber-800 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {motorcycles.map((moto) => (
                            <div key={moto.id} className="group cursor-pointer">
                                <div className="relative overflow-hidden mb-6 shadow-lg">
                                    <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/10 transition-colors z-10 duration-500"></div>
                                    <img 
                                        src={moto.image} 
                                        alt={moto.name} 
                                        className="w-full aspect-[4/3] object-cover transform group-hover:scale-105 transition-transform duration-700 sepia-[.2]"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 z-20">
                                        <span className="text-xs font-bold tracking-widest uppercase text-amber-900">{moto.category}</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-2xl font-bold mb-2 text-[#1a1a1a] group-hover:text-amber-800 transition-colors">{moto.name}</h3>
                                    <div className="flex justify-center items-center gap-4 text-sm font-sans text-[#4a4a4a]">
                                        <span className="font-bold">₹{moto.price}/day</span>
                                        <span className="w-1 h-1 bg-amber-800 rounded-full"></span>
                                        <span>Unlimited Miles</span>
                                    </div>
                                    <button className="mt-6 border-b-2 border-amber-800/20 pb-1 text-amber-800 font-bold text-sm tracking-widest uppercase group-hover:border-amber-800 transition-all">
                                        Reserve Machine
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="journal" className="py-24 px-6 bg-[#e8e1d5]">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-amber-800 font-bold tracking-[0.2em] uppercase text-sm">Rider Stories</span>
                        <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 text-[#1a1a1a]">From the Road</h2>
                        <div className="w-16 h-1 bg-amber-800 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "James Caldwell", role: "Weekend Explorer", quote: "The Royal Enfield was in pristine condition. Riding through the countryside felt like stepping back in time.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
                            { name: "Sarah Jenkins", role: "Moto Enthusiast", quote: "Exceptional service. The team understood exactly what I was looking for. The Triumph Bonneville was a dream.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
                            { name: "Marcus Thorne", role: "Adventure Rider", quote: "Top-class machinery. I took the Scrambler off the beaten path and it handled beautifully. Will be back.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" }
                        ].map((testimonial, idx) => (
                            <div key={idx} className="bg-[#f5f0e6] p-8 border border-amber-800/10 shadow-sm relative">
                                <div className="text-4xl text-amber-800/20 font-serif absolute top-4 left-4">“</div>
                                <p className="text-[#4a4a4a] font-sans italic mb-6 relative z-10 leading-relaxed">
                                    {testimonial.quote}
                                </p>
                                <div className="flex items-center gap-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                                    <div>
                                        <div className="font-bold text-[#1a1a1a]">{testimonial.name}</div>
                                        <div className="text-xs text-amber-800 uppercase tracking-wider">{testimonial.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enquiry Form Section */}
            <section className="py-24 px-6 bg-[#f5f0e6]">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white p-8 md:p-12 shadow-2xl border-t-4 border-amber-800">
                        <div className="text-center mb-10">
                            <span className="text-amber-800 font-bold tracking-[0.2em] uppercase text-sm">Get in Touch</span>
                            <h2 className="text-3xl md:text-4xl font-black mt-2 text-[#1a1a1a]">Begin Your Journey</h2>
                            <p className="text-[#4a4a4a] mt-4 font-sans max-w-lg mx-auto">
                                Have a specific bike in mind or need a route recommendation? Send us a message and we'll get you on the road.
                            </p>
                        </div>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-[#4a4a4a] mb-2">Name</label>
                                    <input type="text" className="w-full bg-[#f5f0e6] border-b-2 border-amber-800/20 p-3 focus:outline-none focus:border-amber-800 transition-colors font-sans" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-[#4a4a4a] mb-2">Email</label>
                                    <input type="email" className="w-full bg-[#f5f0e6] border-b-2 border-amber-800/20 p-3 focus:outline-none focus:border-amber-800 transition-colors font-sans" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#4a4a4a] mb-2">Interest</label>
                                <select className="w-full bg-[#f5f0e6] border-b-2 border-amber-800/20 p-3 focus:outline-none focus:border-amber-800 transition-colors font-sans text-[#4a4a4a]">
                                    <option>General Enquiry</option>
                                    <option>Classic Rental</option>
                                    <option>Guided Tour</option>
                                    <option>Membership</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#4a4a4a] mb-2">Message</label>
                                <textarea rows="4" className="w-full bg-[#f5f0e6] border-b-2 border-amber-800/20 p-3 focus:outline-none focus:border-amber-800 transition-colors font-sans" placeholder="Tell us about your trip..."></textarea>
                            </div>
                            <div className="text-center pt-4">
                                <button type="button" className="bg-amber-800 text-white px-12 py-4 text-sm font-bold tracking-widest hover:bg-amber-900 transition-colors uppercase shadow-lg">
                                    Send Enquiry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-[#1a1a1a] text-[#f5f0e6] relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl md:text-7xl font-black mb-8">START YOUR ENGINE</h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-sans">
                        The road is calling. Answer it with the roar of an engine and the wind in your face.
                    </p>
                    <button className="bg-[#f5f0e6] text-[#1a1a1a] px-12 py-5 text-lg font-bold tracking-widest hover:bg-amber-50 transition-colors uppercase">
                        Book Your Ride Now
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Third;
