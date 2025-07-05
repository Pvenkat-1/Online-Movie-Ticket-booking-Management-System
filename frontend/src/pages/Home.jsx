import { Link } from 'react-router-dom';

export default function Home() {
  const sectionStyle = {
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #1f1f1f, #343434)',
    color: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 0 20px rgba(0,0,0,0.3)',
    padding: '2rem',
  };

  const headingStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#ffc107',
    marginBottom: '1rem',
  };

  const textStyle = {
    fontSize: '1.2rem',
    maxWidth: '600px',
    lineHeight: '1.6',
    textAlign: 'center',
    marginBottom: '1.5rem',
  };

  return (
    <div className="container mt-5">
      <div style={sectionStyle}>
        <h2 style={headingStyle}>🎬 Welcome to the Movie Booking System!</h2>
        <p style={textStyle}>
          Book your favorite movies online easily and conveniently. Browse shows, pick your seats, and enjoy a seamless movie experience. Start by logging in or registering today!
        </p>

        <Link to="/login" className="btn btn-warning btn-lg fw-bold">
          Book Now
        </Link>
      </div>
    </div>
  );
}
