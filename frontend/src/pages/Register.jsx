
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle Registration Form Submission
  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');
    setSuccess('');

    // Check whether passwords match
    if (password !== confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        'http://localhost:8085/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password: password
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || 'Registration failed. Please try again.'
        );
      }

      setSuccess(
        data?.message || 'Registration successful.'
      );

      // Clear registration fields after success
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

    } catch (err) {

      setError(
        err.message || 'Unable to complete registration.'
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className="auth-page">

      <div className="auth-card">

        <p className="auth-tag">JOIN EVENTEASE</p>

        <h1>Create Your Account</h1>

        <p className="auth-description">
          Register to explore events and book your tickets.
        </p>

        {/* Registration Success */}
        {success && (

          <div className="auth-success" role="status">

            <p>{success}</p>

            <p>
              Your account has been created successfully.
            </p>

            <Link to="/login" className="primary-btn">
              Login to Your Account
            </Link>

          </div>

        )}

        {!success && (

          <form onSubmit={handleSubmit}>

            <label htmlFor="name">Full Name</label>

            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
            />

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

        )}

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>

      </div>

    </section>
  );
}

export default Register;
