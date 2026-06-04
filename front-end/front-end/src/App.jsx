import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 
import Auth from './components/Auth'; 
import CustomerForm from './components/CustomerForm'; 
import VehicleForm from './components/VehicleForm'; 
import ReservationForm from './components/ReservationForm'; 
import Report from './components/Report'; 
import AdminDashboard from './components/AdminDashboard'; 

export const API_URL = 'http://localhost:3000/api'; 

export default function App() { 
  const [token, setToken] = useState(sessionStorage.getItem('vrs_token') || ''); 
  const [username, setUsername] = useState(sessionStorage.getItem('vrs_user') || ''); 
  const [role, setRole] = useState(sessionStorage.getItem('vrs_role') || ''); 
  const [activeTab, setActiveTab] = useState('customerForm'); 
  const [reportData, setReportData] = useState({ generatedAt: '', data: [] });
  
  // State to track if mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false); 

  useEffect(() => { 
    if (token && username && role) { 
      sessionStorage.setItem('vrs_token', token); 
      sessionStorage.setItem('vrs_user', username); 
      sessionStorage.setItem('vrs_role', role); 
    } else { 
      sessionStorage.clear(); 
    } 
  }, [token, username, role]); 

  const getAuthHeaders = () => ({ headers: { Authorization: `Bearer ${token}` } }); 

  const handleLogout = () => { 
    setToken(''); 
    setUsername(''); 
    setRole(''); 
    setIsMenuOpen(false);
  }; 

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setIsMenuOpen(false); // Close mobile menu on click
  };

  const loadReportData = async () => { 
    try { 
      const res = await axios.get(`${API_URL}/reports/rental-summary`, getAuthHeaders()); 
      setReportData({ generatedAt: new Date(res.data.generated_at).toLocaleString(), data: res.data.data }); 
      setActiveTab('printReport'); 
      setIsMenuOpen(false);
    } catch (err) { 
      alert(err.response?.data?.error || 'Could not pull report dataset.'); 
    } 
  }; 

  if (!token) { 
    return <Auth setToken={setToken} setUsername={setUsername} setRole={setRole} setActiveTab={setActiveTab} />; 
  } 

  return ( 
    <> 
      <div className="min-h-screen bg-slate-50 text-slate-800"> 
        
        {/* Responsive Header */}
        <header className="no-print bg-slate-900 text-white px-4 md:px-8 py-4 relative shadow-md">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            
            {/* Title / User info */}
            <div className="font-medium text-lg md:text-xl"> 
              Fleet Management 
              <span className="block md:inline text-yellow-400 font-bold md:ml-2">
                {username} ({role})
              </span> 
            </div> 

            {/* Mobile Hamburger Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2 text-white hover:bg-slate-800 rounded focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-2 items-center"> 
              {role === 'Admin' && ( 
                <button onClick={() => handleTabChange('adminDashboard')} className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-3 py-2 rounded border border-dashed border-purple-400 transition text-sm lg:text-base" > 
                  🔒 Admin Panel 
                </button> 
              )} 
              <button onClick={() => handleTabChange('customerForm')} className="bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded transition text-sm lg:text-base">Add Customer</button> 
              <button onClick={() => handleTabChange('vehicleForm')} className="bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded transition text-sm lg:text-base">Add Vehicle</button> 
              <button onClick={() => handleTabChange('reservationForm')} className="bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded transition text-sm lg:text-base">New Reservation</button> 
              <button onClick={loadReportData} className="bg-emerald-600 hover:bg-emerald-500 px-3 py-2 rounded transition font-medium text-sm lg:text-base">Generate Report</button> 
              <button onClick={handleLogout} className="bg-red-600 hover:bg-red-500 px-3 py-2 rounded transition text-sm lg:text-base">Logout</button> 
            </div> 
          </div>

          {/* Mobile Dropdown Navigation Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-t border-slate-800 p-4 z-50 flex flex-col gap-2 shadow-xl animate-fadeIn">
              {role === 'Admin' && ( 
                <button onClick={() => handleTabChange('adminDashboard')} className="w-full text-left bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-3 rounded border border-dashed border-purple-400 transition" > 
                  🔒 Admin Activity Panel 
                </button> 
              )} 
              <button onClick={() => handleTabChange('customerForm')} className="w-full text-left bg-slate-800 hover:bg-slate-700 px-4 py-3 rounded transition">Add Customer</button> 
              <button onClick={() => handleTabChange('vehicleForm')} className="w-full text-left bg-slate-800 hover:bg-slate-700 px-4 py-3 rounded transition">Add Vehicle</button> 
              <button onClick={() => handleTabChange('reservationForm')} className="w-full text-left bg-slate-800 hover:bg-slate-700 px-4 py-3 rounded transition">New Reservation</button> 
              <button onClick={loadReportData} className="w-full text-left bg-emerald-600 hover:bg-emerald-500 px-4 py-3 rounded transition font-medium">Generate Report</button> 
              <button onClick={handleLogout} className="w-full text-left bg-red-600 hover:bg-red-500 px-4 py-3 rounded transition">Logout</button> 
            </div>
          )}
        </header> 

        {/* Fluid Main Container */}
        <main className="p-4 md:p-8 max-w-7xl mx-auto w-full overflow-x-hidden"> 
          {activeTab === 'adminDashboard' && role === 'Admin' && <AdminDashboard headers={getAuthHeaders()} />} 
          {activeTab === 'customerForm' && <CustomerForm headers={getAuthHeaders()} />} 
          {activeTab === 'vehicleForm' && <VehicleForm headers={getAuthHeaders()} />} 
          {activeTab === 'reservationForm' && <ReservationForm headers={getAuthHeaders()} />} 
          {activeTab === 'printReport' && <Report report={reportData} />} 
        </main> 
      </div> 
    </> 
  ); 
}
