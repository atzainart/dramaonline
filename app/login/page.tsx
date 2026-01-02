'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Not really used but for UI
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const { login, register } = useAuthStore();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      register(email, name);
    } else {
      login(email, name || 'User'); // Mock name if login
    }
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
      <div className="bg-black/80 p-16 rounded-md w-full max-w-md">
        <h2 className="text-3xl font-bold mb-8 text-white">
          {isRegister ? 'Sign Up' : 'Sign In'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <input
              type="text"
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545]"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545]"
            required
          />
          <button
            type="submit"
            className="bg-red-600 py-3 rounded text-white font-bold mt-4 hover:bg-red-700 transition"
          >
            {isRegister ? 'Sign Up' : 'Sign In'}
          </button>
        </form>
        <p className="text-gray-400 mt-4 text-sm">
          {isRegister ? 'Already have an account?' : 'New to Netflix-ish?'}{' '}
          <span
            onClick={() => setIsRegister(!isRegister)}
            className="text-white cursor-pointer hover:underline"
          >
            {isRegister ? 'Sign in now.' : 'Sign up now.'}
          </span>
        </p>
      </div>
    </div>
  );
}
