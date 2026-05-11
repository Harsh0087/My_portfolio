import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen bg-[#fdfaf5] font-serif text-[#2d3748]">

            {/* 1. Header Navigation */}
            <header className="px-6 md:px-12 pt-8 pb-6 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
                <div className="text-3xl font-bold text-[#bfa15f] tracking-tighter font-sans mb-4 md:mb-0">
                    <Link to="/">H<span className="text-gray-900">S</span></Link>
                </div>
                <nav className="flex space-x-6 text-sm font-bold font-sans uppercase text-[#bfa15f] tracking-wide">
                    <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
                    <Link to="/about" className="text-gray-900 border-b-2 border-[#bfa15f] pb-1">About</Link>
                    <Link to="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
                </nav>
            </header>

            {/* 2. Main Content Container */}
            <main className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">

                {/* Left Column: Sticky Profile Summary */}
                <aside className="md:w-1/3">
                    <div className="sticky top-32">
                        <h1 className="text-4xl font-extrabold mb-2 text-gray-900 uppercase tracking-tight">Harshpreet Singh</h1>
                        <h2 className="text-[#bfa15f] font-bold font-sans uppercase tracking-widest text-sm mb-6 pb-6 border-b border-gray-200">
                            Cybersecurity & Software Engineering
                        </h2>

                        <p className="font-sans text-sm leading-relaxed text-gray-600 mb-8">
                            MSc in Cybersecurity graduate with extensive experience in frontend technologies. I specialize in building secure, resilient web applications that don't compromise on performance or aesthetics. By combining advanced threat modelling knowledge with modern development frameworks, I ensure that security is a core feature, not an afterthought.
                        </p>

                        {/* Core Skills Snapshot */}
                        <h3 className="font-bold uppercase tracking-widest text-xs text-gray-900 mb-4">Core Competencies</h3>
                        <div className="flex flex-wrap gap-2 font-sans mb-8">
                            {['ReactJS', 'Vue JS', 'Tailwind CSS', 'AWS (EC2, S3)', 'Threat Modelling', 'Risk Management'].map(skill => (
                                <span key={skill} className="bg-white border border-[#bfa15f] text-[#bfa15f] px-3 py-1 text-xs rounded-full">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Contact Information */}
                        <div className="font-sans text-sm space-y-2 text-gray-500 bg-white p-6 border border-gray-100 rounded shadow-sm">
                            <p className="flex items-center"><span className="w-6">📧</span> Hsinghhh36@gmail.com</p>
                            <p className="flex items-center"><span className="w-6">📱</span> +44 7447331230</p>
                            <p className="flex items-center"><span className="w-6">📍</span> Birmingham, UK</p>
                            <p className="flex items-center mt-4 pt-4 border-t border-gray-100">
                                <a href="https://linkedin.com/in/harsh132287" target="_blank" rel="noreferrer" className="text-[#bfa15f] font-bold hover:text-gray-900 transition">LinkedIn Profile &rarr;</a>
                            </p>
                        </div>
                    </div>
                </aside>

                {/* Right Column: Detailed CV Timeline */}
                <div className="md:w-2/3 space-y-12">

                    {/* Work Experience Section */}
                    <section>
                        <h3 className="text-2xl font-bold mb-6 uppercase border-b-2 border-[#bfa15f] pb-2 inline-block">Professional Experience</h3>

                        <div className="space-y-8 font-sans">
                            {/* Job 1 */}
                            <div className="relative pl-6 border-l-2 border-gray-200 hover:border-[#bfa15f] transition-colors">
                                <div className="absolute w-3 h-3 bg-[#bfa15f] rounded-full -left-[7px] top-1.5 shadow-[0_0_0_4px_#fdfaf5]"></div>
                                <h4 className="text-lg font-bold text-gray-900">Software Engineer Intern</h4>
                                <div className="text-[#bfa15f] font-bold text-sm mb-2">ANTIRE solution PVT. LTD <span className="text-gray-400 font-normal">| India · Mar 2024 – Dec 2024</span></div>
                                <ul className="text-sm text-gray-600 list-disc pl-4 space-y-2">
                                    <li>Architected and deployed responsive web applications using React and Vue.js, ensuring cross-browser compatibility and optimized performance.</li>
                                    <li>Developed high-fidelity UIs using Tailwind CSS and SHAD CN/UI, reducing development time by 10% through reusable component libraries.</li>
                                    <li><strong className="text-gray-800">Performance Optimization:</strong> Improved Google Lighthouse scores by 20% through code-splitting, lazy loading, and efficient CSS utility usage.</li>
                                </ul>
                            </div>

                            {/* Job 2 */}
                            <div className="relative pl-6 border-l-2 border-gray-200 hover:border-[#bfa15f] transition-colors">
                                <div className="absolute w-3 h-3 bg-gray-300 rounded-full -left-[7px] top-1.5 shadow-[0_0_0_4px_#fdfaf5]"></div>
                                <h4 className="text-lg font-bold text-gray-900">Customer Service Associate</h4>
                                <div className="text-[#bfa15f] font-bold text-sm mb-2">Amazon <span className="text-gray-400 font-normal">| India · Aug 2022 - Jan 2023</span></div>
                                <ul className="text-sm text-gray-600 list-disc pl-4 space-y-2">
                                    <li><strong className="text-gray-800">Data Privacy & Compliance:</strong> Strictly adhered to GDPR and internal security protocols to protect sensitive customer PII during high-volume interactions.</li>
                                    <li><strong className="text-gray-800">Identity Verification:</strong> Managed rigorous authentication workflows to prevent Social Engineering attacks; 20% of daily users addressed concerns of unauthorized access or phishing.</li>
                                    <li><strong className="text-gray-800">Technical Troubleshooting:</strong> Diagnosed and resolved complex user-side technical issues across web and mobile platforms for ~120 users/day.</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Education Section */}
                    <section>
                        <h3 className="text-2xl font-bold mb-6 uppercase border-b-2 border-[#bfa15f] pb-2 inline-block">Education</h3>

                        <div className="space-y-6 font-sans">
                            <div className="bg-white p-6 border border-gray-100 rounded shadow-sm">
                                <h4 className="text-lg font-bold text-gray-900">Master’s in Computer Science (Cybersecurity)</h4>
                                <div className="text-[#bfa15f] font-bold text-sm mb-3">Buckinghamshire New University, High Wycombe <span className="text-gray-400 font-normal">| 2025 - 2026</span></div>
                                <p className="text-sm text-gray-600"><strong className="text-gray-800">Dissertation:</strong> Anomaly detection in the cloud system using machine learning on cloud trail logs.</p>
                            </div>

                            <div className="bg-white p-6 border border-gray-100 rounded shadow-sm">
                                <h4 className="text-lg font-bold text-gray-900">Bachelor of Computer Application</h4>
                                <div className="text-[#bfa15f] font-bold text-sm mb-3">Punjabi University, India <span className="text-gray-400 font-normal">| 2020 - 2023</span></div>
                                <p className="text-sm text-gray-600"><strong className="text-gray-800">Project:</strong> Developed a comprehensive Library Management System.</p>
                            </div>
                        </div>
                    </section>

                    {/* Technical Toolkit Section */}
                    <section>
                        <h3 className="text-2xl font-bold mb-6 uppercase border-b-2 border-[#bfa15f] pb-2 inline-block">Technical Toolkit & Achievements</h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                            <div className="bg-gray-900 text-white p-6 rounded shadow-sm">
                                <h4 className="font-bold text-[#bfa15f] uppercase tracking-widest text-xs mb-4">Tools & Infrastructure</h4>
                                <ul className="text-sm space-y-2 text-gray-300 list-disc pl-4">
                                    <li>Cisco Packet Tracer</li>
                                    <li>AWS Console (EC2, S3)</li>
                                    <li>Putty & Wireshark</li>
                                    <li>Jupyter Notebook</li>
                                </ul>
                            </div>

                            <div className="bg-white p-6 border border-[#bfa15f] rounded shadow-sm">
                                <h4 className="font-bold text-gray-900 uppercase tracking-widest text-xs mb-4">Notable Achievements</h4>
                                <ul className="text-sm space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-[#bfa15f] mr-2">🏆</span>
                                        <span>Architected scalable UI components, improving frontend load speeds by 25%.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#bfa15f] mr-2">🏆</span>
                                        <span>Developed a secure, reliable AWS cloud system with 99.9% availability for a banking service.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                </div>
            </main>

            <footer className="mt-12 py-8 text-center text-xs text-gray-400 font-sans border-t border-gray-200">
                <p>&copy; {new Date().getFullYear()} Harshpreet Singh. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default About;