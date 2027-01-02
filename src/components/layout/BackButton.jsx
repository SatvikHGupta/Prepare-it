'use client';
import { usePathname, useRouter } from 'next/navigation';
import Icon from '@/components/ui/Icon';

// goes back one step inside the site; if this is the first page of the visit it goes home instead of leaving
export default function BackButton() {
  const path = usePathname();
  const router = useRouter();
  if (path === '/') return null;
  const back = () => (window.history.state?.idx > 0 ? router.back() : router.push('/'));
  return (
    <div className="container back-row">
      <button type="button" className="back-btn" onClick={back} aria-label="Go back"><Icon name="arrow" /><span>Back</span></button>
    </div>
  );
}
