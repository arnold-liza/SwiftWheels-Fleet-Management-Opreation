import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function Auth({ setToken, setUsername, setRole, setActiveTab }) {
  // Controls the current view: 'login', 'register', or 'forgot'
  const [authMode, setAuthMode] = useState('login'); 
  const [form, setForm] = useState({ username: '', password: '', role: 'Employee', email: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Handle Forgot Password mode
    if (authMode === 'forgot') {
      if (!form.email) return alert('Please enter your email address');
      try {
        await axios.post(`${API_URL}/auth/forgot-password`, { email: form.email });
        alert('Password reset link has been sent to your email!');
        setForm({ ...form, email: '' });
        setAuthMode('login');
      } catch (err) {
        alert(err.response?.data?.error || 'Failed to send reset link.');
      }
      return;
    }

    // 2. Handle Login or Register mode
    if (!form.username || !form.password) return alert('Please enter all fields');
    const path = authMode === 'login' ? '/auth/login' : '/auth/register';
    
    try {
      const res = await axios.post(`${API_URL}${path}`, {
        username: form.username,
        password: form.password,
        role: form.role
      });
      
      if (authMode === 'login') {
        setToken(res.data.token);
        setUsername(form.username);
        setRole(form.role || 'Employee'); 
        setActiveTab('customerForm');
      } else {
        alert('Registration complete! Moving to login.');
        setAuthMode('login');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Authentication process failed.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md border border-slate-200">
        
        {/* Dynamic Form Title */}
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">
          {authMode === 'login' && 'Login to VRS Account'}
          {authMode === 'register' && 'Register New User Account in VRS'}
          {authMode === 'forgot' && 'Reset Your Password to VRS Account'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Forgot Password view: Displays Email field only */}
          {authMode === 'forgot' ? (
            <div className="flex flex-col">
              <label className="font-semibold text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your registered email"
                className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                value={form.email} 
                onChange={e => setForm({...form, email: e.target.value})} 
              />
            </div>
          ) : (
            <>
              {/* Standard Login and Registration fields */}
              <div className="flex flex-col">
                <label className="font-semibold text-slate-700 mb-1">Username</label>
                <input 
                  type="text" 
                  className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  value={form.username} 
                  onChange={e => setForm({...form, username: e.target.value})} 
                />
              </div>
              <div className="flex flex-col">
                <label className="font-semibold text-slate-700 mb-1">Password</label>
                <input 
                  type="password" 
                  className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  value={form.password} 
                  onChange={e => setForm({...form, password: e.target.value})} 
                />
              </div>
              
              {/* "Forgot Password" link option positioned right below the Password input */}
              {authMode === 'login' && (
                <div className="text-right">
                  <button 
                    type="button"
                    className="text-xs text-blue-600 hover:underline bg-transparent border-none cursor-pointer"
                    onClick={() => setAuthMode('forgot')}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </>
          )}

          {/* Role selection dropdown field: Visible only during Registration */}
          {authMode === 'register' && (
            <div className="flex flex-col">
              <label className="font-semibold text-slate-700 mb-1">System Role</label>
              <select 
                className="p-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                value={form.role} 
                onChange={e => setForm({...form, role: e.target.value})}
              >
                <option value="Employee">Employee</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          )}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition">
            {authMode === 'login' && 'Login'}
            {authMode === 'register' && 'Register'}
            {authMode === 'forgot' && 'Send Reset Link'}
          </button>
        </form>

        {/* Form navigation buttons (Footer Links) */}
        <div className="mt-4 text-center space-y-2">
          {authMode !== 'login' && (
            <button 
              className="block w-full text-blue-600 underline text-sm bg-transparent border-none cursor-pointer" 
              onClick={() => setAuthMode('login')}
            >
              Back to Login
            </button>
          )}
          {authMode === 'login' && (
            <button 
              className="block w-full text-blue-600 underline text-sm bg-transparent border-none cursor-pointer" 
              onClick={() => setAuthMode('register')}
            >
              Need an account? Register here
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
