/**
 * Remounts on every navigation so the soft page-enter animation can run again.
 * Lives inside the locale layout’s `{children}`, so the header stays put.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-shell">{children}</div>;
}
