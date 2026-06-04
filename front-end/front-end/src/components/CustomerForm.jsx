import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function CustomerForm({ headers }) {
  const [form, setForm] = useState({ national_id: '', full_name: '', phone: '', email: '', address: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/customers`, form, headers);
      alert('Customer record successfully stored!');
      setForm({ national_id: '', full_name: '', phone: '', email: '', address: '' });
    } catch (err) { alert(err.response?.data?.error || 'Failed saving customer'); }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Add New System Customer</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col"><label className="font-semibold text-slate-700">National ID</label><input type="text" className="p-2 border border-slate-300 rounded mt-1" required value={form.national_id} onChange={e => setForm({...form, national_id: e.target.value})} /></div>
        <div className="flex flex-col"><label className="font-semibold text-slate-700">Full Name</label><input type="text" className="p-2 border border-slate-300 rounded mt-1" required value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} /></div>
        <div className="flex flex-col"><label className="font-semibold text-slate-700">Phone Number</label><input type="text" className="p-2 border border-slate-300 rounded mt-1" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
        <div className="flex flex-col"><label className="font-semibold text-slate-700">Email Address</label><input type="email" className="p-2 border border-slate-300 rounded mt-1" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
        <div className="flex flex-col"><label className="font-semibold text-slate-700">Physical Address</label><input type="text" className="p-2 border border-slate-300 rounded mt-1" value={form.address} onChange={e => setForm({...form, address: e.target.value})} /></div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition">Save Customer Record</button>
      </form>
    </div>
  );
}
