'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Upload, BarChart, FileVideo, CheckCircle } from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'upload' | 'stats'>('upload');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-16 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-red-600">Admin Dashboard</h1>
        
        <div className="flex gap-4 mb-8">
           <button 
             onClick={() => setActiveTab('upload')}
             className={`px-4 py-2 rounded flex items-center gap-2 transition ${activeTab === 'upload' ? 'bg-red-600 text-white' : 'bg-[#181818] text-gray-400 hover:bg-[#252525]'}`}
           >
             <Upload size={18} /> Upload Drama
           </button>
           <button 
             onClick={() => setActiveTab('stats')}
             className={`px-4 py-2 rounded flex items-center gap-2 transition ${activeTab === 'stats' ? 'bg-red-600 text-white' : 'bg-[#181818] text-gray-400 hover:bg-[#252525]'}`}
           >
             <BarChart size={18} /> View Statistics
           </button>
        </div>

        {activeTab === 'upload' ? (
          <div className="bg-[#181818] p-8 rounded-lg max-w-2xl">
             <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
               <FileVideo className="text-red-500" /> Upload New Content
             </h2>
             
             {success && (
               <div className="bg-green-900/50 text-green-400 p-4 rounded mb-6 flex items-center gap-2">
                 <CheckCircle size={20} /> Upload Successful!
               </div>
             )}
             
             <form onSubmit={handleUpload} className="space-y-4">
                <div>
                   <label className="block text-sm text-gray-400 mb-1">Drama Title</label>
                   <input type="text" className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white focus:border-red-600 outline-none" placeholder="Enter title..." required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm text-gray-400 mb-1">Category</label>
                      <select className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white outline-none">
                         <option>Korean Drama</option>
                         <option>Chinese Drama</option>
                         <option>Indonesian Drama</option>
                      </select>
                   </div>
                   <div>
                      <label className="block text-sm text-gray-400 mb-1">Episodes</label>
                      <input type="number" className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white outline-none" placeholder="Total episodes" />
                   </div>
                </div>
                
                <div>
                   <label className="block text-sm text-gray-400 mb-1">Cover Image URL</label>
                   <input type="url" className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white outline-none" placeholder="https://..." />
                </div>
                
                <div>
                   <label className="block text-sm text-gray-400 mb-1">Video Source (m3u8/mp4)</label>
                   <input type="url" className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white outline-none" placeholder="https://..." />
                </div>
                
                <div>
                   <label className="block text-sm text-gray-400 mb-1">Description</label>
                   <textarea className="w-full bg-[#333] border border-gray-700 rounded p-2 text-white outline-none h-32" placeholder="Synopsis..."></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={uploading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   {uploading ? 'Uploading...' : 'Publish Drama'}
                </button>
             </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* Stats Cards */}
             <div className="bg-[#181818] p-6 rounded-lg">
                <h3 className="text-gray-400 text-sm mb-2">Total Views</h3>
                <p className="text-4xl font-bold text-white">1,234,567</p>
                <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 w-[70%]"></div>
                </div>
                <p className="text-xs text-green-500 mt-2">+12% from last month</p>
             </div>
             
             <div className="bg-[#181818] p-6 rounded-lg">
                <h3 className="text-gray-400 text-sm mb-2">Active Users</h3>
                <p className="text-4xl font-bold text-white">45,201</p>
                <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-[45%]"></div>
                </div>
                <p className="text-xs text-blue-500 mt-2">+5% new registrations</p>
             </div>
             
             <div className="bg-[#181818] p-6 rounded-lg">
                <h3 className="text-gray-400 text-sm mb-2">Content Uploaded</h3>
                <p className="text-4xl font-bold text-white">892</p>
                <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-red-500 w-[80%]"></div>
                </div>
                <p className="text-xs text-red-500 mt-2">+12 new this week</p>
             </div>
             
             {/* Recent Activity Table Mock */}
             <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#181818] p-6 rounded-lg mt-4">
                <h3 className="text-xl font-bold mb-4">Top Performing Content</h3>
                <table className="w-full text-left text-sm text-gray-400">
                   <thead className="border-b border-gray-700">
                      <tr>
                         <th className="pb-2">Title</th>
                         <th className="pb-2">Views</th>
                         <th className="pb-2">Rating</th>
                         <th className="pb-2">Trend</th>
                      </tr>
                   </thead>
                   <tbody>
                      <tr className="border-b border-gray-800">
                         <td className="py-3 text-white">Mata Surgawi Terbuka</td>
                         <td className="py-3">770,893</td>
                         <td className="py-3 text-green-500">9.8</td>
                         <td className="py-3 text-green-500">↑</td>
                      </tr>
                      <tr className="border-b border-gray-800">
                         <td className="py-3 text-white">Flash Marriage</td>
                         <td className="py-3">540,120</td>
                         <td className="py-3 text-green-500">9.5</td>
                         <td className="py-3 text-green-500">↑</td>
                      </tr>
                      <tr className="border-b border-gray-800">
                         <td className="py-3 text-white">Love in the City</td>
                         <td className="py-3">320,400</td>
                         <td className="py-3 text-yellow-500">8.9</td>
                         <td className="py-3 text-red-500">↓</td>
                      </tr>
                   </tbody>
                </table>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
