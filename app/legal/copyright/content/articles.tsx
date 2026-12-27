import { ArticleSection } from '../components/article-section';

export const ARTICLES = [
  {
    id: 'article-1',
    number: 'I',
    title: 'DEFINITIONS',
    subtitle: 'Definisi',
    content: (
      <>
        <p>For the purposes of this Declaration, the following terms shall bear the meanings ascribed herein:</p>
        <ol className="list-decimal pl-6 space-y-3 mt-4">
          <li>
            <strong>"Proprietor"</strong> or <strong>"Rights Holder"</strong> shall mean CV Rizelwinhaner Teknologi, its successors, assigns, and authorized representatives.
          </li>
          <li>
            <strong>"Protected Works"</strong> shall encompass all original creations of the mind, including but not limited to: source code, software applications, website designs, graphical user interfaces, written content, articles, blog posts, photographs, illustrations, logos, trademarks, audio-visual materials, databases, and any derivative works produced by or on behalf of the Proprietor.
          </li>
          <li>
            <strong>"Platform"</strong> shall refer to the website accessible at riznetofficial.com, including all subdomains, associated applications, APIs, and digital properties.
          </li>
          <li>
            <strong>"User"</strong> or <strong>"Third Party"</strong> shall mean any natural or legal person accessing, viewing, or otherwise interacting with the Protected Works.
          </li>
          <li>
            <strong>"Commercial Use"</strong> shall mean any utilization of Protected Works for direct or indirect financial gain, including advertising revenue, subscription fees, or business promotion.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'article-2',
    number: 'II',
    title: 'SCOPE AND APPLICATION',
    subtitle: 'Ruang Lingkup dan Penerapan',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>This Declaration shall apply universally to all Protected Works regardless of the medium of expression, whether fixed in tangible or intangible form, in accordance with Article 2 of the Berne Convention.</li>
        <li>The protection afforded herein extends to all member states of the Berne Union, the World Intellectual Property Organization (WIPO), the World Trade Organization (WTO), and any bilateral or multilateral copyright treaties to which the Republic of Indonesia is a signatory.</li>
        <li>This Declaration shall have no temporal limitation and shall remain in force perpetually, surviving any dissolution, reorganization, or change in the legal status of the Proprietor, in accordance with Article 12 of the Indonesian Copyright Law No. 28/2014.</li>
      </ol>
    ),
  },
  {
    id: 'article-3',
    number: 'III',
    title: 'OWNERSHIP AND PROPRIETARY RIGHTS',
    subtitle: 'Kepemilikan dan Hak Proprieter',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>
          <strong>Absolute Ownership.</strong> The Proprietor holds absolute, exclusive, and incontestable ownership of all Protected Works, including all economic rights (<em>hak ekonomi</em>) and moral rights (<em>hak moral</em>) as defined under Articles 4 and 5 of the Indonesian Copyright Law No. 28/2014.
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
          <strong>Moral Rights.</strong> Pursuant to Article 5 of UU No. 28/2014, the Proprietor retains inalienable moral rights including the right of attribution, the right of integrity, and the right to object to any distortion, mutilation, or modification prejudicial to the honor or reputation of the creator.
        </li>
        <li>
          <strong>Duration of Protection.</strong> In accordance with Article 59 of UU No. 28/2014 and Article 7 of the Berne Convention, copyright protection shall endure for the lifetime of the author plus <strong>70 (seventy) years</strong> after the author's death for written works, and <strong>70 (seventy) years</strong> from the date of first publication for corporate works.
        </li>
      </ol>
    ),
  },
  {
    id: 'article-4',
    number: 'IV',
    title: 'GRANT OF LIMITED LICENSE',
    subtitle: 'Pemberian Lisensi Terbatas',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>Subject to the strict conditions enumerated herein, the Proprietor hereby grants to Users a <strong>limited, non-exclusive, non-transferable, revocable, and non-sublicensable</strong> license to access and view the Protected Works solely for personal, non-commercial purposes.</li>
        <li>
          This license is expressly conditioned upon:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Preservation of all copyright notices and proprietary legends;</li>
            <li>Proper attribution to CV Rizelwinhaner Teknologi as the source;</li>
            <li>Prohibition of any modification or derivative creation;</li>
            <li>Compliance with all applicable laws and regulations.</li>
          </ul>
        </li>
        <li>Any use beyond the scope of this limited license shall require the express prior written consent of the Proprietor, formalized through a separate licensing agreement executed by authorized representatives of both parties.</li>
      </ol>
    ),
  },
  {
    id: 'article-5',
    number: 'V',
    title: 'RESTRICTIONS AND PROHIBITIONS',
    subtitle: 'Pembatasan dan Larangan',
    content: (
      <>
        <p className="mb-4">The following acts are <strong>strictly prohibited</strong> and shall constitute actionable offenses under applicable law:</p>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>Unauthorized Reproduction.</strong> Copying, duplicating, downloading, storing, or reproducing any Protected Works in whole or in substantial part without written authorization, in violation of Article 40 of UU No. 28/2014.</li>
          <li><strong>Commercial Exploitation.</strong> Selling, licensing, distributing, or otherwise exploiting Protected Works for commercial purposes without express written consent.</li>
          <li><strong>Derivative Works.</strong> Creating adaptations, translations, modifications, or derivative works based upon the Protected Works.</li>
          <li><strong>Circumvention of Technological Measures.</strong> Bypassing, disabling, or circumventing any digital rights management (DRM), access controls, or technological protection measures, in violation of the WIPO Copyright Treaty Article 11 and Article 95 of UU No. 28/2014.</li>
          <li><strong>Removal of Copyright Notices.</strong> Removing, altering, or obscuring any copyright notice, trademark, or proprietary legend, punishable under Article 95 of UU No. 28/2014 with imprisonment up to 2 (two) years or fine up to Rp 200,000,000.</li>
          <li><strong>Public Performance and Display.</strong> Publicly performing, displaying, or communicating the Protected Works to the public without authorization.</li>
        </ol>
      </>
    ),
  },
  {
    id: 'article-6',
    number: 'VI',
    title: 'FAIR USE AND EXCEPTIONS',
    subtitle: 'Penggunaan Wajar dan Pengecualian',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>
          In accordance with Article 44 of UU No. 28/2014 and the fair use doctrine recognized internationally, limited use of Protected Works is permitted without authorization for the following purposes:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Criticism, commentary, and news reporting;</li>
            <li>Teaching, scholarship, and research;</li>
            <li>Parody and satire, provided no commercial harm is inflicted;</li>
            <li>Library archiving and preservation activities.</li>
          </ul>
        </li>
        <li>
          The invocation of fair use shall be subject to the three-step test established by Article 9(2) of the Berne Convention and Article 13 of the TRIPS Agreement:
          <ol className="list-decimal pl-6 mt-2 space-y-1">
            <li>Confined to certain special cases;</li>
            <li>Does not conflict with normal exploitation of the work;</li>
            <li>Does not unreasonably prejudice the legitimate interests of the rights holder.</li>
          </ol>
        </li>
        <li>Any claim of fair use must include proper attribution and must not exceed the minimum extent necessary for the stated purpose.</li>
      </ol>
    ),
  },
  {
    id: 'article-7',
    number: 'VII',
    title: 'DIGITAL MILLENNIUM COPYRIGHT ACT (DMCA) COMPLIANCE',
    subtitle: 'Kepatuhan DMCA',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>The Proprietor respects the intellectual property rights of others and expects Users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 (17 U.S.C. § 512), the Proprietor maintains a policy of terminating the accounts of repeat infringers.</li>
        <li>
          <strong>Notification of Claimed Infringement.</strong> Any copyright owner or their authorized agent who believes that content on the Platform infringes their copyright may submit a written notice to the designated agent containing:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>A physical or electronic signature of the authorized person;</li>
            <li>Identification of the copyrighted work claimed to be infringed;</li>
            <li>Identification of the infringing material and information sufficient to locate it;</li>
            <li>Contact information of the complaining party;</li>
            <li>A statement of good faith belief that the use is not authorized;</li>
            <li>A statement, under penalty of perjury, that the information is accurate and that the complaining party is authorized to act on behalf of the copyright owner.</li>
          </ul>
        </li>
        <li><strong>Counter-Notification.</strong> A User who believes their content was removed mistakenly may submit a counter-notification in accordance with 17 U.S.C. § 512(g).</li>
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
    ),
  },
  {
    id: 'article-8',
    number: 'VIII',
    title: 'MORAL RIGHTS AND ATTRIBUTION',
    subtitle: 'Hak Moral dan Atribusi',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>The moral rights of the creator are recognized as inalienable and imprescriptible under Article 5 of UU No. 28/2014 and Article 6<em>bis</em> of the Berne Convention, surviving any transfer of economic rights.</li>
        <li>
          Any authorized use of Protected Works must include clear and conspicuous attribution in the following form:
          <div className="mt-2 p-4 bg-slate-100 dark:bg-slate-800/50 rounded border-l-4 border-amber-500 font-mono text-sm">
            <p>© 2021–2026 CV Rizelwinhaner Teknologi. All rights reserved.</p>
            <p>Source: riznetofficial.com</p>
            <p>Used with permission.</p>
          </div>
        </li>
        <li>Any use that distorts, mutilates, or modifies the Protected Works in a manner prejudicial to the honor or reputation of the creator shall be actionable as a violation of moral rights, regardless of any transfer of economic rights.</li>
      </ol>
    ),
  },
  {
    id: 'article-9',
    number: 'IX',
    title: 'ENFORCEMENT AND SANCTIONS',
    subtitle: 'Penegakan dan Sanksi',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>
          <strong>Civil Remedies.</strong> The Proprietor reserves the right to pursue all available civil remedies including:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Injunctive relief (permanent and preliminary);</li>
            <li>Compensatory and actual damages;</li>
            <li>Disgorgement of profits derived from infringement;</li>
            <li>Statutory damages as provided under Article 88-94 of UU No. 28/2014;</li>
            <li>Attorney's fees and costs of litigation.</li>
          </ul>
        </li>
        <li>
          <strong>Criminal Penalties.</strong> Violations of this Declaration may constitute criminal offenses under Indonesian law, punishable by:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Article 95 UU No. 28/2014</strong>: Up to 2 years imprisonment or Rp 200,000,000 fine for removal of copyright information;</li>
            <li><strong>Article 96 UU No. 28/2014</strong>: Up to 3 years imprisonment or Rp 500,000,000 fine for unauthorized use of technological protection measures;</li>
            <li><strong>Article 99 UU No. 28/2014</strong>: Up to 4 years imprisonment or Rp 1,000,000,000 fine for commercial infringement;</li>
            <li><strong>Article 100 UU No. 28/2014</strong>: Up to 5 years imprisonment or Rp 4,000,000,000 fine for piracy of copyrighted works.</li>
          </ul>
        </li>
        <li><strong>International Enforcement.</strong> The Proprietor shall pursue enforcement actions in any jurisdiction where infringement occurs, invoking mutual legal assistance treaties and the principle of national treatment under the Berne Convention Article 5.</li>
        <li><strong>Preservation of Evidence.</strong> All evidence of infringement shall be preserved in accordance with applicable rules of evidence and may be submitted to competent judicial authorities.</li>
      </ol>
    ),
  },
  {
    id: 'article-10',
    number: 'X',
    title: 'JURISDICTION AND GOVERNING LAW',
    subtitle: 'Yurisdiksi dan Hukum yang Berlaku',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>This Declaration shall be governed by and construed in accordance with the laws of the <strong>Republic of Indonesia</strong>, without regard to conflict of laws principles.</li>
        <li>Any dispute arising from or relating to this Declaration shall be subject to the exclusive jurisdiction of the <strong>Central Jakarta District Court</strong> (Pengadilan Negeri Jakarta Pusat), Republic of Indonesia, as the court of first instance.</li>
        <li>For disputes involving parties domiciled in member states of the Berne Union, the Proprietor reserves the right to invoke the jurisdiction of competent courts in the defendant's country of domicile under the principle of forum non conveniens.</li>
        <li>The parties may, by mutual written agreement, submit disputes to arbitration under the rules of the Indonesian National Board of Arbitration (BANI) or the World Intellectual Property Organization (WIPO) Arbitration and Mediation Center.</li>
      </ol>
    ),
  },
  {
    id: 'article-11',
    number: 'XI',
    title: 'INTERNATIONAL TREATIES AND CONVENTIONS',
    subtitle: 'Perjanjian dan Konvensi Internasional',
    content: (
      <>
        <p className="mb-4">This Declaration is enacted in conformity with and derives supplementary authority from the following international instruments:</p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-blue-900/20 dark:border-blue-300/20 rounded-lg">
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
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-blue-900/20 dark:border-blue-300/20 rounded-lg">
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
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'article-12',
    number: 'XII',
    title: 'AMENDMENTS AND REVISIONS',
    subtitle: 'Amandemen dan Revisi',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>The Proprietor reserves the unilateral right to amend, modify, or revise this Declaration at any time, without prior notice, by publishing the amended text on the Platform.</li>
        <li>Amendments shall take effect immediately upon publication and shall apply retroactively to all Protected Works created prior to the amendment date.</li>
        <li>Continued use of the Platform following publication of amendments shall constitute conclusive acceptance of the amended Declaration by the User.</li>
        <li>Material amendments affecting substantive rights shall be communicated through prominent notice on the Platform at least thirty (30) days prior to effectiveness, where practicable.</li>
      </ol>
    ),
  },
  {
    id: 'article-13',
    number: 'XIII',
    title: 'SEVERABILITY',
    subtitle: 'Pemisahan',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>If any provision of this Declaration is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such invalidity shall not affect the validity of the remaining provisions, which shall continue in full force and effect.</li>
        <li>The invalid provision shall be deemed modified to the minimum extent necessary to render it valid and enforceable while preserving the original intent of the parties.</li>
        <li>The principles of this Declaration shall be interpreted in a manner consistent with the maximum protection of the Proprietor's intellectual property rights under applicable law.</li>
      </ol>
    ),
  },
  {
    id: 'article-14',
    number: 'XIV',
    title: 'WAIVER',
    subtitle: 'Pelepasan Hak',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>The failure of the Proprietor to enforce any provision of this Declaration shall not constitute a waiver of such provision or the right to enforce it at a later time.</li>
        <li>No waiver of any provision shall be effective unless made in writing and signed by an authorized representative of the Proprietor.</li>
        <li>A waiver of any breach shall not be construed as a waiver of any subsequent breach of the same or any other provision.</li>
      </ol>
    ),
  },
  {
    id: 'article-15',
    number: 'XV',
    title: 'RATIFICATION AND ENTRY INTO FORCE',
    subtitle: 'Ratifikasi dan Berlaku',
    content: (
      <ol className="list-decimal pl-6 space-y-3">
        <li>This Declaration was ratified and entered into force on the date specified, under Document Number specified, by the lawful authority of CV Rizelwinhaner Teknologi.</li>
        <li>This Declaration shall supersede all prior copyright notices, declarations, and policies issued by the Proprietor, which are hereby revoked and rendered null and void.</li>
        <li>This Declaration is executed in the <strong>Indonesian</strong> and <strong>English</strong> languages, both texts being equally authentic. In case of divergence of interpretation, the Indonesian text shall prevail in accordance with the national language principle under Article 36 of the 1945 Constitution of the Republic of Indonesia.</li>
        <li>This Declaration is binding upon all Users, successors, assigns, and any third party claiming rights under or through the Proprietor.</li>
      </ol>
    ),
  },
];

export function ArticlesList() {
  return (
    <div className="space-y-8">
      {ARTICLES.map((article) => (
        <ArticleSection
          key={article.id}
          id={article.id}
          number={article.number}
          title={article.title}
          subtitle={article.subtitle}
        >
          {article.content}
        </ArticleSection>
      ))}
    </div>
  );
}