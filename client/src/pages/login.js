// src/pages/Login.js
import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password
      });
      setToken(res.data.token);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setToken('');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">Login</h3>
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input type="text" className="form-control"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required />
                </div>
                <button type="submit" className="btn btn-success w-100">Login</button>
              </form>

              {token && (
                <div className="alert alert-success mt-3 text-center" role="alert">
                  Logged in! Token: <br />
                  <code>{token}</code>
                </div>
              )}
              {error && (
                <div className="alert alert-danger mt-3 text-center" role="alert">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
