import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';

const Dashboard = () => {
    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [content, setContent] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    // Security Check: Kick out anyone who isn't logged in
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (!user) {
                navigate('/admin'); // Redirect to login if not authenticated
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            // Add a new document to the 'posts' collection in Firestore
            await addDoc(collection(db, 'posts'), {
                title: title,
                excerpt: excerpt,
                content: content,
                createdAt: serverTimestamp(), // Firebase handles the exact date/time
            });

            setStatus({ type: 'success', message: 'Blog post published successfully!' });

            // Clear the form
            setTitle('');
            setExcerpt('');
            setContent('');
        } catch (error) {
            console.error("Error adding document: ", error);
            setStatus({ type: 'error', message: 'Failed to publish post. Try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fdfaf5] font-serif text-[#2d3748]">

            {/* Dashboard Header */}
            <header className="px-6 md:px-12 pt-8 pb-6 border-b border-gray-200 flex justify-between items-center bg-white shadow-sm">
                <div className="text-2xl font-bold text-[#bfa15f] tracking-tighter font-sans">
                    H<span className="text-gray-900">S</span> <span className="text-gray-400 text-lg uppercase tracking-widest ml-2 font-normal">Admin</span>
                </div>
                <button
                    onClick={handleLogout}
                    className="text-sm font-bold font-sans uppercase text-gray-500 hover:text-red-600 transition-colors"
                >
                    Sign Out
                </button>
            </header>

            {/* Main Content */}
            <main className="max-w-3xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-extrabold mb-8 text-gray-900 uppercase tracking-tight border-b-2 border-[#bfa15f] pb-2 inline-block">
                    Create New Post
                </h1>

                {/* Status Messages */}
                {status.message && (
                    <div className={`p-4 rounded mb-6 font-sans text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {status.message}
                    </div>
                )}

                {/* Blog Post Form */}
                <form onSubmit={handleSubmit} className="space-y-6 font-sans bg-white p-8 rounded shadow-sm border border-gray-100">

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Post Title</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#bfa15f] focus:ring-1 focus:ring-[#bfa15f]"
                            placeholder="E.g., The Future of Threat Modelling"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Short Excerpt (Summary)</label>
                        <textarea
                            required
                            rows="2"
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#bfa15f] focus:ring-1 focus:ring-[#bfa15f]"
                            placeholder="A brief 1-2 sentence summary for the main blog page..."
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Main Content</label>
                        <textarea
                            required
                            rows="10"
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#bfa15f] focus:ring-1 focus:ring-[#bfa15f]"
                            placeholder="Write your full blog post here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#bfa15f] text-white font-bold py-4 px-4 rounded hover:bg-[#a68a4a] transition-colors uppercase tracking-widest mt-4 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Publishing...' : 'Publish Post'}
                    </button>
                </form>
            </main>

        </div>
    );
};

export default Dashboard;