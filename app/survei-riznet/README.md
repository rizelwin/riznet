# RizNet Survey Portal

Starter route untuk Next.js App Router.

## Instalasi
Salin folder `survei-riznet` ini ke dalam folder `app/` proyek Next.js.

URL setelah deploy: `https://riznetofficial.com/survei-riznet`

## File
- `layout.tsx` — metadata SEO dan nested layout minimal.
- `page.tsx` — route entry.
- `SurveyClient.tsx` — komponen survei interaktif.
- `survey.module.css` — tampilan responsif portal survei.

## Catatan
- Form ini hanya demo front-end. Jawaban tidak dikirim atau disimpan.
- Tidak ada pengambilan GPS, pelacakan tersembunyi, atau pengumpulan lokasi.
- Sebelum menyimpan jawaban, sambungkan ke endpoint/database yang diamankan dan siapkan pemberitahuan privasi, tujuan penggunaan, masa retensi, serta kontrol akses.
- Survei menyatakan dengan jelas bahwa ini dikelola RizNet, bukan program resmi GoPay/DANA.
- Next.js tetap membutuhkan `app/layout.tsx` sebagai root layout. File layout di folder ini adalah nested layout; pastikan root layout tidak menyisipkan header/footer global yang ingin dihindari.
