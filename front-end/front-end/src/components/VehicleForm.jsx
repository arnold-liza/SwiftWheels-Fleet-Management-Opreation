import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function VehicleForm({ headers }) {
  const [form, setForm] = useState({ plate_number: '', brand: '', model: '', year: '', vehicle_type: '', purchase_price: '', status: 'Available' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/vehicles`, form, headers);
      alert('Vehicle registration successfully stored!');
      setForm({ plate_number: '', brand: '', model: '', year: '', vehicle_type: '', purchase_price: '', status: 'Available' });
    } catch (err) { alert(err.response?.data?.error || 'Failed saving vehicle'); }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-slate-200 max-w-2xl mx-auto">
      <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">
        🚗 Register New System Vehicle
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col">
          <label className="font-semibold text-slate-700 mb-1">Plate Number</label>
          <input 
            type="text" 
            className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
            required 
            value={form.plate_number} 
            onChange={e => setForm({...form, plate_number: e.target.value})} 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Brand</label>
            <input 
              type="text" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.brand} 
              onChange={e => setForm({...form, brand: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Model</label>
            <input 
              type="text" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              required 
              value={form.model} 
              onChange={e => setForm({...form, model: e.target.value})} 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Year</label>
            <input 
              type="number" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.year} 
              onChange={e => setForm({...form, year: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Vehicle Type</label>
            <input 
              type="text" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              placeholder="e.g. Sedan, SUV"
              value={form.vehicle_type} 
              onChange={e => setForm({...form, vehicle_type: e.target.value})} 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Purchase Price</label>
            <input 
              type="number" 
              step="0.01" 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.purchase_price} 
              onChange={e => setForm({...form, purchase_price: e.target.value})} 
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-slate-700 mb-1">Current Status</label>
            <select 
              className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition"
              value={form.status} 
              onChange={e => setForm({...form, status: e.target.value})}
            >
              <option value="Available">Available</option>
              <option value="Rented">Rented</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded shadow-sm transition"
          >
            Save Vehicle Record
          </button>
        </div>
      </form>
    </div>
  );
}
