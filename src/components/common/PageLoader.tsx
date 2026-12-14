import React from 'react';
import { Container } from '@/components/layout/Container';

/**
 * Clean enterprise skeleton loader displayed while lazy-loaded route chunks resolve.
 */
export const PageLoader: React.FC = () => {
  return (
    <div className="min-h-[60vh] bg-white py-16 md:py-24" role="status" aria-label="Loading page">
      <Container>
        <div className="max-w-4xl space-y-6 animate-pulse">
          <div className="h-3 w-36 rounded bg-slate-200" />
          <div className="h-10 w-3/4 rounded bg-slate-200" />
          <div className="h-5 w-full max-w-2xl rounded bg-slate-100" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="h-44 rounded-xl bg-slate-100 border border-slate-200" />
            <div className="h-44 rounded-xl bg-slate-100 border border-slate-200" />
            <div className="h-44 rounded-xl bg-slate-100 border border-slate-200" />
          </div>
        </div>
      </Container>
    </div>
  );
};
