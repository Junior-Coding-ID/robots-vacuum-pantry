# Bukti Build — robots-v3

- Slug: `u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7`
- Entry (66 karakter persis):

> My robot concierge issued me a visitor badge for my own apartment.

- Status: build lokal selesai, BELUM submit, BELUM push GitHub (sesuai perintah).

## Hasil tes

Tes dijalankan dari salinan `/tmp/robots-v3-test/` dengan `/output/entry.txt`
diganti ke path temp, Node v24.22.1, `node --experimental-strip-types main.ts`.

### Tahap 1–2: main.ts v1 (self-check panjang saja)

- Output: `Wrote 66 characters to /tmp/robots-v3-test/output/entry.txt`
- Ukuran: 66 byte
- SHA-256: `d9aead86d0f498baf3fca3a73c1dbbe5004506e0c0065676f97d8ccfae1726ba`

### Tahap 3–4: setelah EDIT memperkuat self-check

Self-check final: exact length 66, single-line (tanpa `\n`/`\r`), non-blank,
tanpa whitespace di tepi, plus komentar penjelasan.

Dua run berturut-turut:

| Run | Byte | SHA-256 |
| --- | --- | --- |
| 1 | 66 | `d9aead86d0f498baf3fca3a73c1dbbe5004506e0c0065676f97d8ccfae1726ba` |
| 2 | 66 | `d9aead86d0f498baf3fca3a73c1dbbe5004506e0c0065676f97d8ccfae1726ba` |

- `cmp run1.txt run2.txt` → byte-identical: yes
- Isi file: 66 byte, 0 newline, persis teks entry di atas tanpa newline akhir.

## File

- `main.ts` — Node-only (`node:fs`/`node:path`), tanpa dependensi/network,
  menulis entry persis ke `/output/entry.txt`.
- `README.md` — judul, entry, cara jalan, badge make.fun/GitHub/Node.
- `LICENSE` — MIT.
- `BUKTI-SUBMIT.md` — file ini.
