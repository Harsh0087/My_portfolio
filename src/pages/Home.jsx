import React from 'react';
import { Link } from 'react-router-dom';
import myProfilePic from '../assets/pic.jpeg';

const Home = () => {
    return (
        <div className="min-h-screen bg-[#fdfaf5] p-6 md:p-12 font-serif text-[#2d3748] flex flex-col">

            {/* 1. Minimalist Header Navigation */}
            <header className="flex flex-col md:flex-row justify-between items-center mb-16 border-b border-gray-200 pb-6 space-y-4 md:space-y-0">
                <nav className="flex flex-wrap justify-center space-x-6 text-sm font-bold font-sans uppercase text-[#bfa15f] tracking-wide">
                    <Link to="/" className="text-gray-900 border-b-2 border-[#bfa15f] pb-1">Home</Link>
                    <a href="/about" className="hover:text-gray-900 transition-colors">About</a>
                    
                    <Link to="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
                </nav>

                <div className="flex items-center space-x-6">
                    <Link to="/admin" className="text-xs font-sans font-bold text-gray-400 hover:text-[#bfa15f] transition-colors uppercase tracking-widest">
                        Admin
                    </Link>
                    {/* Custom Logo HS */}
                    <div className="text-4xl font-bold text-[#bfa15f] tracking-tighter font-sans">
                        H<span className="text-gray-900">S</span>
                    </div>
                </div>
            </header>
            

            {/* 2. Focused Hero Section */}
            <main className="flex-grow flex flex-col justify-center items-center text-center max-w-4xl mx-auto px-4 mt-8 md:mt-0">
                {/* Profile Picture Placeholder */}
                <div className="mb-8 relative group">
                    {/* Outer decorative ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-[#bfa15f] scale-105 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>

                    {/* REPLACE the src below with your actual image path later */}
                    <img
                        src={myProfilePic}
                        alt="Harshpreet Singh"
                        className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover shadow-md relative z-10 border-4 border-white"
                    />
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gray-900 tracking-tight uppercase">
                    Harshpreet Singh
                </h1>

                <h2 className="text-lg md:text-2xl text-[#bfa15f] uppercase tracking-widest font-sans mb-8 font-bold">
                    Cybersecurity Specialist & Software Engineer
                </h2>

                {/* Core Value Proposition */}
                <p className="text-lg md:text-xl leading-relaxed font-sans text-gray-600 mb-12 max-w-2xl mx-auto">
                    I build secure, resilient web applications that never compromise on performance or aesthetics. By merging advanced threat modelling with modern frontend architecture, I ensure security is a core feature—not an afterthought.
                </p>

                {/* 3. Primary Calls to Action */}
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 font-sans w-full sm:w-auto">
                    <a href="/about" className="bg-gray-900 text-white px-8 py-4 rounded font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors shadow-sm text-center">
                        View About me
                    </a>
                    <a href="https://www.linkedin.com/in/harsh132287" target="_blank" rel="noreferrer" className="border-2 border-[#bfa15f] text-[#bfa15f] px-8 py-4 rounded font-bold uppercase tracking-widest text-sm hover:bg-[#bfa15f] hover:text-white transition-colors text-center">
                        Get In Touch
                    </a>
                </div>

            </main>

            {/* 4. Clean Footer with Contact Info */}
            <footer className="mt-20 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center font-sans text-sm text-gray-500">
                <div className="flex space-x-6 mb-4 md:mb-0">
                    <a href="mailto:Hsinghhh36@gmail.com" className="hover:text-[#bfa15f] transition-colors">Hsinghhh36@gmail.com</a>
                    <a href="https://linkedin.com/in/harsh132287" target="_blank" rel="noreferrer" className="hover:text-[#bfa15f] transition-colors">LinkedIn</a>
                </div>
                <p>&copy; {new Date().getFullYear()} Harshpreet Singh. Birmingham, UK.</p>
            </footer>

        </div>
    );
};

export default Home;