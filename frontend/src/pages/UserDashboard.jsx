import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';

export default function UserDashboard() {
  const { logout } = useContext(AuthContext);

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [seats, setSeats] = useState(1);

  const [account, setAccount] = useState(null);
  const [addAmount, setAddAmount] = useState('');
  const [createForm, setCreateForm] = useState({
    accountNumber: '',
    cvv: '',
    expiry: ''
  });

  useEffect(() => {
    fetchMovies();
    fetchBookings();
    fetchAccount();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.get('/user/movies');
      setMovies(res.data);
    } catch (err) {
      console.error('Failed to fetch movies:', err);
    }
  };

  const fetchShows = async (movieId) => {
    setSelectedMovie(movieId);
    try {
      const res = await api.get('/user/shows', { params: { movieId } });
      setShows(res.data);
    } catch (err) {
      console.error('Failed to fetch shows:', err);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await api.get('/user/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    }
  };

  const fetchAccount = async () => {
    try {
      const res = await api.get('/bank/account');
      setAccount(res.data);
    } catch (err) {
      setAccount(null);
    }
  };

  const handleCreateAccount = async () => {
    const { accountNumber, cvv, expiry } = createForm;
    if (!accountNumber || !cvv || !expiry) {
      alert('Fill all fields to create account');
      return;
    }
    try {
      const res = await api.post('/bank/create-account', createForm);
      alert('Bank account created');
      setAccount(res.data.account);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create account');
    }
  };

  const handleAddMoney = async () => {
    if (!account) return alert('No bank account found.');
    try {
      const res = await api.post('/bank/add-money', {
        accountNumber: account.accountNumber,
        cvv: account.cvv,
        expiry: account.expiry,
        amount: Number(addAmount)
      });
      alert('Money added successfully');
      setAccount({ ...account, balance: res.data.balance });
      setAddAmount('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add money');
    }
  };

  const handleBooking = async (showId) => {
    try {
      const res = await api.post('/user/bookings', { showId, seatsBooked: seats });
      alert('Booking successful');
      fetchShows(selectedMovie);
      fetchBookings();
      if (res.data.remainingBalance !== undefined) {
        setAccount({ ...account, balance: res.data.remainingBalance });
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-warning mb-4">User Dashboard</h2>

      {/* Wallet Section */}
      <div className="card mb-4 shadow">
        <div className="card-body">
          {account ? (
            <>
              <h4 className="text-warning">Wallet Balance: ₹{account.balance}</h4>
              <p>Card: {account.accountNumber} | CVV: {account.cvv} | Exp: {account.expiry}</p>
              <div className="input-group">
                <input
                  type="number"
                  placeholder="Amount"
                  className="form-control"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                />
                <button className="btn btn-warning" onClick={handleAddMoney}>Add Money</button>
              </div>
            </>
          ) : (
            <>
              <h5 className="text-warning">No bank account found. Create one:</h5>
              <div className="row g-2">
                <div className="col-md-3">
                  <input
                    type="text"
                    placeholder="Account Number"
                    className="form-control"
                    value={createForm.accountNumber}
                    onChange={(e) => setCreateForm({ ...createForm, accountNumber: e.target.value })}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    placeholder="CVV"
                    className="form-control"
                    value={createForm.cvv}
                    onChange={(e) => setCreateForm({ ...createForm, cvv: e.target.value })}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    placeholder="Expiry (MM/YY)"
                    className="form-control"
                    value={createForm.expiry}
                    onChange={(e) => setCreateForm({ ...createForm, expiry: e.target.value })}
                  />
                </div>
                <div className="col-md-2">
                  <button className="btn btn-warning w-100" onClick={handleCreateAccount}>Create</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Movies */}
      <h4 className="text-warning">Movies</h4>
      <div className="row g-3 mb-4">
        {movies.map(movie => (
          <div key={movie._id} className="col-md-3">
            <div className="card h-100 shadow-sm">
              <img
                src={`http://localhost:5000/uploads/${movie.poster}`}
                alt={movie.name}
                className="card-img-top"
                style={{ height: '150px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title text-warning">{movie.name}</h5>
                <p className="card-text">{movie.description}</p>
                <button className="btn btn-warning w-100" onClick={() => fetchShows(movie._id)}>
                  View Shows
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Shows */}
      {shows.length > 0 && (
        <>
          <h4 className="text-warning">Shows</h4>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="table-warning">
                <tr>
                  <th>Theater</th>
                  <th>Time</th>
                  <th>Price</th>
                  <th>Available Seats</th>
                  <th>Book</th>
                </tr>
              </thead>
              <tbody>
                {shows.map(show => (
                  <tr key={show._id}>
                    <td>{show.theaterId?.name}</td>
                    <td>{new Date(show.showTime).toLocaleString()}</td>
                    <td>₹{show.price}</td>
                    <td>{show.availableSeats}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        max={show.availableSeats}
                        value={seats}
                        onChange={(e) => setSeats(Number(e.target.value))}
                        className="form-control form-control-sm d-inline-block w-25 me-2"
                      />
                      <button className="btn btn-warning btn-sm" onClick={() => handleBooking(show._id)}>
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Bookings */}
      {bookings.length > 0 && (
        <>
          <h4 className="text-warning">My Bookings</h4>
          <ul>
            {bookings.map(b => (
              <li key={b._id}>
                🎭 {b.showId?.theaterId?.name} — 🕒 {new Date(b.showId?.showTime).toLocaleString()} — 🎟️ Seats: {b.seatsBooked}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
