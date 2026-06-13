// app/components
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