"use client";

export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="shell legal-page" id="main-content"><h1>This page couldn’t load.</h1><p>Try again to reopen the Railroot website.</p><button className="button button-primary" type="button" onClick={reset}>Try again</button></main>;
}
