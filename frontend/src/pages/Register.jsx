import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      await api.post('/auth/register', form);
      alert('Registered successfully');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid bg-dark text-light d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 bg-black text-light" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-center mb-4 text-warning">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label text-warning fw-semibold">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="form-control bg-dark text-light border-warning"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label text-warning fw-semibold">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="form-control bg-dark text-light border-warning"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label text-warning fw-semibold">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              className="form-control bg-dark text-light border-warning"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="role" className="form-label text-warning fw-semibold">
              Role
            </label>
            <select
              name="role"
              id="role"
              className="form-select bg-dark text-light border-warning"
              value={form.role}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 fw-bold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Registering...
              </>
            ) : (
              'Register'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
