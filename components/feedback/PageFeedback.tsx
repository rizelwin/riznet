'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ThumbsUp, ThumbsDown, X, Send, CheckCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { submitFeedback } from '@/lib/actions/feedback';
import './feedback.css';

export default function PageFeedback() {
  const pathname = usePathname();
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<'helpful' | 'not-helpful' | null>(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const [alreadyVoted, setAlreadyVoted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { shouldShow: baseShouldShow, pagePath, pageTitle } = useMemo(() => {
    const excludedPaths = [
      '/admin', '/login', '/signup', '/api', '/dashboard', 
      '/test-', '/_next', '/offline', '/not-found', '/account', '/checkout',
    ];

    const isExcluded = excludedPaths.some(path => pathname.startsWith(path));
    
    if (isExcluded) {
      return { shouldShow: false, pagePath: '', pageTitle: '' };
    }

    let pageTitle = 'Halaman';
    if (pathname === '/') {
      pageTitle = 'Beranda';
    } else {
      const segments = pathname.split('/').filter(Boolean);
      if (segments.length > 0) {
        const lastSegment = segments[segments.length - 1];
        pageTitle = lastSegment
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
      }
    }

    return {
      shouldShow: true,
      pagePath: pathname,
      pageTitle: `${pageTitle} — Riz.Net`,
    };
  }, [pathname]);

  useEffect(() => {
    setHasMounted(true);
    
    if (!baseShouldShow) {
      setShouldShow(false);
      return;
    }

    const dismissedAt = localStorage.getItem('feedback_dismissed_global');
    if (dismissedAt && Date.now() - parseInt(dismissedAt) < 7 * 24 * 60 * 60 * 1000) {
      setShouldShow(false);
      return;
    }

    if (sessionStorage.getItem('feedback_shown_session')) {
      setShouldShow(false);
      return;
    }

    const votedAt = localStorage.getItem(`feedback_voted_${pagePath}`);
    if (votedAt && Date.now() - parseInt(votedAt) < 30 * 24 * 60 * 60 * 1000) {
      setAlreadyVoted(true);
      setShouldShow(false);
      return;
    }

    setShouldShow(true);
  }, [baseShouldShow, pagePath]);

  useEffect(() => {
    if (!shouldShow || alreadyVoted) return;

    let isTriggered = false;

    const triggerBanner = () => {
      if (!isTriggered) {
        isTriggered = true;
        setShowBanner(true);
        sessionStorage.setItem('feedback_shown_session', 'true');
      }
    };

    const timer = setTimeout(triggerBanner, 10000);

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const scrollPercent = (window.scrollY / scrollHeight) * 100;
        if (scrollPercent >= 50) {
          triggerBanner();
          window.removeEventListener('scroll', handleScroll);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [shouldShow, alreadyVoted]);

  useEffect(() => {
    if (selectedFeedback && textareaRef.current) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [selectedFeedback]);

  useEffect(() => {
    if (!showModal) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowModal(false);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [showModal]);

  const handleCloseBanner = () => {
    setShowBanner(false);
    localStorage.setItem('feedback_dismissed_global', Date.now().toString());
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedFeedback(null);
      setComment('');
    }, 200);
  };

  const handleVote = (type: 'helpful' | 'not-helpful') => {
    setSelectedFeedback(type);
    setShowBanner(false);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (submitting || !selectedFeedback) return;
    setSubmitting(true);

    try {
      const result = await submitFeedback({
        page_path: pagePath,
        page_title: pageTitle,
        feedback: selectedFeedback,
        comment: comment.trim(),
        user_agent: navigator.userAgent,
        screen_resolution: `${window.screen.width}x${window.screen.height}`,
      });

      if (result.success) {
        setShowSuccess(true);
        localStorage.setItem(`feedback_voted_${pagePath}`, Date.now().toString());
        
        setTimeout(() => {
          setShowModal(false);
          setTimeout(() => {
            setShowSuccess(false);
            setSelectedFeedback(null);
            setComment('');
          }, 200);
        }, 2500);
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error('Failed to submit feedback:', error);
      alert('Terjadi kesalahan sistem. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!hasMounted || !shouldShow || alreadyVoted) return null;

  return (
    <>
      {showBanner && (
        <div className="feedback-banner show" role="region" aria-label="Feedback prompt">
          <div className="feedback-banner-content">
            <div className="feedback-banner-inner">
              <div className="feedback-banner-text">
                <div className="feedback-banner-icon">
                  <Image 
                    src="/icons/feedback.webp"
                    alt=""
                    width={24}
                    height={24}
                    className="feedback-banner-icon-img"
                  />
                </div>
                <div>
                  <p className="feedback-banner-message">
                    Apakah halaman ini membantu?
                  </p>
                  <p className="feedback-banner-submessage">
                    Berikan feedback Anda untuk membantu kami meningkatkan layanan
                  </p>
                </div>
              </div>
              
              <div className="feedback-banner-actions">
                <button
                  onClick={() => handleVote('helpful')}
                  className="feedback-btn-banner feedback-btn-helpful-banner"
                >
                  <ThumbsUp size={16}/>
                  <span>Ya, Membantu</span>
                </button>
                
                <button
                  onClick={() => handleVote('not-helpful')}
                  className="feedback-btn-banner feedback-btn-not-helpful-banner"
                >
                  <ThumbsDown size={16}/>
                  <span>Belum Membantu</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleCloseBanner}
              className="feedback-banner-close"
              aria-label="Tutup banner feedback"
            >
              <X size={18}/>
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <div 
          className="feedback-modal-overlay" 
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
        >
          <div 
            className="feedback-modal" 
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="feedback-modal-header">
              <button
                ref={closeButtonRef}
                onClick={handleCloseModal}
                className="feedback-modal-close"
                aria-label="Tutup dialog"
              >
                <X size={18}/>
              </button>
              
              {!showSuccess && (
                <div className="feedback-modal-icon">
                  <Image 
                    src="/icons/feedback.webp"
                    alt=""
                    width={28}
                    height={28}
                    className="feedback-modal-icon-img"
                  />
                </div>
              )}
              <h3 id="feedback-modal-title" className="feedback-modal-title">
                {showSuccess ? 'Terima Kasih!' : 'Berikan Feedback Anda'}
              </h3>
              <p className="feedback-modal-subtitle">
                {showSuccess 
                  ? 'Feedback Anda sangat berarti bagi kami' 
                  : 'Pilih salah satu opsi di bawah'}
              </p>
            </div>

            <div className="feedback-modal-body">
              {showSuccess ? (
                <div className="feedback-success-state">
                  <div className="feedback-success-icon-large">
                    <CheckCircle size={32}/>
                  </div>
                  <h4 className="feedback-success-title">
                    Feedback Berhasil Dikirim
                  </h4>
                  <p className="feedback-success-text">
                    Terima kasih telah membantu kami meningkatkan layanan. 
                    Pendapat Anda sangat berharga bagi Riz.Net.
                  </p>
                </div>
              ) : (
                <div className="feedback-modal-content-wrapper">
                  <div className="feedback-vote-options">
                    <div
                      onClick={() => setSelectedFeedback('helpful')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedFeedback('helpful');
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={selectedFeedback === 'helpful'}
                      className={`feedback-vote-option feedback-vote-option-helpful ${
                        selectedFeedback === 'helpful' ? 'selected' : ''
                      }`}
                    >
                      <div className="feedback-vote-option-icon">
                        <ThumbsUp size={20}/>
                      </div>
                      <div className="feedback-vote-option-content">
                        <h4 className="feedback-vote-option-title">Sangat Membantu</h4>
                        <p className="feedback-vote-option-desc">
                          Halaman ini memberikan informasi yang saya butuhkan
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setSelectedFeedback('not-helpful')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedFeedback('not-helpful');
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={selectedFeedback === 'not-helpful'}
                      className={`feedback-vote-option feedback-vote-option-not-helpful ${
                        selectedFeedback === 'not-helpful' ? 'selected' : ''
                      }`}
                    >
                      <div className="feedback-vote-option-icon">
                        <ThumbsDown size={20}/>
                      </div>
                      <div className="feedback-vote-option-content">
                        <h4 className="feedback-vote-option-title">Kurang Membantu</h4>
                        <p className="feedback-vote-option-desc">
                          Saya masih membutuhkan informasi tambahan
                        </p>
                      </div>
                    </div>
                  </div>

                  {selectedFeedback && (
                    <div className="feedback-comment-section">
                      <label htmlFor="feedback-comment" className="feedback-comment-label">
                        {selectedFeedback === 'helpful' 
                          ? 'Apa yang paling Anda sukai? (opsional)' 
                          : 'Apa yang bisa kami perbaiki? (opsional)'}
                      </label>
                      <textarea
                        ref={textareaRef}
                        id="feedback-comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Tulis komentar Anda di sini..."
                        rows={4}
                        className="feedback-textarea"
                        maxLength={500}
                      />
                      <p className="feedback-char-count" aria-live="polite">
                        {comment.length}/500
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {!showSuccess && (
              <div className="feedback-modal-footer">
                <button
                  onClick={handleCloseModal}
                  className="feedback-btn-secondary"
                >
                  Batal
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!selectedFeedback || submitting}
                  className="feedback-btn-primary"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true"/>
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true"/>
                      <span>Kirim Feedback</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}