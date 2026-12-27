'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Phone, Clock, Shield, ArrowRight } from 'lucide-react';

const ADSTERRA_LINK =
  'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

const contactList = [
  {
    id: 'legal',
    label: 'Legal Department',
    email: 'legalriznet@gmail.com',
    description: 'For legal inquiries, partnership agreements, and compliance issues.',
    iconType: 'gmail',
    gradient: 'from-red-500 via-orange-500 to-yellow-500',
    badge: 'LEGAL',
  },
  {
    id: 'admin',
    label: 'Admin Support',
    email: 'adminriznet@gmail.com',
    description: 'General administration, billing questions, and account-related issues.',
    iconType: 'gmail',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    badge: 'ADMIN',
  },
  {
    id: 'founder',
    label: 'Founder & CEO',
    email: 'rizelwinhaner@gmail.com',
    description: 'Direct line to our founder for urgent matters and executive communication.',
    iconType: 'gmail',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    badge: 'FOUNDER',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Support',
    email: '+62 822-5766-0240',
    description: 'Fastest response. Our certified technicians are ready 24/7.',
    iconType: 'whatsapp',
    gradient: 'from-green-500 via-emerald-500 to-green-600',
    badge: '24/7',
  },
];


function GmailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.9643 5.33008V18.75C21.9643 20.5449 20.5092 22 18.7143 22H5.28571C3.49078 22 2.03571 20.5449 2.03571 18.75V5.33008L12 12.75L21.9643 5.33008Z"
        fill="#EA4335"
      />
      <path
        d="M2.03571 5.33008L12 12.75L21.9643 5.33008V4.25C21.9643 2.45507 20.5092 1 18.7143 1H5.28571C3.49078 1 2.03571 2.45507 2.03571 4.25V5.33008Z"
        fill="#C5221F"
      />
      <path
        d="M12 12.75L2.03571 5.33008V18.75C2.03571 19.2274 2.13917 19.6813 2.32381 20.0892L12 12.75Z"
        fill="#FABB05"
      />
      <path
        d="M12 12.75L21.9643 5.33008V18.75C21.9643 19.2274 21.8608 19.6813 21.6762 20.0892L12 12.75Z"
        fill="#34A853"
      />
      <path
        d="M2.03571 5.33008L12 12.75L2.32381 20.0892C2.13917 19.6813 2.03571 19.2274 2.03571 18.75V5.33008Z"
        fill="#4285F4"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}


export default function LegalContactClient() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-black dark:via-slate-950 dark:to-black text-[#0f1419] dark:text-[#e7e9ea] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Official Legal Contact
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
            Get in Touch
          </h1>
          <p className="text-lg sm:text-xl text-[#536471] dark:text-[#71767b] max-w-2xl mx-auto">
            Connect with our Legal, Admin, and Support teams. We&apos;re here to help with inquiries, partnerships, and technical assistance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {contactList.map((contact, index) => {
            const isWhatsApp = contact.iconType === 'whatsapp';
            const href = isWhatsApp
              ? `https://wa.me/6282257660240`
              : `mailto:${contact.email}`;

            return (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`${ADSTERRA_LINK}&redirect=${encodeURIComponent(href)}`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="group relative block h-full overflow-hidden rounded-3xl bg-white dark:bg-white/[0.03] border border-[#eff3f4] dark:border-[#2f3336] hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/20 hover:-translate-y-1"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${contact.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  <div className="relative p-8">
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${contact.gradient} text-white shadow-lg`}
                      >
                        {contact.badge}
                      </span>
                      <ArrowRight className="w-5 h-5 text-[#536471] dark:text-[#71767b] group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300" />
                    </div>

                    <div className="relative mb-6">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${contact.gradient} rounded-[22px] blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
                      />
                      <div
                        className={`relative w-16 h-16 rounded-[22px] bg-gradient-to-br ${contact.gradient} flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-300`}
                      >
                        {contact.iconType === 'gmail' ? (
                          <GmailIcon className="w-10 h-10" />
                        ) : (
                          <WhatsAppIcon className="w-10 h-10" />
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">
                      {contact.label}
                    </h3>
                    <p className="text-[#536471] dark:text-[#71767b] mb-4 leading-relaxed text-sm">
                      {contact.description}
                    </p>

                    <div className="flex items-center gap-2 pt-4 border-t border-[#eff3f4] dark:border-[#2f3336]">
                      {isWhatsApp ? (
                        <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                      ) : (
                        <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      )}
                      <span className="text-sm font-semibold text-[#0f1419] dark:text-[#e7e9ea] truncate">
                        {contact.email}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <div className="rounded-2xl bg-white dark:bg-white/[0.03] border border-[#eff3f4] dark:border-[#2f3336] p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">24/7 Support</h4>
            <p className="text-sm text-[#536471] dark:text-[#71767b]">
              WhatsApp support available around the clock with 8-minute average response time.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-white/[0.03] border border-[#eff3f4] dark:border-[#2f3336] p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">Legal Assurance</h4>
            <p className="text-sm text-[#536471] dark:text-[#71767b]">
              All legal communications are handled securely with proper documentation.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-white/[0.03] border border-[#eff3f4] dark:border-[#2f3336] p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">Fast Response</h4>
            <p className="text-sm text-[#536471] dark:text-[#71767b]">
              Email inquiries receive responses within 24 business hours.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-900/50 p-8 sm:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-4">
              Visit Our Workshop
            </h3>
            <p className="text-[#536471] dark:text-[#71767b] mb-6">
              Jl. Melati No.10, Central Jakarta, Indonesia
            </p>
            <Link
              href={`${ADSTERRA_LINK}&redirect=${encodeURIComponent(
                'https://maps.google.com/?q=Jl.+Melati+No.10+Central+Jakarta'
              )}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              Get Directions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}