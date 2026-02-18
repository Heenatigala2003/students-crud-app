'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5001/api/login', { username, password });
      
      if (res.status === 200) {
        localStorage.setItem('isLoggedIn', 'true'); 
        router.push('/');
      }
    } catch (err: any) {
      alert("Invalid Username or Password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={bgDecorationStyle}></div>

      <div style={loginCardStyle}>
        <div style={logoSectionStyle}>
          <h1 style={logoTextStyle}>PSD</h1>
          <p style={taglineStyle}>We Digitalize Your Future</p>
        </div>

        <h2 style={titleStyle}>Admin Login</h2>
        <p style={subtitleStyle}>Please enter your details to sign in.</p>

        <form onSubmit={handleLogin}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Username</label>
            <input 
              type="text" 
              placeholder="Enter your username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)} 
              style={inputStyle} 
              required 
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              style={inputStyle} 
              required 
            />
          </div>

          <button 
            type="submit" 
            style={loading ? {...btnStyle, opacity: 0.7} : btnStyle}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div style={footerStyle}>
          <p>© 2026 PSD Management System</p>
        </div>
      </div>
    </div>
  );
}


const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#f0f4f8',
  fontFamily: "'Inter', sans-serif",
  position: 'relative',
  overflow: 'hidden'
};

const bgDecorationStyle: React.CSSProperties = {
  position: 'absolute',
  top: '-10%',
  right: '-5%',
  width: '400px',
  height: '400px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #2563eb11 0%, #2563eb33 100%)',
  zIndex: 0
};

const loginCardStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '40px',
  borderRadius: '16px',
  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  width: '100%',
  maxWidth: '400px',
  zIndex: 1,
  textAlign: 'center'
};

const logoSectionStyle: React.CSSProperties = {
  marginBottom: '30px'
};

const logoTextStyle: React.CSSProperties = {
  fontSize: '42px',
  color: '#1e3a8a',
  margin: 0,
  fontWeight: '800',
  letterSpacing: '-1px'
};

const taglineStyle: React.CSSProperties = {
  fontSize: '12px',
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  margin: '5px 0 0 0'
};

const titleStyle: React.CSSProperties = {
  fontSize: '24px',
  color: '#1a202c',
  marginBottom: '8px'
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#718096',
  marginBottom: '25px'
};

const inputGroupStyle: React.CSSProperties = {
  textAlign: 'left',
  marginBottom: '20px'
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '14px',
  fontWeight: '600',
  color: '#4a5568',
  marginBottom: '6px'
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 15px',
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  fontSize: '14px',
  boxSizing: 'border-box',
  outline: 'none',
  transition: 'border-color 0.2s'
};

const btnStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#2563eb',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: '700',
  fontSize: '16px',
  marginTop: '10px',
  transition: 'background-color 0.2s'
};

const footerStyle: React.CSSProperties = {
  marginTop: '30px',
  fontSize: '12px',
  color: '#94a3b8'
};