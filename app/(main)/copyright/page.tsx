import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Copyright Declaration — International Legal Framework | Riz.Net Official',
  description: 'Official Copyright Declaration of CV Rizelwinhaner Teknologi. Binding legal framework under Berne Convention, WIPO Treaty, TRIPS Agreement, and Indonesian Copyright Law No. 28/2014.',
  keywords: 'copyright declaration, riz.net copyright, berne convention, wipo treaty, dmca, hak cipta indonesia, cv rizelwinhaner teknologi, international copyright law',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/copyright`,
    languages: {
      'en-US': `${BASE_URL}/copyright`,
      'id-ID': `${BASE_URL}/copyright`,
      'x-default': `${BASE_URL}/copyright`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Copyright Declaration • Riz.Net Official',
    description: 'International copyright declaration under Berne Convention, WIPO, TRIPS, and UU No. 28/2014.',
    images: [
      {
        url: `${BASE_URL}/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Copyright Declaration',
      },
    ],
    url: `${BASE_URL}/copyright`,
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://riznetofficial.com',
    creator: '@rizelwinhaner',
    title: 'Copyright Declaration • Riz.Net',
    description: 'Binding international copyright framework. All rights reserved.',
    images: [`${BASE_URL}/og.jpg`],
  },
};

export default function CopyrightPage() {
  const currentYear = new Date().getFullYear();
  const ratificationDate = 'June 11, 2026';
  const documentNumber = 'RES/CV-RT/2026/001';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LegalService',
            name: 'Copyright Declaration — Riz.Net Official',
            description: 'International copyright declaration under Berne Convention, WIPO Treaty, TRIPS Agreement, and Indonesian Law No. 28/2014',
            url: `${BASE_URL}/copyright`,
            provider: {
              '@type': 'Organization',
              name: 'CV Rizelwinhaner Teknologi',
              url: BASE_URL,
              logo: `${BASE_URL}/icon.svg`,
              founder: 'Rizelwinhaner',
              legalName: 'CV Rizelwinhaner Teknologi',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. Melati No.10',
                addressLocality: 'Jakarta Pusat',
                addressRegion: 'DKI Jakarta',
                postalCode: '10110',
                addressCountry: 'ID',
              },
            },
            dateModified: '2026-06-11',
            datePublished: '2021-01-01',
            copyrightYear: '2021-2026',
            copyrightHolder: {
              '@type': 'Organization',
              name: 'CV Rizelwinhaner Teknologi',
            },
          }),
        }}
      />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950">
        {/* Decorative Top Border - Diplomatic Style */}
        <div className="h-2 bg-gradient-to-r from-blue-900 via-amber-500 to-blue-900" />

        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <header className="text-center mb-12 pt-8 relative">
            {/* Official Seal */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 border-4 border-amber-500 flex items-center justify-center shadow-2xl shadow-blue-900/50">
                  <div className="w-28 h-28 rounded-full border-2 border-amber-400/50 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-amber-400 text-3xl font-serif font-bold">©</div>
                      <div className="text-amber-400/80 text-[8px] font-serif tracking-widest mt-1">RIZELWINHANER</div>
                      <div className="text-amber-400/60 text-[7px] font-serif tracking-wider">TECHNOLOGI</div>
                    </div>
                  </div>
                </div>
                {/* Laurel Wreath Decoration */}
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 text-4xl opacity-60">
                  🌿
                </div>
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-400 text-4xl opacity-60 scale-x-[-1]">
                  🌿
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-serif tracking-[0.3em] text-blue-900 dark:text-blue-300 uppercase">
                Official Declaration of the High Authority
              </p>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                COPYRIGHT DECLARATION
              </h1>
              <p className="text-lg md:text-xl font-serif italic text-slate-700 dark:text-slate-300">
                Pernyataan Hak Cipta Resmi
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <div className="h-px w-16 bg-amber-500" />
                <span className="text-amber-600 dark:text-amber-400 text-xl">⚜</span>
                <div className="h-px w-16 bg-amber-500" />
              </div>
            </div>

            <div className="mt-8 inline-block border-t-2 border-b-2 border-blue-900/20 dark:border-blue-300/20 py-4 px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-slate-700 dark:text-slate-300">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">Document No.</p>
                  <p className="font-bold text-blue-900 dark:text-blue-300">{documentNumber}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ratification Date</p>
                  <p className="font-bold text-blue-900 dark:text-blue-300">{ratificationDate}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</p>
                  <p className="font-bold text-emerald-700 dark:text-emerald-400">● IN FORCE</p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-sm font-serif text-slate-600 dark:text-slate-400 italic max-w-3xl mx-auto">
              "A solemn and binding declaration establishing the inviolable intellectual property rights 
              of CV Rizelwinhaner Teknologi, enacted under the authority of international copyright 
              conventions and the laws of the Republic of Indonesia."
            </p>
          </header>

          <div className="ads-wrapper mb-10">
            <AdSlot adSlot="5780382954" format="horizontal" />
          </div>

          <section className="mb-12">
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-900/50 border-2 border-blue-900/20 dark:border-blue-300/20 shadow-xl">
              <h2 className="text-center font-serif text-2xl font-bold text-blue-900 dark:text-blue-300 mb-6 tracking-wider">
                PREAMBLE
              </h2>
              <div className="font-serif text-slate-800 dark:text-slate-200 leading-relaxed space-y-4 text-justify">
                <p className="italic">
                  <strong className="not-italic text-blue-900 dark:text-blue-300">WHEREAS</strong>, the sovereign entity known as{' '}
                  <strong>CV Rizelwinhaner Teknologi</strong>, a limited partnership duly established 
                  under the laws of the Republic of Indonesia, with its principal seat of business at 
                  Jl. Melati No.10, Jakarta Pusat, DKI Jakarta 10110, Indonesia, is the rightful and 
                  lawful proprietor of all intellectual works, content, designs, software, documentation, 
                  and creative expressions published under the designation <strong>"Riz.Net Official"</strong>;
                </p>
                <p className="italic">
                  <strong className="not-italic text-blue-900 dark:text-blue-300">RECOGNIZING</strong> the universal principles enshrined in the{' '}
                  <strong>Berne Convention for the Protection of Literary and Artistic Works (1886)</strong>, 
                  the <strong>Universal Copyright Convention</strong>, the{' '}
                  <strong>WIPO Copyright Treaty (1996)</strong>, the{' '}
                  <strong>TRIPS Agreement</strong> of the World Trade Organization, and the{' '}
                  <strong>Indonesian Copyright Law No. 28 of 2014</strong> (Undang-Undang Hak Cipta);
                </p>
                <p className="italic">
                  <strong className="not-italic text-blue-900 dark:text-blue-300">AFFIRMING</strong> the fundamental right of creators to the exclusive 
                  enjoyment, control, and protection of their intellectual creations as recognized by 
                  Article 27(2) of the Universal Declaration of Human Rights;
                </p>
                <p className="italic">
                  <strong className="not-italic text-blue-900 dark:text-blue-300">RESOLVED</strong> to establish this Declaration as the supreme and 
                  binding legal framework governing all copyright matters pertaining to the works 
                  of Riz.Net Official, enforceable in all jurisdictions party to the aforementioned 
                  international conventions;
                </p>
                <p className="italic text-center pt-4 border-t border-blue-900/20 dark:border-blue-300/20">
                  <strong className="not-italic">NOW, THEREFORE</strong>, the High Authority of CV Rizelwinhaner Teknologi 
                  hereby proclaims, ordains, and establishes this Copyright Declaration as follows:
                </p>
              </div>
            </Card>
          </section>

          <div className="space-y-8">
            <ArticleSection number="I" title="DEFINITIONS" subtitle="Definisi">
              <p>For the purposes of this Declaration, the following terms shall bear the meanings ascribed herein:</p>
              <ol className="list-decimal pl-6 space-y-3 mt-4">
                <li>
                  <strong>"Proprietor"</strong> or <strong>"Rights Holder"</strong> shall mean CV Rizelwinhaner Teknologi, 
                  its successors, assigns, and authorized representatives.
                </li>
                <li>
                  <strong>"Protected Works"</strong> shall encompass all original creations of the mind, including but 
                  not limited to: source code, software applications, website designs, graphical user interfaces, 
                  written content, articles, blog posts, photographs, illustrations, logos, trademarks, audio-visual 
                  materials, databases, and any derivative works produced by or on behalf of the Proprietor.
                </li>
                <li>
                  <strong>"Platform"</strong> shall refer to the website accessible at riznetofficial.com, including all 
                  subdomains, associated applications, APIs, and digital properties.
                </li>
                <li>
                  <strong>"User"</strong> or <strong>"Third Party"</strong> shall mean any natural or legal person accessing, 
                  viewing, or otherwise interacting with the Protected Works.
                </li>
                <li>
                  <strong>"Commercial Use"</strong> shall mean any utilization of Protected Works for direct or indirect 
                  financial gain, including advertising revenue, subscription fees, or business promotion.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="II" title="SCOPE AND APPLICATION" subtitle="Ruang Lingkup dan Penerapan">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  This Declaration shall apply universally to all Protected Works regardless of the 
                  medium of expression, whether fixed in tangible or intangible form, in accordance 
                  with Article 2 of the Berne Convention.
                </li>
                <li>
                  The protection afforded herein extends to all member states of the Berne Union, 
                  the World Intellectual Property Organization (WIPO), the World Trade Organization 
                  (WTO), and any bilateral or multilateral copyright treaties to which the Republic 
                  of Indonesia is a signatory.
                </li>
                <li>
                  This Declaration shall have no temporal limitation and shall remain in force 
                  perpetually, surviving any dissolution, reorganization, or change in the legal 
                  status of the Proprietor, in accordance with Article 12 of the Indonesian 
                  Copyright Law No. 28/2014.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="III" title="OWNERSHIP AND PROPRIETARY RIGHTS" subtitle="Kepemilikan dan Hak Proprieter">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong>Absolute Ownership.</strong> The Proprietor holds absolute, exclusive, and 
                  incontestable ownership of all Protected Works, including all economic rights 
                  (<em>hak ekonomi</em>) and moral rights (<em>hak moral</em>) as defined under 
                  Articles 4 and 5 of the Indonesian Copyright Law No. 28/2014.
                </li>
                <li>
                  <strong>Economic Rights.</strong> The Proprietor retains the exclusive right to:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Publish and reproduce the Protected Works in any form;</li>
                    <li>Distribute copies to the public by sale or other transfer of ownership;</li>
                    <li>Rent or lend copies to the public;</li>
                    <li>Perform, display, and communicate the Works to the public;</li>
                    <li>Create derivative works based upon the Protected Works;</li>
                    <li>Authorize any third party to exercise any of the foregoing rights.</li>
                  </ul>
                </li>
                <li>
                  <strong>Moral Rights.</strong> Pursuant to Article 5 of UU No. 28/2014, the Proprietor 
                  retains inalienable moral rights including the right of attribution, the right of 
                  integrity, and the right to object to any distortion, mutilation, or modification 
                  prejudicial to the honor or reputation of the creator.
                </li>
                <li>
                  <strong>Duration of Protection.</strong> In accordance with Article 59 of UU No. 28/2014 
                  and Article 7 of the Berne Convention, copyright protection shall endure for the 
                  lifetime of the author plus <strong>70 (seventy) years</strong> after the author's death 
                  for written works, and <strong>70 (seventy) years</strong> from the date of first 
                  publication for corporate works.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="IV" title="GRANT OF LIMITED LICENSE" subtitle="Pemberian Lisensi Terbatas">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  Subject to the strict conditions enumerated herein, the Proprietor hereby grants 
                  to Users a <strong>limited, non-exclusive, non-transferable, revocable, and 
                  non-sublicensable</strong> license to access and view the Protected Works solely 
                  for personal, non-commercial purposes.
                </li>
                <li>
                  This license is expressly conditioned upon:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Preservation of all copyright notices and proprietary legends;</li>
                    <li>Proper attribution to CV Rizelwinhaner Teknologi as the source;</li>
                    <li>Prohibition of any modification or derivative creation;</li>
                    <li>Compliance with all applicable laws and regulations.</li>
                  </ul>
                </li>
                <li>
                  Any use beyond the scope of this limited license shall require the express prior 
                  written consent of the Proprietor, formalized through a separate licensing 
                  agreement executed by authorized representatives of both parties.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="V" title="RESTRICTIONS AND PROHIBITIONS" subtitle="Pembatasan dan Larangan">
              <p className="mb-4">The following acts are <strong>strictly prohibited</strong> and shall constitute 
              actionable offenses under applicable law:</p>
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong>Unauthorized Reproduction.</strong> Copying, duplicating, downloading, storing, 
                  or reproducing any Protected Works in whole or in substantial part without written 
                  authorization, in violation of Article 40 of UU No. 28/2014.
                </li>
                <li>
                  <strong>Commercial Exploitation.</strong> Selling, licensing, distributing, or otherwise 
                  exploiting Protected Works for commercial purposes without express written consent.
                </li>
                <li>
                  <strong>Derivative Works.</strong> Creating adaptations, translations, modifications, 
                  or derivative works based upon the Protected Works.
                </li>
                <li>
                  <strong>Circumvention of Technological Measures.</strong> Bypassing, disabling, or 
                  circumventing any digital rights management (DRM), access controls, or 
                  technological protection measures, in violation of the WIPO Copyright Treaty 
                  Article 11 and Article 95 of UU No. 28/2014.
                </li>
                <li>
                  <strong>Removal of Copyright Notices.</strong> Removing, altering, or obscuring any 
                  copyright notice, trademark, or proprietary legend, punishable under Article 95 
                  of UU No. 28/2014 with imprisonment up to 2 (two) years or fine up to 
                  Rp 200,000,000.
                </li>
                <li>
                  <strong>Public Performance and Display.</strong> Publicly performing, displaying, or 
                  communicating the Protected Works to the public without authorization.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="VI" title="FAIR USE AND EXCEPTIONS" subtitle="Penggunaan Wajar dan Pengecualian">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  In accordance with Article 44 of UU No. 28/2014 and the fair use doctrine 
                  recognized internationally, limited use of Protected Works is permitted without 
                  authorization for the following purposes:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Criticism, commentary, and news reporting;</li>
                    <li>Teaching, scholarship, and research;</li>
                    <li>Parody and satire, provided no commercial harm is inflicted;</li>
                    <li>Library archiving and preservation activities.</li>
                  </ul>
                </li>
                <li>
                  The invocation of fair use shall be subject to the three-step test established 
                  by Article 9(2) of the Berne Convention and Article 13 of the TRIPS Agreement:
                  <ol className="list-decimal pl-6 mt-2 space-y-1">
                    <li>Confined to certain special cases;</li>
                    <li>Does not conflict with normal exploitation of the work;</li>
                    <li>Does not unreasonably prejudice the legitimate interests of the rights holder.</li>
                  </ol>
                </li>
                <li>
                  Any claim of fair use must include proper attribution and must not exceed the 
                  minimum extent necessary for the stated purpose.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="VII" title="DIGITAL MILLENNIUM COPYRIGHT ACT (DMCA) COMPLIANCE" subtitle="Kepatuhan DMCA">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  The Proprietor respects the intellectual property rights of others and expects 
                  Users to do the same. In accordance with the Digital Millennium Copyright Act 
                  of 1998 (17 U.S.C. § 512), the Proprietor maintains a policy of terminating 
                  the accounts of repeat infringers.
                </li>
                <li>
                  <strong>Notification of Claimed Infringement.</strong> Any copyright owner or their 
                  authorized agent who believes that content on the Platform infringes their 
                  copyright may submit a written notice to the designated agent containing:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>A physical or electronic signature of the authorized person;</li>
                    <li>Identification of the copyrighted work claimed to be infringed;</li>
                    <li>Identification of the infringing material and information sufficient to locate it;</li>
                    <li>Contact information of the complaining party;</li>
                    <li>A statement of good faith belief that the use is not authorized;</li>
                    <li>A statement, under penalty of perjury, that the information is accurate and that 
                    the complaining party is authorized to act on behalf of the copyright owner.</li>
                  </ul>
                </li>
                <li>
                  <strong>Counter-Notification.</strong> A User who believes their content was removed 
                  mistakenly may submit a counter-notification in accordance with 17 U.S.C. § 512(g).
                </li>
                <li>
                  <strong>Designated Agent for DMCA Notices:</strong>
                  <div className="mt-2 p-4 bg-slate-100 dark:bg-slate-800/50 rounded border-l-4 border-blue-900 dark:border-blue-300 font-mono text-sm">
                    <p><strong>CV Rizelwinhaner Teknologi</strong></p>
                    <p>Attn: Copyright Agent / DMCA Compliance</p>
                    <p>Jl. Melati No.10, Jakarta Pusat 10110, Indonesia</p>
                    <p>Email: <a href="mailto:rizelwinhaner@gmail.com" className="text-blue-700 dark:text-blue-400 hover:underline">rizelwinhaner@gmail.com</a></p>
                    <p>WhatsApp: +62 822-5766-0240</p>
                  </div>
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="VIII" title="MORAL RIGHTS AND ATTRIBUTION" subtitle="Hak Moral dan Atribusi">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  The moral rights of the creator are recognized as inalienable and imprescriptible 
                  under Article 5 of UU No. 28/2014 and Article 6<em>bis</em> of the Berne Convention, 
                  surviving any transfer of economic rights.
                </li>
                <li>
                  Any authorized use of Protected Works must include clear and conspicuous attribution 
                  in the following form:
                  <div className="mt-2 p-4 bg-slate-100 dark:bg-slate-800/50 rounded border-l-4 border-amber-500 font-mono text-sm">
                    <p>© 2021–2026 CV Rizelwinhaner Teknologi. All rights reserved.</p>
                    <p>Source: riznetofficial.com</p>
                    <p>Used with permission.</p>
                  </div>
                </li>
                <li>
                  Any use that distorts, mutilates, or modifies the Protected Works in a manner 
                  prejudicial to the honor or reputation of the creator shall be actionable as a 
                  violation of moral rights, regardless of any transfer of economic rights.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="IX" title="ENFORCEMENT AND SANCTIONS" subtitle="Penegakan dan Sanksi">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong>Civil Remedies.</strong> The Proprietor reserves the right to pursue all 
                  available civil remedies including:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Injunctive relief (permanent and preliminary);</li>
                    <li>Compensatory and actual damages;</li>
                    <li>Disgorgement of profits derived from infringement;</li>
                    <li>Statutory damages as provided under Article 88-94 of UU No. 28/2014;</li>
                    <li>Attorney's fees and costs of litigation.</li>
                  </ul>
                </li>
                <li>
                  <strong>Criminal Penalties.</strong> Violations of this Declaration may constitute 
                  criminal offenses under Indonesian law, punishable by:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li><strong>Article 95 UU No. 28/2014</strong>: Up to 2 years imprisonment or Rp 200,000,000 fine for removal of copyright information;</li>
                    <li><strong>Article 96 UU No. 28/2014</strong>: Up to 3 years imprisonment or Rp 500,000,000 fine for unauthorized use of technological protection measures;</li>
                    <li><strong>Article 99 UU No. 28/2014</strong>: Up to 4 years imprisonment or Rp 1,000,000,000 fine for commercial infringement;</li>
                    <li><strong>Article 100 UU No. 28/2014</strong>: Up to 5 years imprisonment or Rp 4,000,000,000 fine for piracy of copyrighted works.</li>
                  </ul>
                </li>
                <li>
                  <strong>International Enforcement.</strong> The Proprietor shall pursue enforcement 
                  actions in any jurisdiction where infringement occurs, invoking mutual legal 
                  assistance treaties and the principle of national treatment under the Berne 
                  Convention Article 5.
                </li>
                <li>
                  <strong>Preservation of Evidence.</strong> All evidence of infringement shall be 
                  preserved in accordance with applicable rules of evidence and may be submitted 
                  to competent judicial authorities.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="X" title="JURISDICTION AND GOVERNING LAW" subtitle="Yurisdiksi dan Hukum yang Berlaku">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  This Declaration shall be governed by and construed in accordance with the laws 
                  of the <strong>Republic of Indonesia</strong>, without regard to conflict of laws 
                  principles.
                </li>
                <li>
                  Any dispute arising from or relating to this Declaration shall be subject to the 
                  exclusive jurisdiction of the <strong>Central Jakarta District Court</strong> 
                  (Pengadilan Negeri Jakarta Pusat), Republic of Indonesia, as the court of first 
                  instance.
                </li>
                <li>
                  For disputes involving parties domiciled in member states of the Berne Union, 
                  the Proprietor reserves the right to invoke the jurisdiction of competent courts 
                  in the defendant's country of domicile under the principle of forum non conveniens.
                </li>
                <li>
                  The parties may, by mutual written agreement, submit disputes to arbitration 
                  under the rules of the Indonesian National Board of Arbitration (BANI) or the 
                  World Intellectual Property Organization (WIPO) Arbitration and Mediation Center.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="XI" title="INTERNATIONAL TREATIES AND CONVENTIONS" subtitle="Perjanjian dan Konvensi Internasional">
              <p className="mb-4">This Declaration is enacted in conformity with and derives supplementary 
              authority from the following international instruments:</p>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <Card className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-blue-900/20 dark:border-blue-300/20">
                  <h4 className="font-serif font-bold text-blue-900 dark:text-blue-300 mb-2">🌍 Multilateral Treaties</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Berne Convention (1886, revised Paris 1971)</li>
                    <li>• Universal Copyright Convention (1952, revised 1971)</li>
                    <li>• WIPO Copyright Treaty (WCT, 1996)</li>
                    <li>• WIPO Performances and Phonograms Treaty (WPPT, 1996)</li>
                    <li>• TRIPS Agreement (WTO, 1994)</li>
                    <li>• Beijing Treaty on Audiovisual Performances (2012)</li>
                    <li>• Marrakesh VIP Treaty (2013)</li>
                  </ul>
                </Card>
                <Card className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-blue-900/20 dark:border-blue-300/20">
                  <h4 className="font-serif font-bold text-blue-900 dark:text-blue-300 mb-2">🇮🇩 Indonesian Legislation</h4>
                  <ul className="text-sm space-y-1">
                    <li>• UU No. 28/2014 — Hak Cipta (Copyright Law)</li>
                    <li>• UU No. 20/2016 — Merek dan Indikasi Geografis</li>
                    <li>• UU No. 13/2016 — Paten (Patent Law)</li>
                    <li>• UU No. 11/2008 — ITE (Electronic Information)</li>
                    <li>• UU No. 27/2022 — Pelindungan Data Pribadi</li>
                    <li>• PP No. 56/2021 — Pengelolaan Royalti</li>
                    <li>• KUHPerdata — Book III on Obligations</li>
                  </ul>
                </Card>
              </div>
            </ArticleSection>

            <ArticleSection number="XII" title="AMENDMENTS AND REVISIONS" subtitle="Amandemen dan Revisi">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  The Proprietor reserves the unilateral right to amend, modify, or revise this 
                  Declaration at any time, without prior notice, by publishing the amended text 
                  on the Platform.
                </li>
                <li>
                  Amendments shall take effect immediately upon publication and shall apply 
                  retroactively to all Protected Works created prior to the amendment date.
                </li>
                <li>
                  Continued use of the Platform following publication of amendments shall 
                  constitute conclusive acceptance of the amended Declaration by the User.
                </li>
                <li>
                  Material amendments affecting substantive rights shall be communicated through 
                  prominent notice on the Platform at least thirty (30) days prior to effectiveness, 
                  where practicable.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="XIII" title="SEVERABILITY" subtitle="Pemisahan">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  If any provision of this Declaration is held to be invalid, illegal, or 
                  unenforceable by a court of competent jurisdiction, such invalidity shall not 
                  affect the validity of the remaining provisions, which shall continue in full 
                  force and effect.
                </li>
                <li>
                  The invalid provision shall be deemed modified to the minimum extent necessary 
                  to render it valid and enforceable while preserving the original intent of the 
                  parties.
                </li>
                <li>
                  The principles of this Declaration shall be interpreted in a manner consistent 
                  with the maximum protection of the Proprietor's intellectual property rights 
                  under applicable law.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="XIV" title="WAIVER" subtitle="Pelepasan Hak">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  The failure of the Proprietor to enforce any provision of this Declaration 
                  shall not constitute a waiver of such provision or the right to enforce it 
                  at a later time.
                </li>
                <li>
                  No waiver of any provision shall be effective unless made in writing and 
                  signed by an authorized representative of the Proprietor.
                </li>
                <li>
                  A waiver of any breach shall not be construed as a waiver of any subsequent 
                  breach of the same or any other provision.
                </li>
              </ol>
            </ArticleSection>

            <ArticleSection number="XV" title="RATIFICATION AND ENTRY INTO FORCE" subtitle="Ratifikasi dan Berlaku">
              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  This Declaration was ratified and entered into force on <strong>{ratificationDate}</strong>, 
                  under Document Number <strong>{documentNumber}</strong>, by the lawful authority of 
                  CV Rizelwinhaner Teknologi.
                </li>
                <li>
                  This Declaration shall supersede all prior copyright notices, declarations, and 
                  policies issued by the Proprietor, which are hereby revoked and rendered null 
                  and void.
                </li>
                <li>
                  This Declaration is executed in the <strong>Indonesian</strong> and <strong>English</strong> 
                  languages, both texts being equally authentic. In case of divergence of interpretation, 
                  the Indonesian text shall prevail in accordance with the national language principle 
                  under Article 36 of the 1945 Constitution of the Republic of Indonesia.
                </li>
                <li>
                  This Declaration is binding upon all Users, successors, assigns, and any third 
                  party claiming rights under or through the Proprietor.
                </li>
              </ol>
            </ArticleSection>
          </div>

          <section className="mt-16">
            <Card className="p-8 bg-gradient-to-br from-slate-50 to-blue-50/50 dark:from-slate-900/50 dark:to-blue-950/30 border-2 border-amber-500/30 shadow-2xl">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="h-px w-20 bg-amber-500" />
                  <span className="text-amber-600 dark:text-amber-400 text-xl">⚜</span>
                  <div className="h-px w-20 bg-amber-500" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-blue-900 dark:text-blue-300 tracking-wider">
                  SIGNATURE AND ATTESTATION
                </h2>
                <p className="text-sm font-serif italic text-slate-600 dark:text-slate-400 mt-2">
                  Tanda Tangan dan Pengesahan
                </p>
              </div>

              <p className="font-serif text-slate-800 dark:text-slate-200 text-center mb-8 italic">
                IN WITNESS WHEREOF, the undersigned, being duly authorized by the High Authority 
                of CV Rizelwinhaner Teknologi, has caused this Declaration to be executed on the 
                date first written above.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="text-center">
                  <div className="border-b-2 border-slate-900 dark:border-slate-100 mb-2 h-16 flex items-end justify-center">
                    <span className="font-serif italic text-2xl text-blue-900 dark:text-blue-300 mb-2">
                      Rizelwinhaner
                    </span>
                  </div>
                  <p className="font-serif font-bold text-slate-900 dark:text-slate-100">
                    Rizelewinhaner
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
                    Founder & Chief Executive Officer
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
                    CV Rizelwinhaner Teknologi
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500 font-serif italic mt-1">
                    ATEI-Certified Electronics Technician
                  </p>
                </div>

                {/* Signature 2 */}
                <div className="text-center">
                  <div className="border-b-2 border-slate-900 dark:border-slate-100 mb-2 h-16 flex items-end justify-center">
                    <span className="font-serif italic text-2xl text-blue-900 dark:text-blue-300 mb-2">
                      Legal Counsel
                    </span>
                  </div>
                  <p className="font-serif font-bold text-slate-900 dark:text-slate-100">
                    Legal Department
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
                    Head of Intellectual Property
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
                    CV Rizelwinhaner Teknologi
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500 font-serif italic mt-1">
                    In witness of the attestation
                  </p>
                </div>
              </div>

              <div className="border-t-2 border-amber-500/30 pt-6 mt-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="text-center md:text-left">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-serif uppercase tracking-wider">
                      Done at Jakarta, Republic of Indonesia
                    </p>
                    <p className="font-serif font-bold text-slate-900 dark:text-slate-100">
                      {ratificationDate}
                    </p>
                  </div>

                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-800 via-red-700 to-red-900 border-4 border-amber-500 flex items-center justify-center shadow-xl transform rotate-[-12deg]">
                      <div className="text-center text-white">
                        <div className="text-[8px] font-serif tracking-widest">OFFICIAL</div>
                        <div className="text-lg font-bold font-serif">SEAL</div>
                        <div className="text-[7px] font-serif tracking-wider">CV RIZELWINHANER</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-serif uppercase tracking-wider">
                      Document Number
                    </p>
                    <p className="font-mono font-bold text-blue-900 dark:text-blue-300">
                      {documentNumber}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <section className="mt-12">
            <Card className="p-6 bg-gradient-to-br from-blue-900 to-blue-950 text-white border-2 border-amber-500/50">
              <h3 className="font-serif text-xl font-bold text-center mb-4 text-amber-400 tracking-wider">
                ⚖ INQUIRIES AND NOTICES
              </h3>
              <p className="text-center text-sm mb-6 text-blue-100 font-serif italic">
                All inquiries, licensing requests, DMCA notices, and legal correspondence 
                regarding this Declaration shall be directed to:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded border border-white/10">
                  <h4 className="font-bold text-amber-400 mb-3 text-sm uppercase tracking-wider">
                    Legal & Copyright Office
                  </h4>
                  <ul className="text-sm space-y-2">
                    <li><strong>Entity:</strong> CV Rizelwinhaner Teknologi</li>
                    <li><strong>Address:</strong> Jl. Melati No.10, Jakarta Pusat, DKI Jakarta 10110, Indonesia</li>
                    <li><strong>Email:</strong> <a href="mailto:rizelwinhaner@gmail.com" className="text-amber-300 hover:underline">rizelwinhaner@gmail.com</a></li>
                    <li><strong>WhatsApp:</strong> <a href="https://wa.me/6282257660240" className="text-amber-300 hover:underline">+62 822-5766-0240</a></li>
                    <li><strong>Website:</strong> <a href="https://riznetofficial.com" className="text-amber-300 hover:underline">riznetofficial.com</a></li>
                  </ul>
                </div>

                <div className="p-4 bg-white/5 rounded border border-white/10">
                  <h4 className="font-bold text-amber-400 mb-3 text-sm uppercase tracking-wider">
                    Related Legal Documents
                  </h4>
                  <ul className="text-sm space-y-2">
                    <li><Link href="/privacy" className="text-amber-300 hover:underline">→ Privacy Policy</Link></li>
                    <li><Link href="/terms" className="text-amber-300 hover:underline">→ Terms of Service</Link></li>
                    <li><Link href="/disclaimer" className="text-amber-300 hover:underline">→ Disclaimer</Link></li>
                    <li><Link href="/cookie" className="text-amber-300 hover:underline">→ Cookie Policy</Link></li>
                    <li><Link href="/api-docs" className="text-amber-300 hover:underline">→ API Documentation</Link></li>
                  </ul>
                </div>
              </div>
            </Card>
          </section>

          <section className="mt-12 text-center">
            <div className="inline-block border-t-2 border-b-2 border-blue-900/20 dark:border-blue-300/20 py-4 px-8">
              <p className="font-serif text-sm text-slate-700 dark:text-slate-300 italic">
                "All rights reserved. No part of this Declaration may be reproduced, distributed, 
                or transmitted in any form or by any means, including photocopying, recording, or 
                other electronic or mechanical methods, without the prior written permission of the 
                Proprietor, except in the case of brief quotations embodied in critical reviews and 
                certain other noncommercial uses permitted by copyright law."
              </p>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-16 bg-amber-500"/>
              <span className="text-amber-600 dark:text-amber-400 text-xl">⚜</span>
              <div className="h-px w-16 bg-amber-500"/>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
              © 2021–{currentYear} <strong className="text-blue-900 dark:text-blue-300">CV Rizelwinhaner Teknologi</strong>. 
              All rights reserved under international copyright conventions.
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-500 font-serif mt-2 tracking-wider uppercase">
              Protected by the Berne Convention • WIPO Copyright Treaty • TRIPS Agreement • UU No. 28/2014
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-500 font-serif italic mt-1">
              Unauthorized use may result in civil and criminal prosecution under Indonesian and international law.
            </p>
          </footer>
        </div>

        <div className="container mx-auto px-4 py-8">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>

        <div className="h-2 bg-gradient-to-r from-blue-900 via-amber-500 to-blue-900" />
      </main>
    </>
  );
}


interface ArticleSectionProps {
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

function ArticleSection({ number, title, subtitle, children }: ArticleSectionProps) {
  return (
    <Card className="p-6 md:p-8 bg-white dark:bg-slate-900/50 border-l-4 border-blue-900 dark:border-blue-300 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-start gap-4 mb-6 pb-4 border-b-2 border-blue-900/10 dark:border-blue-300/10">
        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-900 to-blue-950 border-2 border-amber-500 flex items-center justify-center shadow-md">
          <span className="font-serif text-2xl font-bold text-amber-400">{number}</span>
        </div>
        <div className="flex-1">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
            ARTICLE {number}
          </p>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-blue-900 dark:text-blue-300 tracking-wide">
            {title}
          </h2>
          <p className="text-sm font-serif italic text-slate-600 dark:text-slate-400 mt-1">
            {subtitle}
          </p>
        </div>
      </div>
      <div className="font-serif text-slate-800 dark:text-slate-200 leading-relaxed space-y-3 text-justify">
        {children}
      </div>
    </Card>
  );
}