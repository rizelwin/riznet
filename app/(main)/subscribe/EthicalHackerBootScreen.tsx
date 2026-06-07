// app/components/EthicalHackerBootScreen.tsx
'use client';

import { useEffect } from 'react';

export default function EthicalHackerBootScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  useEffect(() => {
    onComplete();
  }, [onComplete]);

  return null;
}