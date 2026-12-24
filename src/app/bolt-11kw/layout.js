// Same reason as ../bolt/layout.js: page.js is a client component and cannot
// export metadata. A redirect hop, not a page, so noindex.
export const metadata = {
  title: 'Redirecting to Bolt.Earth',
  robots: { index: false, follow: true },
};

export default function Bolt11kwLayout({ children }) {
  return children;
}
