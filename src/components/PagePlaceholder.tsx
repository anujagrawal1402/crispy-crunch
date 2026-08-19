import React from 'react';
import { Container } from './Container';
import { Section } from './Section';
import { brandConfig } from '../config/brand';

interface PagePlaceholderProps {
  title: string;
}

export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <Section className="min-h-[60vh] flex items-center justify-center text-center">
      <Container>
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-secondary text-primary text-sm font-medium mb-4">
            {brandConfig.name} - Development
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
            {title}
          </h1>
          <p className="text-xl text-text-muted">
            Page coming in a future development step.
          </p>
          <div className="pt-8 mt-8 border-t border-border">
            <p className="text-sm text-text-muted">
              {brandConfig.tagline}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
