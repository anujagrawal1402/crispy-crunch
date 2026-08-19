import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Container } from '../components/Container';
import { Section } from '../components/Section';

export default function Dashboard() {
  const { profile, user } = useAuth();

  return (
    <Section className="py-12 md:py-20 bg-surface">
      <Container>
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Dashboard
          </h1>
          <p className="text-lg text-text-muted max-w-2xl">
            Welcome back, {profile?.full_name || user?.email}. This is your personalized control panel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-2">Account Overview</h3>
            <p className="text-sm text-text-muted mb-4">Manage your profile details and preferences.</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Name:</span>
                <span className="font-medium">{profile?.full_name || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Email:</span>
                <span className="font-medium">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Role:</span>
                <span className="font-medium capitalize">{profile?.role || 'User'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm opacity-60">
            <h3 className="text-lg font-bold text-text-primary mb-2">Order History</h3>
            <p className="text-sm text-text-muted mb-4">Your previous purchases and their status.</p>
            <div className="bg-surface rounded p-4 text-center text-sm text-text-muted">
              Coming Soon
            </div>
          </div>

          <div className="bg-white p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm opacity-60">
            <h3 className="text-lg font-bold text-text-primary mb-2">Saved Addresses</h3>
            <p className="text-sm text-text-muted mb-4">Manage your shipping and billing addresses.</p>
            <div className="bg-surface rounded p-4 text-center text-sm text-text-muted">
              Coming Soon
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
