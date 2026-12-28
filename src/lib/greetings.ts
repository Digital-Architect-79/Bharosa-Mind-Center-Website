/** How each language says hello, in its own script. Shown at the windows on /doctors/ for the languages a person speaks. */
export interface Greeting { lang: string; text: string }

const hello: Record<string, Greeting> = {
  Telugu: { lang: 'te', text: 'నమస్కారం' },
  Hindi: { lang: 'hi', text: 'नमस्ते' },
  Kannada: { lang: 'kn', text: 'ನಮಸ್ಕಾರ' },
  Tamil: { lang: 'ta', text: 'வணக்கம்' },
  Marathi: { lang: 'mr', text: 'नमस्कार' },
  English: { lang: 'en', text: 'Hello' },
};

/**
 * One list per person, starting with a language nobody before them opened with (the rarest first), so the windows do
 * not all say the same word. A language without a greeting here is left out.
 */
export function greetings(people: string[][]): Greeting[][] {
  const speakers = (l: string) => people.filter((p) => p.includes(l)).length;
  const used = new Set<string>();
  return people.map((langs) => {
    const known = langs.filter((l) => hello[l]);
    const first = [...known].filter((l) => l !== 'English').sort((a, b) => speakers(a) - speakers(b)).find((l) => !used.has(l)) ?? known[0];
    if (first) used.add(first);
    return [...known].sort((a, b) => Number(b === first) - Number(a === first)).map((l) => hello[l]!);
  });
}
