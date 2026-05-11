import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase'; // Import your database connection

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch posts from Firebase when the page loads
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // Query the 'posts' collection, ordered by newest first
                const postsQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(postsQuery);

                // Transform the Firebase data into a standard array
                const fetchedPosts = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setPosts(fetchedPosts);
            } catch (err) {
                console.error("Error fetching posts:", err);
                setError('Failed to load blog posts.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();
    }, []);

    // Helper function to format the Firebase timestamp into a readable date
    const formatDate = (timestamp) => {
        if (!timestamp) return 'Just now';
        const date = timestamp.toDate();
        return date.toLocaleDateString('en-GB', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-[#fdfaf5] font-serif text-[#2d3748]">

            {/* 1. Header Navigation */}
            <header className="px-6 md:px-12 pt-8 pb-6 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
                <div className="text-3xl font-bold text-[#bfa15f] tracking-tighter font-sans mb-4 md:mb-0">
                    <Link to="/">H<span className="text-gray-900">S</span></Link>
                </div>
                <nav className="flex space-x-6 text-sm font-bold font-sans uppercase text-[#bfa15f] tracking-wide">
                    <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-gray-900 transition-colors">About & Resume</Link>
                    <Link to="/blog" className="text-gray-900 border-b-2 border-[#bfa15f] pb-1">Blog</Link>
                </nav>
            </header>

            {/* 2. Main Content Container */}
            <main className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-extrabold mb-2 text-gray-900 uppercase tracking-tight text-center md:text-left">
                    Insights & Articles
                </h1>
                <p className="font-sans text-gray-500 mb-12 text-center md:text-left">
                    Thoughts on cybersecurity, frontend architecture, and the evolving tech landscape.
                </p>

                {/* Loading State */}
                {isLoading && (
                    <div className="text-center py-12 font-sans text-gray-500 animate-pulse">
                        Loading latest posts...
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded text-center font-sans border border-red-200">
                        {error}
                    </div>
                )}

                {/* Empty State (If no posts exist yet) */}
                {!isLoading && !error && posts.length === 0 && (
                    <div className="text-center py-12 bg-white border border-gray-200 rounded shadow-sm font-sans text-gray-500">
                        No articles published yet. Check back soon!
                    </div>
                )}

                {/* Blog Posts Feed */}
                <div className="space-y-12">
                    {posts.map((post) => (
                        <article key={post.id} className="bg-white p-8 border border-gray-200 rounded shadow-sm hover:shadow-md transition-shadow">
                            <header className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">{post.title}</h2>
                                <time className="text-xs font-sans font-bold text-[#bfa15f] uppercase tracking-widest">
                                    {formatDate(post.createdAt)}
                                </time>
                            </header>

                            <div className="font-sans text-gray-600 leading-relaxed space-y-4 whitespace-pre-wrap">
                                {/* We use whitespace-pre-wrap so your paragraph breaks from the textarea show up correctly! */}
                                {post.content}
                            </div>
                        </article>
                    ))}
                </div>

            </main>

            {/* Footer */}
            <footer className="mt-12 py-8 text-center text-xs text-gray-400 font-sans border-t border-gray-200">
                <p>&copy; {new Date().getFullYear()} Harshpreet Singh. All rights reserved.</p>
            </footer>

        </div>
    );
};

export default Blog;