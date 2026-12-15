// The free times on a doctor's page (src/lib/next-times.ts). `pnpm test` (node:test, no Astro needed).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { nextTimes } from '../src/lib/next-times.ts';

const slot = (id, startsAt, available = true) => ({ id, startsAt, available });

describe('next free times', () => {
  it('shows Hyderabad days and times, earliest first', () => {
    // 03:30 UTC is 9:00 AM in Hyderabad; 20:00 UTC is already the next day there.
    const r = nextTimes([slot('b', '2026-12-16T20:00:00Z'), slot('a', '2026-12-16T03:30:00Z')]);
    assert.deepEqual(r[0], { slotId: 'a', date: '2026-12-16', day: 'Wed 16 Dec', time: '9:00 AM', spoken: 'Wednesday 16 December, 9:00 AM' });
    assert.equal(r[1].date, '2026-12-17');
    assert.equal(r[1].time, '1:30 AM');
  });

  it('leaves out taken and unreadable times', () => {
    assert.deepEqual(nextTimes([slot('a', '2026-12-16T03:30:00Z', false), slot('b', 'soon')]), []);
  });

  it('gives at most two a day and four in all', () => {
    const day = (d) => ['03:30', '04:00', '04:30'].map((t) => slot(`${d}-${t}`, `2026-12-${d}T${t}:00Z`));
    const r = nextTimes([...day(16), ...day(17), ...day(18)]);
    assert.deepEqual(r.map((x) => x.slotId), ['16-03:30', '16-04:00', '17-03:30', '17-04:00']);
  });
});
