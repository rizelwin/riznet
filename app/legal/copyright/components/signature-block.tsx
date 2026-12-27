import { LEGAL_CONFIG } from '@/lib/legal-config';
import { LegalSeal } from './legal-seal';

export function SignatureBlock() {
  return (
    <section className="mt-16">
      <div className="p-8 bg-gradient-to-br from-slate-50 to-blue-50/50 dark:from-slate-900/50 dark:to-blue-950/30 border-2 border-amber-500/30 shadow-2xl rounded-lg">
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
          of {LEGAL_CONFIG.entity.name}, has caused this Declaration to be executed on the 
          date first written above.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="text-center">
            <div className="border-b-2 border-slate-900 dark:border-slate-100 mb-2 h-16 flex items-end justify-center">
              <span className="font-serif italic text-2xl text-blue-900 dark:text-blue-300 mb-2">
                {LEGAL_CONFIG.founder.name}
              </span>
            </div>
            <p className="font-serif font-bold text-slate-900 dark:text-slate-100">
              {LEGAL_CONFIG.founder.name}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
              {LEGAL_CONFIG.founder.title}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-serif">
              {LEGAL_CONFIG.entity.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 font-serif italic mt-1">
              {LEGAL_CONFIG.founder.credential}
            </p>
          </div>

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
              {LEGAL_CONFIG.entity.name}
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
                {LEGAL_CONFIG.ratificationDate}
              </p>
            </div>
            <LegalSeal/>
            <div className="text-center md:text-right">
              <p className="text-xs text-slate-600 dark:text-slate-400 font-serif uppercase tracking-wider">
                Document Number
              </p>
              <p className="font-mono font-bold text-blue-900 dark:text-blue-300">
                {LEGAL_CONFIG.documentNumber}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}