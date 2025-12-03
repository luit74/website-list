import Image from 'next/image';
import Link from 'next/link';

const First = () => {
    const bikes = [
        { id: 1, name: "Mountain Explorer", price: 1000, category: "Mountain", image: "https://images.unsplash.com/photo-1576435728678-35d01fd11e34?auto=format&fit=crop&w=800&q=80" },
        { id: 2, name: "City Cruiser", price: 800, category: "City", image: "https://images.unsplash.com/photo-1485965120184-e224f7a1adb1?auto=format&fit=crop&w=800&q=80" },
        { id: 3, name: "Speed Demon", price: 1500, category: "Road", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80" },
        { id: 4, name: "Electric Glide", price: 2000, category: "Electric", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80" },
        { id: 5, name: "Trail Blazer", price: 1200, category: "Mountain", image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=800&q=80" },
        { id: 6, name: "Urban Commuter", price: 900, category: "City", image: "https://images.unsplash.com/photo-1507035895480-08acdf9b9330?auto=format&fit=crop&w=800&q=80" },
        { id: 7, name: "Fat Tire Beast", price: 1300, category: "Off-road", image: "https://images.unsplash.com/photo-1596484552853-996974c87445?auto=format&fit=crop&w=800&q=80" },
        { id: 8, name: "Kids Adventure", price: 500, category: "Kids", image: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810?auto=format&fit=crop&w=800&q=80" },
        { id: 9, name: "Tandem Fun", price: 1800, category: "Specialty", image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80" },
        { id: 10, name: "Vintage Classic", price: 1100, category: "Classic", image: "https://images.unsplash.com/photo-1487800940032-1cf211187aea?auto=format&fit=crop&w=800&q=80" },
    ];

    const testimonials = [
        { id: 1, name: "Sarah Jenkins", text: "The Mountain Explorer was a beast on the trails! Unforgettable experience.", role: "Adventure Enthusiast", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" },
        { id: 2, name: "Michael Chen", text: "Commuting in the city has never been this stylish. Love the City Cruiser.", role: "Daily Commuter", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
        { id: 3, name: "Emma Wilson", text: "Rented the Tandem for our anniversary. So much fun and great service!", role: "Tourist", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80" },
    ];

    return (
        <div className="flex flex-col gap-24 pb-24 bg-gray-50">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2070&q=80" 
                        alt="Hero Background" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
                </div>
                <div className="relative container mx-auto px-6 h-full flex flex-col justify-center text-white">
                    <span className="text-blue-400 font-bold tracking-wider uppercase mb-4 animate-fade-in">Adventure Awaits</span>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight max-w-4xl animate-slide-up">
                        Discover the World <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">On Two Wheels</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 max-w-2xl text-gray-200 font-light leading-relaxed animate-slide-up-delay">
                        Premium bikes for every path. From rugged mountain trails to smooth city streets, we have the perfect ride for your journey.
                    </p>
                    <div className="flex gap-4 animate-slide-up-delay-2">
                        <Link 
                            href="#bikes" 
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 hover:shadow-blue-500/50 shadow-lg flex items-center gap-2"
                        >
                            Rent Now
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </Link>
                        <Link 
                            href="#about" 
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-10 rounded-full text-lg transition-all border border-white/30"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Bike Listings Section */}
            <section id="bikes" className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Fleet</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-gray-900">Choose Your Ride</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Meticulously maintained high-performance bikes. Whether you need speed, comfort, or durability, we've got you covered.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {bikes.map((bike) => (
                        <div key={bike.id} className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group border border-gray-100 flex flex-col">
                            <div className="relative h-64 overflow-hidden">
                                <img 
                                    src={bike.image} 
                                    alt={bike.name} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wide shadow-sm">
                                    {bike.category}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">{bike.name}</h3>
                                <div className="flex justify-between items-end mt-auto">
                                    <div className="flex flex-col">
                                        <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Daily Rate</span>
                                        <span className="text-3xl font-black text-blue-600">₹{bike.price}</span>
                                    </div>
                                    <button className="bg-gray-900 hover:bg-blue-600 text-white p-3 rounded-xl transition-colors shadow-lg shadow-gray-900/20">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Us Section */}
            <section id="about" className="bg-white py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 transform translate-x-1/4"></div>
                <div className="container mx-auto px-6 relative">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative">
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full blur-2xl"></div>
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-teal-100 rounded-full blur-2xl"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1558981806-ec527fa84c3d?auto=format&fit=crop&w=1200&q=80" 
                                alt="About Us" 
                                className="rounded-3xl shadow-2xl w-full relative z-10 transform hover:rotate-1 transition-transform duration-500"
                            />
                        </div>
                        <div className="lg:w-1/2">
                            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Story</span>
                            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-8 text-gray-900">More Than Just a Rental Service</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Founded in 2023, BikeRentals was born from a simple idea: everyone deserves the freedom of the open road. We're a team of passionate cyclists dedicated to providing the best equipment and routes for your adventure.
                            </p>
                            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                                We don't just rent bikes; we curate experiences. From custom route maps to roadside assistance, we're with you every pedal of the way.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                                    <div className="text-4xl font-black text-blue-600 mb-2">500+</div>
                                    <div className="text-gray-900 font-medium">Happy Customers</div>
                                </div>
                                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                                    <div className="text-4xl font-black text-blue-600 mb-2">50+</div>
                                    <div className="text-gray-900 font-medium">Premium Bikes</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Testimonials</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-gray-900">Rider Stories</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 relative hover:-translate-y-2 transition-transform duration-300">
                            <div className="text-blue-100 text-8xl absolute -top-4 right-8 font-serif opacity-50">"</div>
                            <div className="flex items-center gap-4 mb-6">
                                <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name} 
                                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
                                />
                                <div>
                                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                                    <div className="text-sm text-blue-600 font-medium">{testimonial.role}</div>
                                </div>
                            </div>
                            <p className="text-gray-600 relative z-10 leading-relaxed">
                                {testimonial.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default First;