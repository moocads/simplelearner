import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Block } from '@/lib/types';
import { CmsImage } from './cms-image';

function Inline({ nodes }: { nodes: Block[] | undefined }) {
  return (
    <>
      {nodes?.map((node, i) => {
        if (node.type === 'link') {
          const external = node.url?.startsWith('http');
          return (
            <Link key={i} href={node.url ?? '#'} className="font-bold text-magenta-ink underline underline-offset-4" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <Inline nodes={node.children} />
            </Link>
          );
        }
        let out: ReactNode = node.text ?? '';
        if (node.code) out = <code className="rounded bg-line px-1.5 py-0.5 text-[0.9em]">{out}</code>;
        if (node.bold) out = <strong className="font-black text-ink">{out}</strong>;
        if (node.italic) out = <em>{out}</em>;
        if (node.underline) out = <u>{out}</u>;
        if (node.strikethrough) out = <s>{out}</s>;
        return <span key={i}>{out}</span>;
      })}
    </>
  );
}

/** Renders Strapi "Rich text (Blocks)". Headings start at h2 so pages keep one h1. */
export function Blocks({ content, className = '' }: { content: Block[] | null | undefined; className?: string }) {
  if (!content?.length) return null;
  return (
    <div className={`space-y-5 ${className}`}>
      {content.map((block, i) => {
        switch (block.type) {
          case 'heading': {
            const level = Math.min(Math.max(block.level ?? 2, 2), 4) as 2 | 3 | 4;
            const Tag = `h${level}` as const;
            const size = { 2: 'text-3xl', 3: 'text-2xl', 4: 'text-xl' }[level];
            return <Tag key={i} className={`pt-4 ${size}`}><Inline nodes={block.children} /></Tag>;
          }
          case 'list': {
            const Tag = block.format === 'ordered' ? 'ol' : 'ul';
            return (
              <Tag key={i} className={`space-y-2 pl-6 marker:text-magenta ${block.format === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
                {block.children?.map((item, j) => <li key={j}><Inline nodes={item.children} /></li>)}
              </Tag>
            );
          }
          case 'quote':
            return <blockquote key={i} className="rounded-3xl bg-magenta-soft px-7 py-5 font-display text-xl text-ink"><Inline nodes={block.children} /></blockquote>;
          case 'image':
            return <figure key={i} className="overflow-hidden rounded-card"><CmsImage media={block.image} sizes="(min-width: 768px) 760px, 100vw" className="h-auto w-full" /></figure>;
          default:
            return <p key={i}><Inline nodes={block.children} /></p>;
        }
      })}
    </div>
  );
}
