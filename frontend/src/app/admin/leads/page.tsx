'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string | null;
  source_channel: string;
  lead_score: number;
  created_at: string;
}

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  // Authentication check & Fetch leads
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token || token !== 'unitas-secret-admin-token') {
      router.push('/admin/login');
      return;
    }

    const fetchLeads = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/leads', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.status === 401) {
          localStorage.removeItem('adminToken');
          router.push('/admin/login');
          return;
        }
        if (!res.ok) {
          throw new Error('Không thể tải danh sách leads từ server.');
        }
        const data = await res.json();
        // Sort leads by creation date descending
        const sorted = data.sort((a: Lead, b: Lead) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        setLeads(sorted);
      } catch (err: any) {
        setError(err.message || 'Lỗi kết nối server.');
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, [router]);

  const handleRefresh = async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:3001/api/leads', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.status === 401) {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
        return;
      }
      if (!res.ok) throw new Error('Yêu cầu làm mới thất bại.');
      const data = await res.json();
      const sorted = data.sort((a: Lead, b: Lead) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      setLeads(sorted);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  const getPriorityBadge = (score: number) => {
    if (score >= 60) {
      return (
        <span className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-rose-500/10 border border-rose-500/30 text-rose-400">
          Cao (VIP)
        </span>
      );
    } else if (score >= 30) {
      return (
        <span className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400">
          Trung Bình
        </span>
      );
    } else {
      return (
        <span className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-slate-500/10 border border-slate-500/30 text-slate-400">
          Thấp
        </span>
      );
    }
  };

  // Filter leads based on search input
  const filteredLeads = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.phone && l.phone.includes(searchTerm)) ||
      l.source_channel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-[#f8fafc] p-6 md:p-12 font-sans antialiased">
      {/* Background glow effects */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Navigation & Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6">
          <div>
            <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-bold tracking-widest uppercase font-mono mb-2">
              <span>ADMIN PANEL</span>
              <span>//</span>
              <span>UNITAS VIỆT NAM</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-none">
              Quản Lý Yêu Cầu Demo & Tư Vấn
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <a 
              href="http://localhost:1337/admin"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-5 rounded-full bg-slate-900 border border-orange-500/25 hover:border-orange-500 text-xs font-bold uppercase tracking-wider text-orange-400 transition duration-200"
            >
              Cấu Hình Ảnh & Nội Dung (Strapi CMS) ↗
            </a>
            <button 
              onClick={handleRefresh}
              className="py-2.5 px-5 rounded-full bg-slate-900 border border-white/10 hover:border-white text-xs font-bold uppercase tracking-wider text-white transition duration-200"
            >
              Làm Mới
            </button>
            <button 
              onClick={handleLogout}
              className="py-2.5 px-5 rounded-full bg-slate-900 border border-red-500/20 hover:border-red-500 hover:bg-red-500/5 text-xs font-bold uppercase tracking-wider text-red-400 transition duration-200"
            >
              Đăng Xuất
            </button>
            <Link 
              href="/"
              className="py-2.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-xs font-bold uppercase tracking-wider text-white transition duration-200 shadow-md shadow-blue-500/10"
            >
              Xem Trang Chủ →
            </Link>
          </div>
        </div>

        {/* Search widget & total metrics */}
        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <input 
              type="text" 
              placeholder="Tìm kiếm theo Tên, Công ty, Email, SĐT hoặc Phân hệ giải pháp..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 px-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition font-sans"
            />
          </div>
          <div className="md:col-span-4 bg-slate-950 border border-white/5 rounded-xl p-4 flex justify-between items-center">
            <div>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider font-mono block">Tổng số Leads</span>
              <span className="text-2xl font-black text-white mt-1 block">{leads.length}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider font-mono block">Kết quả tìm kiếm</span>
              <span className="text-2xl font-black text-cyan-400 mt-1 block">{filteredLeads.length}</span>
            </div>
          </div>
        </div>

        {/* Leads content table */}
        <div className="bg-slate-950/80 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">
          {loading ? (
            <div className="p-12 text-center text-slate-500 font-mono text-sm">
              <span className="inline-block animate-pulse">Đang tải danh sách từ server...</span>
            </div>
          ) : error ? (
            <div className="p-12 text-center text-rose-400 font-mono text-sm">
              <div>⚠️ Có lỗi xảy ra: {error}</div>
              <button 
                onClick={handleRefresh}
                className="mt-4 px-4 py-2 border border-rose-500/30 hover:bg-rose-500/10 rounded font-bold uppercase tracking-wider text-xs transition"
              >
                Thử lại
              </button>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="p-16 text-center text-slate-500 text-sm">
              <div className="text-lg font-bold text-slate-400 mb-2">Chưa có yêu cầu demo nào</div>
              <p>Các đối tác gửi yêu cầu qua form tư vấn sẽ hiển thị danh sách tại đây.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5 text-xs font-mono uppercase tracking-widest text-slate-400">
                    <th className="py-4 px-6">Thời Gian</th>
                    <th className="py-4 px-6">Thông Tin Liên Hệ</th>
                    <th className="py-4 px-6">Đơn Vị / Doanh Nghiệp</th>
                    <th className="py-4 px-6">Phân Hệ Quan Tâm</th>
                    <th className="py-4 px-6 text-center">Độ Ưu Tiên</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-white/5 transition duration-150">
                      {/* Created date */}
                      <td className="py-4 px-6 whitespace-nowrap text-slate-500 text-xs font-mono">
                        {new Date(lead.created_at).toLocaleString('vi-VN')}
                      </td>
                      {/* Name / Contact */}
                      <td className="py-4 px-6">
                        <div className="font-extrabold text-white">{lead.name}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{lead.email}</div>
                        {lead.phone && <div className="text-cyan-400/80 text-[11px] font-mono mt-0.5">SĐT: {lead.phone}</div>}
                      </td>
                      {/* Company name */}
                      <td className="py-4 px-6">
                        <span className="font-bold text-slate-200">{lead.company}</span>
                      </td>
                      {/* Solution category */}
                      <td className="py-4 px-6">
                        <span className="text-slate-300 font-medium text-xs font-mono bg-blue-500/10 px-2 py-1 rounded border border-blue-500/15">
                          {lead.source_channel}
                        </span>
                      </td>
                      {/* Lead score priority */}
                      <td className="py-4 px-6 whitespace-nowrap text-center">
                        {getPriorityBadge(lead.lead_score)}
                        <span className="text-[10px] text-slate-500 font-mono block mt-1">Score: {lead.lead_score}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
