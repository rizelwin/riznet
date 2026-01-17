export async function GET() {
  const atom = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title type="text">Riz.Net — Service HP, Laptop &amp; PC Profesional Jakarta</title>
  <subtitle type="text">Tips teknologi, update layanan, dan panduan perbaikan dari teknisi bersertifikat ATEI.</subtitle>
  <link href="https://riznet-official.vercel.app/atom.xml" rel="self" type="application/atom+xml"/>
  <link href="https://riznet-official.vercel.app" rel="alternate" type="text/html"/>
  <id>https://riznet-official.vercel.app/</id>
  <updated>${new Date().toISOString()}</updated>
  <author>
    <name>Rizelwinhaner</name>
    <email>rizelwinhaner@gmail.com</email>
  </author>
  <entry>
    <title type="html">Layanan Service HP dan Laptop Profesional</title>
    <link href="https://riznet-official.vercel.app/blog" rel="alternate" type="text/html"/>
    <id>https://riznet-official.vercel.app/blog</id>
    <updated>${new Date().toISOString()}</updated>
    <summary type="html">Teknisi bersertifikat ATEI siap membantu Anda 24/7</summary>
    <author>
      <name>Rizelwinhaner</name>
    </author>
  </entry>
</feed>`

  return new Response(atom, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
    },
  })
}
