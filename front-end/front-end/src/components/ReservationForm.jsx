import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function ReservationForm({ headers }) {
  const [form, setForm] = useState({ customer_id: '', vehicle_id: '', reservation_date: '', start_date: '', end_date: '', reservation_status: 'Confirmed', return_date: '', rental_fee: '', rental_status: 'Pending' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, return_date: form.return_date || null, rental_fee: form.rental_fee || 0 };
    try {
      await axios.post(`${API_URL}/reservations`, payload, headers);
      alert('Rental contract successfully saved!');
      setForm({ customer_id: '', vehicle_id: '', reservation_date: '', start_date: '', end_date: '', reservation_status: 'Confirmed', return_date: '', rental_fee: '', rental_status: 'Pending' });
    } catch (err) { alert(err.response?.data?.error || 'Failed saving contract'); }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-slate-200 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">
        📅 Create Vehicle Reservation Rental Booking
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Foreign Key ID References */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Customer ID</label>
            <input 
              type="number" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.customer_id} 
              onChange={e => setForm({...form, customer_id: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Vehicle ID</label>
            <input 
              type="number" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.vehicle_id} 
              onChange={e => setForm({...form, vehicle_id: e.target.value})} 
            />
          </div>
        </div>

        {/* Core Operational Dates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Reservation Date</label>
            <input 
              type="date" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.reservation_date} 
              onChange={e => setForm({...form, reservation_date: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Rental Start Date</label>
            <input 
              type="date" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.start_date} 
              onChange={e => setForm({...form, start_date: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Rental End Date</label>
            <input 
              type="date" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.end_date} 
              onChange={e => setForm({...form, end_date: e.target.value})} 
            />
          </div>
        </div>

        {/* Financials & Return Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Actual Return Date</label>
            <input 
              type="date" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.return_date} 
              onChange={e => setForm({...form, return_date: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Calculated Rental Fee</label>
            <input 
              type="number" 
              step="0.01" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.rental_fee} 
              onChange={e => setForm({...form, rental_fee: e.target.value})} 
            />
          </div>
        </div>

        {/* Status Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Reservation Status</label>
            <select 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.reservation_status} 
              onChange={e => setForm({...form, reservation_status: e.target.value})}
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Rental Status</label>
            <select 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.rental_status} 
              onChange={e => setForm({...form, rental_status: e.target.value})}
            >
              <option value="Pending">Pending</option>
              <option value="Active">Active</option>
              <option value="Returned">Returned</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Submit Actions Button */}
        <div className="pt-4">
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded shadow-sm transition"
          >
            Save Rental Reservation
          </button>
        </div>
      </form>
    </div>
  );
}
