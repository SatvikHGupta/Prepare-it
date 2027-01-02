'use client';

export default function Error({ error, reset }) {
  if (error?.unreachable) {
    return (
      <div className="container narrow page">
        <h1>This page’s data was blocked or unreachable</h1>
        <p className="lead">A content blocker (such as Brave Shields or uBlock Origin) or a network problem stopped a file this page needs. The rest of the site still works.</p>
        <p><button type="button" className="btn btn-primary" onClick={() => reset()}>Try again</button> <a className="btn" href="/">Go home</a></p>
      </div>
    );
  }
  return (
    <div className="container narrow page">
      <h1>Something went wrong</h1>
      <p className="lead">The page could not be loaded. This is usually temporary.</p>
      <p><button type="button" className="btn btn-primary" onClick={() => reset()}>Try again</button></p>
    </div>
  );
}
