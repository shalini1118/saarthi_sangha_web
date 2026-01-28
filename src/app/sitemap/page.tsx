// pages/sitemap.tsx
import Link from 'next/link';

const routes = [
  { path: '/', label: 'Home' },
  { path: '#about', label: 'About Us' },
  { path: '/contact-us', label: 'Contact' },
  { path: '/join', label: 'JoinUs' },
  { path: '/blogs', label: 'Blog' },
  // Add more pages here
];

export default function SitemapPage() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>HTML Sitemap</h1>
      <ul>
        {routes.map((route) => (
          <li key={route.path}>
            <Link href={route.path}>{route.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
