import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Container } from '../components/Container';
import { Section } from '../components/Section';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (signUpError) {
        throw signUpError;
      }

      if (data.session) {
        // Logged in immediately
        navigate('/dashboard');
      } else {
        // Email confirmation might be required
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign up.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section className="bg-surface py-16 md:py-24">
      <Container className="max-w-md mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-[var(--border-radius-lg)] shadow-sm border border-border">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Create an Account</h1>
            <p className="text-text-muted">Join CRISPY CRUNCH to access premium makhana.</p>
          </div>

          {success ? (
            <div className="bg-green-50 text-green-800 p-4 rounded-[var(--border-radius-sm)] border border-green-200 mb-6">
              <p className="font-medium">Account created successfully!</p>
              <p className="text-sm mt-1">Please check your email to verify your account, or login if verification is not required.</p>
              <Link to="/login" className="mt-4 inline-block text-primary font-medium hover:underline">
                Go to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-800 p-4 rounded-[var(--border-radius-sm)] border border-red-200 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="••••••••"
                  minLength={6}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-medium py-3 rounded-[var(--border-radius-sm)] hover:bg-primary-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>
          )}

          <div className="mt-8 text-center text-sm text-text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
