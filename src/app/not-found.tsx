import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col justify-center py-24">
      <div className="container-page">
        <p className="label">404 — Not Found</p>
        <h1 className="display-1 mt-6 max-w-3xl">
          This page took a <span className="serif-accent text-olive">different route.</span>
        </h1>
        <p className="body-lg mt-7 max-w-xl">
          The page you are looking for does not exist, or may have moved. The work, however, is
          exactly where it should be.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Home
          </Link>
          <Link href="/projects" className="btn-secondary">
            Explore My Work
          </Link>
        </div>
      </div>
    </section>
  );
}
