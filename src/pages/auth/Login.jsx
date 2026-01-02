import React, { useState } from 'react'
import { colors } from "../../config/colors";
import { Utensils } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: colors.background }}>
      <div className="w-full max-w-md p-8 rounded-lg shadow-lg" style={{ backgroundColor: colors.card }}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: colors.primaryLight }}>
            <Utensils size={32} style={{ color: colors.primary }} />
          </div>
          <h2 className="text-3xl font-bold" style={{ color: colors.textDark }}>Admin Login</h2>
          <p className="mt-2" style={{ color: colors.textLight }}>Welcome back! Please login to your account.</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: colors.textMedium }}>
              Email Address
            </label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all"
              style={{ 
                borderColor: colors.textLight,
                backgroundColor: colors.background 
              }}
              placeholder="admin@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: colors.textMedium }}>
              Password
            </label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all"
              style={{ 
                borderColor: colors.textLight,
                backgroundColor: colors.background 
              }}
              placeholder="••••••••"
            />
          </div>
          
          <button 
            onClick={handleLogin}
            className="w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all"
            style={{ backgroundColor: colors.primary }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}