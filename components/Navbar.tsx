'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Search, Bell, User, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-[#141414] bg-opacity-90' : 'bg-transparent'
      }`}
    >
      <div className="px-4 md:px-16 py-4 flex flex-row items-center justify-between transition-all duration-500">
        <div className="flex flex-row items-center gap-8">
          <Link href="/" className="text-red-600 font-bold text-2xl">
            NETFLIX-ISH
          </Link>
          <div className="hidden md:flex flex-row gap-4 text-sm text-gray-300">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <Link href="/profile" className="hover:text-white transition">
              My List
            </Link>
            <Link href="/profile" className="hover:text-white transition">
              History
            </Link>
          </div>
        </div>

        <div className="flex flex-row items-center gap-4 text-white">
          <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          
          {user ? (
            <div className="flex items-center gap-2 group relative cursor-pointer">
              <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center overflow-hidden">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="hidden group-hover:block absolute top-8 right-0 bg-black border border-gray-700 p-2 rounded w-32">
                 <p className="text-xs text-gray-400 px-2 py-1 truncate">{user.name}</p>
                 <Link href="/profile" className="flex items-center gap-2 text-sm hover:text-white px-2 py-1 w-full transition">
                    <User size={14} /> Profile
                 </Link>
                 <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:text-red-500 px-2 py-1 w-full text-left transition">
                    <LogOut size={14} /> Logout
                 </button>
              </div>
            </div>
          ) : (
            <Link href="/login" className="bg-red-600 px-4 py-1 rounded hover:bg-red-700 transition text-sm">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
