import { ButtonLink } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/layout';

export default function NotFound() {
  return (
    <Section className="py-28">
      <Container className="max-w-[640px] text-center">
        <span aria-hidden className="mx-auto flex w-fit gap-2">
          <span className="grid size-16 -rotate-6 place-items-center rounded-2xl bg-magenta font-display text-4xl text-white">4</span>
          <span className="grid size-16 rotate-3 place-items-center rounded-2xl bg-yellow font-display text-4xl text-ink">0</span>
          <span className="grid size-16 -rotate-3 place-items-center rounded-2xl bg-blue-strong font-display text-4xl text-white">4</span>
        </span>
        <h1 className="mt-10 text-[40px] md:text-[52px]">We Couldn’t Find That Page</h1>
        <p className="mt-4 text-[19px]">The page may have moved. Let’s get you back on track.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <ButtonLink href="/">Go to Homepage</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact Us</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
