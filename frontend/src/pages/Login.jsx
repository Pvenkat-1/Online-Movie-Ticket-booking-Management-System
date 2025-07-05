import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', {
        email: email.trim(),
        password,
      });
      const { _id, role, email: userEmail } = res.data;

      setUser({ _id, email: userEmail, role });

      if (role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Login failed'
      );
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid bg-dark text-light d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 bg-black text-light" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-center mb-4 text-warning">Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label text-warning">Email</label>
            <input
              type="email"
              id="email"
              className="form-control bg-dark text-light border-warning"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label text-warning">Password</label>
            <input
              type="password"
              id="password"
              className="form-control bg-dark text-light border-warning"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 fw-bold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
