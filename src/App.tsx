import { useCallback, useEffect, useRef, useState } from 'react';
import { ApplyModal } from './components/ApplyModal';
import { CareersView } from './components/CareersView';
import { JdModal } from './components/JdModal';
import { TypingStudioView } from './components/TypingStudioView';
import { HR_CONTACT, JOBS, type JobPosition } from './data/jobs';

type ActiveView = 'careers' | 'typing';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#typing-studio') {
      return 'typing';
    }
    return 'careers';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem('ontop-theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // Ignore storage access restrictions
    }
    return true;
  });

  const [activeJdJob, setActiveJdJob] = useState<JobPosition | null>(null);
  const [applyModalState, setApplyModalState] = useState<{
    isOpen: boolean;
    jobId: string;
  }>({
    isOpen: false,
    jobId: JOBS[0].id,
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('ontop-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access restrictions
    }
  }, [isDark]);

  useEffect(() => {
    document.title =
      activeView === 'typing'
        ? 'ONTOP Typing Test — Typing Studio'
        : 'ONTOP Careers — Tuyển dụng Tập đoàn ONTOP';
  }, [activeView]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#typing-studio') {
        setActiveView('typing');
      } else if (
        window.location.hash === '#vi-tri' ||
        window.location.hash === '#lien-he' ||
        window.location.hash === '#quyen-loi' ||
        window.location.hash === ''
      ) {
        setActiveView('careers');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const handleCopy = useCallback(
    (value: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(() => {});
      }
      const preview = value.length > 32 ? `${value.slice(0, 32)}...` : value;
      showToast(`Đã sao chép: ${preview}`);
    },
    [showToast]
  );

  const navigateToSection = useCallback((sectionId?: string) => {
    setActiveView('careers');
    if (sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.history.replaceState(null, '', '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToTypingStudio = useCallback(() => {
    setActiveView('typing');
    window.history.replaceState(null, '', '#typing-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenApply = useCallback((jobId?: string) => {
    setApplyModalState({
      isOpen: true,
      jobId: jobId || JOBS[0].id,
    });
  }, []);

  const isAnyModalOpen = activeJdJob !== null || applyModalState.isOpen;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface dark:bg-navy-deep text-light-on-surface dark:text-dark-on-surface">
      {/* 1. Thanh điều hướng trên cùng */}
      <header className="sticky top-0 z-30 w-full border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => navigateToSection()}
            className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent rounded cursor-pointer shrink-0 text-left"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-navy-card border border-dark-outline-variant shrink-0">
              <span
                className="material-symbols-outlined text-headline-md text-teal-accent"
                aria-hidden="true"
              >
                {activeView === 'typing' ? 'keyboard' : 'rocket_launch'}
              </span>
            </div>
            <div className="flex items-baseline gap-gutter-xs whitespace-nowrap">
              <span className="font-headline text-headline-md text-light-primary dark:text-text-bright tracking-tight">
                ONTOP
              </span>
              <span className="font-label text-label-lg text-light-tertiary dark:text-amber-accent">
                {activeView === 'typing' ? 'Typing Studio' : 'Careers'}
              </span>
            </div>
          </button>

          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => navigateToSection('vi-tri')}
              className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'careers'
                  ? 'text-light-secondary dark:text-teal-accent'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent'
              }`}
            >
              Vị trí tuyển dụng
            </button>
            <a
              href={HR_CONTACT.cvBuilderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              Tạo CV ứng tuyển
            </a>
            <button
              type="button"
              onClick={navigateToTypingStudio}
              className={`font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'typing'
                  ? 'text-light-secondary dark:text-teal-accent'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent'
              }`}
            >
              Typing Studio
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('lien-he')}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Liên hệ HR
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Chuyển đổi chế độ Sáng hoặc Tối"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant text-light-tertiary dark:text-amber-accent transition-colors duration-state-change ease-state-change hover:border-light-secondary dark:hover:border-teal-accent hover:text-light-secondary dark:hover:text-teal-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenApply()}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ứng tuyển ngay</span>
            </button>
          </div>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin py-section flex flex-col">
        {activeView === 'careers' ? (
          <CareersView
            onOpenJd={(job) => setActiveJdJob(job)}
            onOpenApply={handleOpenApply}
            onCopy={handleCopy}
            onOpenTypingStudio={navigateToTypingStudio}
          />
        ) : (
          <div className="flex flex-col gap-gutter-lg flex-1">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigateToSection()}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Quay lại ONTOP Careers</span>
              </button>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Bài kiểm tra đánh máy chính thức của Tập đoàn ONTOP
              </span>
            </div>
            <TypingStudioView isModalOpen={isAnyModalOpen} />
          </div>
        )}
      </main>

      {/* Chân trang (Footer) */}
      <footer className="w-full border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low pt-gutter-lg pb-24 px-page-margin">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © Tập đoàn ONTOP — ONTOP Careers
          </span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => navigateToSection('vi-tri')}
              className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent cursor-pointer"
            >
              Vị trí tuyển dụng
            </button>
            <a
              href={HR_CONTACT.cvBuilderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent"
            >
              Tạo CV Online
            </a>
            <button
              type="button"
              onClick={navigateToTypingStudio}
              className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent cursor-pointer"
            >
              Typing Studio
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('lien-he')}
              className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent cursor-pointer"
            >
              Liên hệ HR
            </button>
          </div>
        </div>
      </footer>

      {/* Nút chat nổi gọn gàng góc dưới bên phải */}
      <aside aria-label="Liên hệ nhanh HR" className="fixed bottom-6 right-6 z-40 flex flex-col gap-gutter-sm">
        <a
          href={HR_CONTACT.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Telegram HR ONTOP"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-sm shadow-lg transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            send
          </span>
          <span className="hidden sm:inline">Telegram HR</span>
        </a>
        <a
          href={HR_CONTACT.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo HR ONTOP"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-tertiary dark:bg-amber-accent text-light-on-tertiary dark:text-dark-on-tertiary font-label text-label-sm shadow-lg transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            chat
          </span>
          <span className="hidden sm:inline">Zalo HR</span>
        </a>
      </aside>

      {/* Modals */}
      <JdModal
        job={activeJdJob}
        onClose={() => setActiveJdJob(null)}
        onApplyNow={(jobId) => {
          setActiveJdJob(null);
          handleOpenApply(jobId);
        }}
      />

      <ApplyModal
        isOpen={applyModalState.isOpen}
        initialJobId={applyModalState.jobId}
        onClose={() => setApplyModalState((prev) => ({ ...prev, isOpen: false }))}
        onCopy={handleCopy}
      />

      {/* Toast thông báo sao chép */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container dark:bg-navy-card border border-light-secondary dark:border-teal-accent text-light-secondary dark:text-teal-accent font-label text-label-lg shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
