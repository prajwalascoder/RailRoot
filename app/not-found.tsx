import Link from "next/link";

export default function NotFound() {
  return <main className="shell legal-page" id="main-content"><h1>Page unavailable</h1><p>The page you requested could not be found.</p><Link className="button button-primary" href="/">Railroot home</Link></main>;
}
