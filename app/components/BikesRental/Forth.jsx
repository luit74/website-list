import Image from 'next/image';
import Link from 'next/link';

const Forth = () => {
    const bikes = [
        { id: 1, name: "City Flow X1", price: 35, range: "60km", category: "Commuter", image: "https://images.unsplash.com/photo-1507035895480-08acdf9b9330?auto=format&fit=crop&w=800&q=80" },
        { id: 2, name: "Urban Glide S", price: 45, range: "80km", category: "Sport", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80" },
        { id: 3, name: "Eco Cargo", price: 50, range: "50km", category: "Utility", image: "https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=800&q=80" },
        { id: 4, name: "Swift Mini", price: 25, range: "40km", category: "Compact", image: "https://images.unsplash.com/photo-1485965120184-e224f7a1adb1?auto=format&fit=crop&w=800&q=80" },
        { id: 5, name: "Trail E-Bike", price: 55, range: "70km", category: "All-Terrain", image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=800&q=80" },
        { id: 6, name: "Future Cruiser", price: 60, range: "100km", category: "Long Range", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80" },
    ];

    return (
        <div className="bg-slate-50 text-slate-800 min-h-screen font-sans selection:bg-teal-200 selection:text-teal-900">
            {/* Navbar Placeholder (Visual only, as Master handles real nav) */}
            
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                <div className="absolute right-0 top-0 w-2/3 h-full bg-teal-50/50 rounded-l-[100px] -z-10 transform translate-x-20"></div>
                <div className="absolute left-20 top-20 w-64 h-64 bg-teal-200/20 rounded-full blur-3xl"></div>
                
                <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2 z-10">
                        <span className="inline-block py-2 px-4 rounded-full bg-teal-100 text-teal-700 text-sm font-bold tracking-wide mb-6">
                            🌿 100% Sustainable Mobility
                        </span>
                        <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight text-slate-900">
                            Move <span className="text-teal-500">Clean.</span><br/>
                            Live <span className="text-teal-500">Green.</span>
                        </h1>
                        <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed">
                            Join the revolution of silent, emission-free city travel. 
                            Premium electric bikes for the conscious commuter.
                        </p>
                        <div className="flex gap-4">
                            <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-teal-500 hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300 transform hover:-translate-y-1">
                                Start Riding
                            </button>
                            <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold hover:border-teal-500 hover:text-teal-500 transition-all duration-300">
                                How it Works
                            </button>
                        </div>
                        <div className="mt-12 flex items-center gap-8 text-sm font-bold text-slate-400">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-teal-500"></span> Zero Emissions
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-teal-500"></span> Free Charging
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-teal-500"></span> Smart App
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 bg-white p-4 rounded-[3rem] shadow-2xl shadow-teal-900/10 transform rotate-2 hover:rotate-0 transition-transform duration-700">
                            <img 
                                src="https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=1000&q=80" 
                                alt="Electric Bike" 
                                className="w-full rounded-[2.5rem]"
                            />
                            <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                                <div className="text-sm text-slate-500 uppercase tracking-wider">Range</div>
                                <div className="text-3xl font-bold text-slate-900">85 km</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Smart Lock", icon: "🔒", desc: "Unlock with your phone. No keys needed." },
                            { title: "Fast Charging", icon: "⚡", desc: "Full battery in just 45 minutes." },
                            { title: "GPS Tracking", icon: "📍", desc: "Real-time location and route planning." }
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300 border border-slate-100">
                                <div className="text-4xl mb-6 bg-teal-50 w-16 h-16 flex items-center justify-center rounded-2xl">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bike Catalog */}
            <section className="py-24 bg-white rounded-t-[3rem] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Electric Fleet</h2>
                            <p className="text-slate-500">Designed for the modern urban explorer.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors">←</button>
                            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors">→</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {bikes.map((bike) => (
                            <div key={bike.id} className="group">
                                <div className="relative bg-slate-50 rounded-[2rem] overflow-hidden mb-6 aspect-[4/3]">
                                    <img 
                                        src={bike.image} 
                                        alt={bike.name} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white px-4 py-1 rounded-full text-xs font-bold shadow-sm">
                                        {bike.category}
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-2xl font-bold text-slate-900">{bike.name}</h3>
                                        <span className="text-teal-600 font-bold text-lg">${bike.price}<span className="text-sm text-slate-400 font-normal">/day</span></span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                                        <span>⚡ {bike.range} range</span>
                                        <span>•</span>
                                        <span>🚀 25km/h top speed</span>
                                    </div>
                                    <button className="w-full py-3 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all">
                                        Rent Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 px-6">
                <div className="container mx-auto max-w-4xl bg-teal-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join the Green Movement</h2>
                        <p className="text-teal-100 mb-10 text-lg max-w-xl mx-auto">
                            Get the latest updates on sustainable urban travel and exclusive offers on our new e-bike arrivals.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-teal-200/50 focus:outline-none focus:bg-white/20"
                            />
                            <button className="px-8 py-4 rounded-full bg-white text-teal-900 font-bold hover:bg-teal-50 transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Forth;
