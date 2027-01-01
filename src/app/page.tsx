import React, { Suspense } from 'react';
import { DirectoryClient } from '@/components/DirectoryClient';

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-400">Loading directory...</div>}>
      <DirectoryClient embedMode={false} />
    </Suspense>
  );
}
