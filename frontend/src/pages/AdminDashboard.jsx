import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [showsByMovie, setShowsByMovie] = useState({});

  const [movieForm, setMovieForm] = useState({ name: '', description: '', poster: null });
  const [theaterForm, setTheaterForm] = useState({ name: '', totalSeats: '' });
  const [showForm, setShowForm] = useState({ movieId: '', theaterId: '', showTime: '', price: '' });

  useEffect(() => {
    fetchMovies();
    fetchTheaters();
  }, []);

  const fetchMovies = async () => {
    const res = await api.get('/admin/movies');
    setMovies(res.data);
    res.data.forEach(movie => fetchShows(movie._id));
  };

  const fetchTheaters = async () => {
    const res = await api.get('/admin/theaters');
    setTheaters(res.data);
  };

  const fetchShows = async (movieId) => {
    const res = await api.get('/user/shows', { params: { movieId } });
    setShowsByMovie(prev => ({ ...prev, [movieId]: res.data }));
  };

  const handleMovieChange = (e) => {
    if (e.target.name === 'poster') {
      setMovieForm({ ...movieForm, poster: e.target.files[0] });
    } else {
      setMovieForm({ ...movieForm, [e.target.name]: e.target.value });
    }
  };

  const handleTheaterChange = (e) => {
    setTheaterForm({ ...theaterForm, [e.target.name]: e.target.value });
  };

  const handleShowChange = (e) => {
    setShowForm({ ...showForm, [e.target.name]: e.target.value });
  };

  const submitMovie = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', movieForm.name);
    formData.append('description', movieForm.description);
    formData.append('poster', movieForm.poster);

    try {
      await api.post('/admin/movies', formData);
      alert('Movie added');
      fetchMovies();
      setMovieForm({ name: '', description: '', poster: null });
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding movie');
    }
  };

  const submitTheater = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/theaters', theaterForm);
      alert('Theater added');
      fetchTheaters();
      setTheaterForm({ name: '', totalSeats: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding theater');
    }
  };

  const submitShow = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/shows', showForm);
      alert('Show added');
      setShowForm({ movieId: '', theaterId: '', showTime: '', price: '' });
      fetchShows(showForm.movieId);
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding show');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center text-warning mb-4">Admin Dashboard</h2>

      {/* Add Movie */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning text-dark fw-bold">Add Movie</div>
        <div className="card-body">
          <form onSubmit={submitMovie} className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                name="name"
                placeholder="Movie Name"
                className="form-control"
                value={movieForm.name}
                onChange={handleMovieChange}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                name="description"
                placeholder="Description"
                className="form-control"
                value={movieForm.description}
                onChange={handleMovieChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="file"
                name="poster"
                className="form-control"
                onChange={handleMovieChange}
                required
              />
            </div>
            <div className="col-md-1">
              <button className="btn btn-warning w-100">Add</button>
            </div>
          </form>
        </div>
      </div>

      {/* Add Theater */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning text-dark fw-bold">Add Theater</div>
        <div className="card-body">
          <form onSubmit={submitTheater} className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                placeholder="Theater Name"
                className="form-control"
                value={theaterForm.name}
                onChange={handleTheaterChange}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="number"
                name="totalSeats"
                placeholder="Total Seats"
                className="form-control"
                value={theaterForm.totalSeats}
                onChange={handleTheaterChange}
                required
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-warning w-100">Add</button>
            </div>
          </form>
        </div>
      </div>

      {/* Add Show */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning text-dark fw-bold">Add Show</div>
        <div className="card-body">
          <form onSubmit={submitShow} className="row g-3">
            <div className="col-md-3">
              <select
                name="movieId"
                value={showForm.movieId}
                onChange={handleShowChange}
                className="form-select"
                required
              >
                <option value="">Select Movie</option>
                {movies.map(movie => (
                  <option key={movie._id} value={movie._id}>{movie.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <select
                name="theaterId"
                value={showForm.theaterId}
                onChange={handleShowChange}
                className="form-select"
                required
              >
                <option value="">Select Theater</option>
                {theaters.map(theater => (
                  <option key={theater._id} value={theater._id}>{theater.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <input
                type="datetime-local"
                name="showTime"
                className="form-control"
                value={showForm.showTime}
                onChange={handleShowChange}
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                name="price"
                placeholder="Price"
                className="form-control"
                value={showForm.price}
                onChange={handleShowChange}
                required
              />
            </div>
            <div className="col-md-1">
              <button className="btn btn-warning w-100">Add</button>
            </div>
          </form>
        </div>
      </div>

      {/* Movies & Shows */}
      <h4 className="text-warning mb-3">Movies & Shows</h4>
      <div className="row g-3 mb-4">
        {movies.map(movie => (
          <div key={movie._id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src={`http://localhost:5000/uploads/${movie.poster}`}
                alt={movie.name}
                className="card-img-top"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title text-warning">{movie.name}</h5>
                <p className="card-text">{movie.description}</p>
                <h6>Shows:</h6>
                {showsByMovie[movie._id]?.length > 0 ? (
                  <ul className="small">
                    {showsByMovie[movie._id].map(show => (
                      <li key={show._id}>
                        🎭 {show.theaterId?.name} — 🕒 {new Date(show.showTime).toLocaleString()} — ₹{show.price}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No shows scheduled</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Theaters */}
      <h4 className="text-warning">Theaters</h4>
      <ul>
        {theaters.map(theater => (
          <li key={theater._id}>
            {theater.name} ({theater.totalSeats} seats)
          </li>
        ))}
      </ul>
    </div>
  );
}
