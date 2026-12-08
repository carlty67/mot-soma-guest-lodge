import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { pages } from '../data/pages.js';

export default function NotFound() {
  usePageMeta(pages.notFound.meta);

  return (
    <section className="bg-charcoal pb-28 pt-44 text-white">
      <Container className="max-w-2xl text-center">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-gold">Error 404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">This page has wandered off</h1>
        <p className="mt-5 text-lg text-white/80">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back to the lodge.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/">Back to Home</Button>
          <Button to="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
