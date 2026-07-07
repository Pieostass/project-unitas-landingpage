'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:3001/api/leads/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      
      if (res.ok && data.success) {
        localStorage.setItem('adminToken', data.token);
        router.push('/admin/leads');
      } else {
        setError(data.message || 'Sai tên đăng nhập hoặc mật khẩu.');
      }
    } catch (err) {
      setError('Lỗi kết nối máy chủ quản trị.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-[#f8fafc] flex flex-col justify-center items-center p-6 relative font-sans">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-950/80 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl relative">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center font-black text-white text-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] mx-auto mb-4">
            U
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Đăng Nhập Admin</h2>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-wider font-mono">UNITAS VIETNAM PORTAL</p>
        </div>

        {error && (
          <div className="mb-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 p-3 rounded-lg text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Tên đăng nhập</label>
            <input 
              type="text"
              required
              placeholder="Nhập tên đăng nhập..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-slate-900 border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-blue-500 transition placeholder-slate-600"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Mật khẩu</label>
            <input 
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-900 border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-blue-500 transition placeholder-slate-600"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold transition rounded-lg text-sm uppercase tracking-wider font-mono shadow-md shadow-blue-500/10 disabled:opacity-50"
          >
            {loading ? 'Đang xác thực...' : 'Đăng Nhập'}
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-white/5">
          <Link href="/" className="text-xs text-slate-500 hover:text-white transition">
            ← Quay lại Trang Chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
