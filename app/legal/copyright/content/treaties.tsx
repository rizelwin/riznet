import { ArticleSection } from '../components/article-section';

export function TreatiesSection() {
  return (
    <ArticleSection
      id="article-11"
      number="XI"
      title="INTERNATIONAL TREATIES AND CONVENTIONS"
      subtitle="Perjanjian dan Konvensi Internasional"
    >
      <p className="mb-4">
        This Declaration is enacted in conformity with and derives supplementary authority from the following international instruments:
      </p>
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
          <h4 className="font-serif font-bold text-blue-900 dark:text-blue-300 mb-2">🇮 Indonesian Legislation</h4>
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
    </ArticleSection>
  );
}