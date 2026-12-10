import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container page-heading">
      <p className="eyebrow">404 / A SMALL DETOUR</p>
      <h1>
        This path ends here<span className="blue">.</span>
      </h1>
      <p>Let’s get you back to something that works.</p>
      <Link className="button primary" href="/">
        Back to home
      </Link>
    </div>
  );
}
