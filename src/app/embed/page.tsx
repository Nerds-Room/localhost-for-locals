import React, { Suspense } from 'react';
import { DirectoryClient } from '@/components/DirectoryClient';

export default function EmbedPage() {
  return (
    <Suspense fallback={<div className="p-4 text-xs text-slate-400">Loading community showcase...</div>}>
      <DirectoryClient embedMode={true} />
    </Suspense>
  );
}
