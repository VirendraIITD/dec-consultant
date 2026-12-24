// Import React's tool to remember things (like whether password is shown or hidden)
import { useState, useCallback } from 'react';

// Import tools to move between pages and get data from your backend
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../lib/api';

// Import the top bar and bottom bar of the website
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Login() {
  // 🧠 These are like little memory boxes that remember what the user types
  const [email, setEmail] = useState('');           // remembers the email
  const [password, setPassword] = useState('');     // remembers the password
  const [showPassword, setShowPassword] = useState(false); // false = hidden (dots), true = visible (text)
  const [error, setError] = useState('');           // remembers any error message to show
  const [loading, setLoading] = useState(false);    // true while waiting for the server

  // This helps us jump to another page after login
  const navigate = useNavigate();

  // 👁️ This function flips the password between hidden (••••) and visible (abc123)
  // We use useCallback so React doesn't rebuild this function every time (it's faster)
  const togglePassword = useCallback(() => {
    setShowPassword((wasVisible) => !wasVisible); // if it was true, make it false; if false, make it true
  }, []);

  // 🚀 This runs when the user clicks the "Login" button
  const handleLogin = useCallback(async (event) => {
    event.preventDefault(); // Stop the page from refreshing (normal form behavior)
    setError('');           // Clear any old error
    setLoading(true);       // Show "Logging in..." on the button

    try {
      // Step 1: Ask the server to log us in with email & password
      const data = await authAPI.login(email, password);

      // Step 2: Get the user's profile info (like whether they are an admin)
      const profile = await authAPI.getProfile(data.user.id);

      setLoading(false); // Stop showing "Logging in..."

      // Step 3: Send the user to the right page
      if (profile?.role === 'admin') {
        navigate('/admin'); // Admins go to the admin page
      } else {
        navigate('/jobs');  // Everyone else goes to the jobs page
      }
    } catch (err) {
      // 😢 If something went wrong, show the error message
      setError(err.message || 'Login failed');
      setLoading(false);
    }
  }, [email, password, navigate]); // Rebuild this function only when email, password, or navigate changes

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Top navigation bar */}
      <Navbar />

      {/* Center the login box on the screen */}
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-100">

          {/* Logo and welcome text */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-block mb-4">
              <img src="/dec-logo.png" alt="DEC" className="h-12 mx-auto" />
            </Link>
            <h1 className="text-3xl font-bold text-navy mb-2">Welcome Back</h1>
            <p className="text-charcoal/60 text-sm">Login to DEC Consultant Portal</p>
          </div>

          {/* The login form */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* 📧 EMAIL INPUT */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // Update email memory box every time you type
                required
                autoComplete="email"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky"
                placeholder="you@example.com"
              />
            </div>

            {/* 🔒 PASSWORD INPUT WITH EYE BUTTON */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Password</label>

              {/* "relative" lets us put the eye button on top of the input box */}
              <div className="relative">

                {/* The password box itself */}
                <input
                  // If showPassword is true → type="text" (you can read it)
                  // If showPassword is false → type="password" (it shows dots)
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} // Update password memory box
                  required
                  autoComplete="current-password"
                  // "pr-10" adds space on the right so text doesn't go under the eye icon
                  className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:border-sky"
                  placeholder="••••••••"
                />

                {/* 👁️ THE EYE BUTTON (sits on the right side of the password box) */}
                <button
                  type="button" // IMPORTANT: "button" so it doesn't submit the form!
                  onClick={togglePassword} // Clicking it toggles password visibility
                  aria-label={showPassword ? 'Hide password' : 'Show password'} // Helps screen readers
                  aria-pressed={showPassword} // Tells screen readers if it's on/off
                  // Position: right side, vertically centered
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/50 hover:text-navy transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    // 🙈 Eye with a slash (password is VISIBLE → click to hide)
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5 pointer-events-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    // 👁️ Normal eye (password is HIDDEN → click to show)
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5 pointer-events-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* ⚠️ Show error message if something went wrong */}
            {error && (
              <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</p>
            )}

            {/* "Forgot password?" link on the right */}
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-sky hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* 🟦 LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading} // Can't click twice while logging in
              className="w-full bg-navy text-white py-2 rounded-lg font-medium hover:bg-sky transition disabled:opacity-50 shadow-md"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* "Don't have an account?" link at the bottom */}
          <p className="text-center text-sm text-charcoal/60 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-sky font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom footer */}
      <Footer />
    </div>
  );
}

export default Login;