import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase'; // Imports the Firebase setup we made earlier

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // This is where the magic happens: asking Firebase to verify you!
            await signInWithEmailAndPassword(auth, email, password);

            // If successful, redirect to the hidden dashboard
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            setError('Invalid email or password. Access denied.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fdfaf5] flex flex-col justify-center items-center font-serif text-[#2d3748]">

            <div className="mb-8 text-center">
                <div className="text-4xl font-bold text-[#bfa15f] tracking-tighter font-sans mb-2">
                    H<span className="text-gray-900">S</span>
                </div>
                <h1 className="text-2xl uppercase tracking-widest text-gray-600 font-bold">Admin Portal</h1>
            </div>

            <div className="w-full max-w-md bg-white border-2 border-[#bfa15f] rounded-lg shadow-sm p-8">
                <h2 className="text-2xl font-bold mb-6 text-center border-b pb-4 uppercase">Sign In</h2>

                {error && (
                    <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 font-sans text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6 font-sans">

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700" htmlFor="email">
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#bfa15f] focus:ring-1 focus:ring-[#bfa15f] transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700" htmlFor="password">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#bfa15f] focus:ring-1 focus:ring-[#bfa15f] transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#bfa15f] text-white font-bold py-3 px-4 rounded hover:bg-[#a68a4a] transition-colors uppercase tracking-wider mt-4 disabled:opacity-50"
                    >
                        {isLoading ? 'Verifying...' : 'Access Dashboard'}
                    </button>

                </form>
            </div>

            <div className="mt-8 font-sans">
                <a href="/" className="text-[#bfa15f] hover:text-[#a68a4a] text-sm font-bold flex items-center transition-colors">
                    &larr; Return to Portfolio
                </a>
            </div>

        </div>
    );
};

export default Login;