import Image from 'next/image';
import Link from 'next/link';

const Second = () => {
    const bikes = [
        { id: 1, name: "NIGHT STALKER", price: 1200, category: "URBAN", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80" },
        { id: 2, name: "TRAIL BLAZER", price: 1500, category: "OFF-ROAD", image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=800&q=80" },
        { id: 3, name: "SPEED DEMON", price: 2000, category: "RACING", image: "https://images.unsplash.com/photo-1576435728678-35d01fd11e34?auto=format&fit=crop&w=800&q=80" },
        { id: 4, name: "E-VOLUTION", price: 2500, category: "ELECTRIC", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80" },
        { id: 5, name: "CITY GHOST", price: 900, category: "COMMUTE", image: "https://images.unsplash.com/photo-1485965120184-e224f7a1adb1?auto=format&fit=crop&w=800&q=80" },
        { id: 6, name: "GRAVEL GRINDER", price: 1400, category: "HYBRID", image: "https://images.unsplash.com/photo-1507035895480-08acdf9b9330?auto=format&fit=crop&w=800&q=80" },
    ];

    return (
        <div className="bg-neutral-950 text-white min-h-screen font-sans selection:bg-lime-400 selection:text-black">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=2070&q=80" 
                        alt="Dark Bike Background" 
                        className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent"></div>
                </div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <div className="inline-block mb-4 px-4 py-1 border border-lime-400/30 rounded-full bg-lime-400/10 backdrop-blur-sm">
                            <span className="text-lime-400 font-mono text-sm tracking-widest uppercase">Premium Rental Service</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black mb-8 leading-none tracking-tighter">
                            RIDE <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">BEYOND</span><br/>
                            LIMITS.
                        </h1>
                        <p className="text-xl text-gray-400 mb-12 max-w-xl leading-relaxed border-l-2 border-lime-400 pl-6">
                            Experience the city's pulse on top-tier machinery. 
                            Engineered for performance, designed for the bold.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <Link href="#fleet" className="group relative px-8 py-4 bg-lime-400 text-black font-bold text-lg overflow-hidden rounded-sm">
                                <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                <span className="relative flex items-center gap-2">
                                    RESERVE NOW
                                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </span>
                            </Link>
                            <Link href="#about" className="px-8 py-4 border border-white/20 hover:border-lime-400 text-white font-bold text-lg transition-colors rounded-sm">
                                EXPLORE FLEET
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="border-y border-white/5 bg-neutral-900/50 backdrop-blur-sm">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Active Riders", value: "2.5K+" },
                            { label: "Premium Bikes", value: "150+" },
                            { label: "City Routes", value: "45" },
                            { label: "Rating", value: "4.9/5" },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center md:text-left">
                                <div className="text-4xl font-black text-white mb-1">{stat.value}</div>
                                <div className="text-gray-500 font-mono text-sm uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fleet Section */}
            <section id="fleet" className="py-32 container mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="text-5xl font-black mb-4">THE <span className="text-lime-400">FLEET</span></h2>
                        <p className="text-gray-400 max-w-md">Select your weapon of choice. Maintained daily for peak performance.</p>
                    </div>
                    <Link href="#" className="hidden md:flex items-center gap-2 text-lime-400 hover:text-white transition-colors font-mono">
                        VIEW ALL BIKES <span className="text-xl">→</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {bikes.map((bike) => (
                        <div key={bike.id} className="group relative bg-neutral-900 border border-white/5 hover:border-lime-400/50 transition-all duration-500">
                            <div className="aspect-[4/3] overflow-hidden relative">
                                <img 
                                    src={bike.image} 
                                    alt={bike.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 text-xs font-mono text-lime-400 border border-lime-400/20">
                                    {bike.category}
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold italic">{bike.name}</h3>
                                    <span className="text-xl font-mono text-lime-400">₹{bike.price}<span className="text-xs text-gray-500">/DAY</span></span>
                                </div>
                                <button className="w-full py-4 bg-white/5 hover:bg-lime-400 hover:text-black transition-all font-bold uppercase tracking-wider text-sm border border-white/5 hover:border-transparent">
                                    Rent This Bike
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-32 bg-neutral-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-lime-400/5 skew-x-12"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-lime-400/20 blur-xl rounded-full"></div>
                                <img 
                                    src="https://images.unsplash.com/photo-1565108810237-640396a58941?auto=format&fit=crop&w=1000&q=80" 
                                    alt="Feature" 
                                    className="relative w-full rounded-sm grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl shadow-black"
                                />
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <h2 className="text-5xl font-black mb-8 leading-tight">
                                DOMINATE <br/>
                                THE <span className="text-lime-400">STREETS</span>
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { title: "24/7 SUPPORT", desc: "Mechanical issues? We're there in 20 minutes." },
                                    { title: "GPS TRACKING", desc: "Never get lost. Integrated navigation on every bike." },
                                    { title: "INSURANCE INCLUDED", desc: "Ride worry-free. Full coverage on every rental." }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-6 border-b border-white/10 pb-8 last:border-0">
                                        <div className="text-lime-400 font-mono text-xl">0{idx + 1}</div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                            <p className="text-gray-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter/Footer Area */}
            <section className="py-24 container mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase">Ready to <span className="text-lime-400">Ride?</span></h2>
                <p className="text-gray-400 mb-12 max-w-2xl mx-auto">Join our community of urban explorers. Get exclusive offers and route maps.</p>
                <div className="flex flex-col md:flex-row justify-center gap-4 max-w-md mx-auto">
                    <input 
                        type="email" 
                        placeholder="ENTER YOUR EMAIL" 
                        className="bg-white/5 border border-white/10 px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-lime-400 flex-grow"
                    />
                    <button className="bg-lime-400 text-black font-bold px-8 py-4 hover:bg-lime-300 transition-colors">
                        JOIN
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Second;
