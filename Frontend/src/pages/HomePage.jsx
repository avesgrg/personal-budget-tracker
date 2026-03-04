import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="home-page">
      <h1>💰 Personal Budget Tracker</h1>
      <p>Track your income and expenses easily</p>
      <div className="home-buttons">
        <Link to="/register" className="btn-primary">Get Started</Link>
        <Link to="/login" className="btn-secondary">Login</Link>
      </div>
    </div>
  );
}

export default HomePage;