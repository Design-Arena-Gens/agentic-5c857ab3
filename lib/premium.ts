"use client";
import { useEffect, useState } from 'react';

export function usePremium(): boolean {
  const [premium, setPremium] = useState<boolean>(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('upgraded') === '1') {
      localStorage.setItem('premium', '1');
    }
    setPremium(localStorage.getItem('premium') === '1');
  }, []);
  return premium;
}
