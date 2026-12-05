import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleReset(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    // Send the reset link via Supabase
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      // This is where the user will land after clicking the email link
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('Check your email! We sent a password reset link.');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-100">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-navy mb-2">Reset Password</h1>
            <p className="text-charcoal/60 text-sm">Enter your email to receive a reset link.</p>
          </div>

          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" 
                placeholder="you@example.com" 
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</p>}
            {message && <p className="text-emerald text-sm text-center bg-emerald/10 p-2 rounded">{message}</p>}

            <Button type="submit" disabled={loading} fullWidth={true} rounded="rounded-lg" className="py-2">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </form>

          <p className="text-center text-sm text-charcoal/60 mt-6">
            Remember your password? <Link to="/login" className="text-sky font-medium hover:underline">Back to Login</Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ForgotPassword;