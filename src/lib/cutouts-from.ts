/**
 * The photo each cut-out was made from: the photo's name (the cut-out has the same) and the SHA-1 of its file, which is
 * also how Sanity names it. After making a cut-out of a new photo, put its SHA-1 here (`sha1sum <photo>`). `pnpm test`
 * compares the photos in the repo with this list, so a replaced photo can't keep its old cut-out.
 */
export const cutFrom: Readonly<Record<string, string>> = {
  'bela-monica-murmu': 'd5044f56a377559496964d4f27a1e7166c981f50',
  'dr-a-uday-kiran-with-book': 'c33f3e6104bd4bceae19283a6613d5a31b07c0b4',
  'dr-rahul-patley': 'd128fe6ee76d5916a75fef0a548d7b7b5761ea25',
  'ballepu-yamini': 'b82b741e4cf7e57ff1f8cd773ff7da511f52eb99',
  'dr-akhil-manne': '091947950d497d345a44f898ff8b9fe1ce144b37',
  'dr-b-nikitha-reddy': '1c98ac81ee4f57b76e7141e3a7388b0b84778577',
  'dr-j-anil-reddy': '04b4bd5b25fb4c5035922ede20ae2209f8725607',
  'dr-raghuteja': '45d79cb93495d5b911c84aac6d774e49f001b74a',
  'dr-raj-kumar': 'c23296704b78892991bf1d3af31f6222371d7257',
  'prathima': '4d47baf8df4f867b1d26bf72bd8971ce4c3b9edc',
  'rapulu-gayathri': '1975ae874082bd66169b61b8da246e5faeba457f',
};
