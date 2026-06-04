import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function AdminDashboard({ headers }) {
  const [subTab, setSubTab] = useState('summary');
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [reservations, setReservations] = useState([]);
  
  // Inline edit state engine controls
  const [editingId, setEditingId] = useState(null);
  const [editRowData, setEditRowData] = useState({});

  // Fetch role authorization variable from active browser session memory
  const currentRole = sessionStorage.getItem('vrs_role') || 'Employee';

  useEffect(() => { 
    fetchAllData(); 
  }, []);

  const fetchAllData = async () => {
    try {
      const [custRes, vehRes, resRes] = await Promise.all([
        axios.get(`${API_URL}/customers`, headers),
        axios.get(`${API_URL}/vehicles`, headers),
        axios.get(`${API_URL}/reservations`, headers)
      ]);
      setCustomers(custRes.data);
      setVehicles(vehRes.data);
      setReservations(resRes.data);
    } catch (err) { 
      alert('Error fetching platform master data entries.'); 
    }
  };

  // ==========================================
  // PROTECTED DELETE LIFECYCLE HOOK
  // ==========================================
  const handleDelete = async (endpoint, id) => {
    if (currentRole !== 'Admin') {
      return alert('Access Denied: You do not have permission to execute deletions.');
    }
    if (!window.confirm(`Are you sure you want to permanently purge record #${id}?`)) return;
    
    try {
      await axios.delete(`${API_URL}/${endpoint}/${id}`, headers);
      alert('Record purged successfully from the system!');
      fetchAllData(); // Re-sync active logs layout grids
    } catch (err) { 
      alert(err.response?.data?.error || 'Failed to complete data deletion.'); 
    }
  };

  // ==========================================
  // PROTECTED UPDATE LIFECYCLE HOOK
  // ==========================================
  const handleSaveEdit = async (endpoint, id) => {
    if (currentRole !== 'Admin') {
      return alert('Access Denied: Admin authorization required to modify entries.');
    }
    try {
      await axios.put(`${API_URL}/${endpoint}/${id}`, editRowData, headers);
      alert('Record updated successfully!');
      setEditingId(null);
      fetchAllData(); // Refresh table state loops
    } catch (err) { 
      alert(err.response?.data?.error || 'Failed to save modifications.'); 
    }
  };

  const startEditing = (id, rowData) => {
    setEditingId(id);
    setEditRowData(rowData);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditRowData({});
  };

  const totalRevenue = reservations.reduce((sum, item) => sum + parseFloat(item.Rental_Fee || 0), 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-slate-200 max-w-2xl mx-auto screen-full overflow-y-auto">
      {/* Workspace Header Row */}
      <div className="flex justify-between items-center border-b border-slate-200 pb-4 mb-4">
        <h2 className="text-xl font-bold text-slate-800">🛡️ Administrative Action Workspace</h2>
       
      </div>

      {/* Internal Panel Sub Navigation Controls */}
      <div className="flex flex-wrap gap-2 mb-6 border-b pb-3">
        {['summary', 'customers', 'vehicles', 'reservations'].map((tab) => (
          <button
            key={tab}
            onClick={() => { setSubTab(tab); cancelEditing(); }}
            className={`px-4 py-2 text-sm font-semibold rounded capitalize transition ${
              subTab === tab ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab === 'summary' ? '📊 Health Statistics' : `${tab} List`}
          </button>
        ))}
      </div>
      

      {/* SUBTAB VIEW 1: PLATFORM OVERVIEW SUMMARY CARD DECKS */}
      {subTab === 'summary' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-5 rounded border border-slate-200 border-l-4 border-l-blue-600 shadow-sm">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Customers</h4>
            <p className="text-2xl font-bold mt-1 text-slate-800">{customers.length} Accounts</p>
          </div>
          <div className="bg-slate-50 p-5 rounded border border-slate-200 border-l-4 border-l-yellow-500 shadow-sm">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Fleet Registry</h4>
            <p className="text-2xl font-bold mt-1 text-slate-800">{vehicles.length} Units</p>
          </div>
          <div className="bg-slate-50 p-5 rounded border border-slate-200 border-l-4 border-l-purple-500 shadow-sm">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Bookings</h4>
            <p className="text-2xl font-bold mt-1 text-slate-800">{reservations.length} Orders</p>
          </div>
          <div className="bg-slate-50 p-5 rounded border border-slate-200 border-l-4 border-l-emerald-600 shadow-sm">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Gross Billings</h4>
            <p className="text-2xl font-bold mt-1 text-slate-800">${totalRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      {/* 1. CUSTOMERS SUBTAB CONTROL LOOP */}
      {subTab === 'customers' && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase text-slate-700 font-bold">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">National ID</th>
                <th className="px-4 py-3">Full Name</th>
                <th className="px-4 py-3">Phone</th>
                {currentRole === 'Admin' && <th className="px-4 py-3 text-center">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-900">#{c.id}</td>
                  <td className="px-4 py-3">
                    {editingId === c.id ? 
                      <input type="text" className="p-1 border border-slate-300 rounded text-xs w-full max-w-xs focus:ring-2 focus:ring-blue-500 outline-none" value={editRowData.national_id || ''} onChange={e => setEditRowData({...editRowData, national_id: e.target.value})} /> 
                      : c.national_id}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === c.id ? 
                      <input type="text" className="p-1 border border-slate-300 rounded text-xs w-full max-w-xs focus:ring-2 focus:ring-blue-500 outline-none" value={editRowData.full_name || ''} onChange={e => setEditRowData({...editRowData, full_name: e.target.value})} /> 
                      : c.full_name}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === c.id ? 
                      <input type="text" className="p-1 border border-slate-300 rounded text-xs w-full max-w-xs focus:ring-2 focus:ring-blue-500 outline-none" value={editRowData.phone || ''} onChange={e => setEditRowData({...editRowData, phone: e.target.value})} /> 
                      : c.phone}
                  </td>
                  {currentRole === 'Admin' && (
                    <td className="px-4 py-3 text-center space-x-1 whitespace-nowrap">
                      {editingId === c.id ? (
                        <>
                          <button onClick={() => handleSaveEdit('customers', c.id)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1 px-2.5 rounded text-xs transition">Save</button>
                          <button onClick={cancelEditing} className="bg-slate-500 hover:bg-slate-600 text-white font-bold py-1 px-2.5 rounded text-xs transition">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEditing(c.id, c)} className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-2.5 rounded text-xs transition">Edit</button>
                          <button onClick={() => handleDelete('customers', c.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-2.5 rounded text-xs transition">Delete</button>
                        </>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
