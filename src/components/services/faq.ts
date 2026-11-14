/** FAQPage JSON-LD (Figma Web/FAQItem note). Answers still awaiting review ("[…]") are left out. */
export function faqJsonLd(items: { q: string; a: string }[]) {
  const answered = items.map((f) => ({ q: f.q, a: f.a.trim() })).filter((f) => f.a && !f.a.startsWith('['));
  if (!answered.length) return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: answered.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}
