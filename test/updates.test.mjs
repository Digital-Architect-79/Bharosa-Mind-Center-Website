// Network updates (src/content/updates/, docs/updates.md) are text only: front matter, no body, no links and none of
// the wording NMC rules out (CLAUDE.md rule 4). The content schema checks title and summary at build; this test also
// catches anything written in a body, which the site never shows. `pnpm test` (node:test, no Astro needed).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const DIR = new URL('../src/content/updates/', import.meta.url);
const files = readdirSync(DIR).filter((f) => f.endsWith('.md'));
const BANNED =
  /\b(best|top|leading|no\.?\s?1|number one|world[- ]class|expert|excellence|excellent|transforming|guarantee[ds]?|cure[ds]?|miracle|award[- ]winning|unmatched|finest|premier)\b/i;
const LINK = /https?:\/\/|www\.|\.(com|in|org)\b/i;

describe('updates', () => {
  for (const f of files) {
    const text = readFileSync(new URL(f, DIR), 'utf8');
    const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    it(`${f} has front matter only`, () => {
      assert.ok(m, 'starts with a --- front matter block');
      assert.equal(m[2].trim(), '', 'no body text: put everything in title and summary');
    });
    it(`${f} has no links and no NMC-banned wording`, () => {
      assert.doesNotMatch(text, LINK);
      assert.doesNotMatch(text, BANNED);
    });
  }
});
