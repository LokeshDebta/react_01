import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleCallback } from '../config/authConfig';

const CallbackPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const processAuth = async () => {
      try {
        await handleCallback();
        console.log("Login successful!");
        navigate('/dashboard');
      } catch (err) {
        console.error("Authentication failed:", err);
        navigate('/');
      }
    };
    processAuth();
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', textAlign: 'center' }}>
      <h2 style={{ color: '#a01b44' }}>Verifying Login Credentials...</h2>
      <p>Please wait while we secure your PNB login session.</p>
    </div>
  );
};

export default CallbackPage;