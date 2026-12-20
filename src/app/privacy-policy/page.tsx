import type { Metadata } from 'next';
import { Blocks } from '@/components/ui/blocks';
import { Container, Section } from '@/components/ui/layout';
import { getPrivacyPage } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPrivacyPage();
  return pageMetadata('/privacy-policy', page?.seo, 'Privacy Policy');
}

export default async function PrivacyPage() {
  const page = await getPrivacyPage();
  return (
    <Section>
      <Container className="max-w-[800px]">
        <h1 className="text-[44px] md:text-[56px]">{page?.title ?? 'Privacy Policy'}</h1>
        {page?.lastUpdated && <p className="mt-3 font-black text-muted">Last updated {formatDate(page.lastUpdated)}</p>}
        <Blocks content={page?.body} className="mt-10 text-[18px]" />
      </Container>
    </Section>
  );
}
