import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  INITIAL_SHOWCASE_TYPED,
  TYPING_PASSAGES,
  type TypingLanguage,
} from '../data/typingPassages';

const DURATIONS = [15, 30, 60, 120] as const;
type DurationOption = (typeof DURATIONS)[number];

interface TypingStudioViewProps {
  isModalOpen: boolean;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function TypingStudioView({ isModalOpen }: TypingStudioViewProps) {
  const [language, setLanguage] = useState<TypingLanguage>('vi');
  const [selectedDuration, setSelectedDuration] = useState<DurationOption>(30);
  const [timeLeft, setTimeLeft] = useState<number>(24);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [passageIndex, setPassageIndex] = useState<number>(0);
  const [typedValue, setTypedValue] = useState<string>(INITIAL_SHOWCASE_TYPED);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Nhấp vào khung hoặc gõ phím để tiếp tục kiểm tra'
  );

  const inputRef = useRef<HTMLInputElement>(null);

  const targetText = useMemo(() => {
    const list = TYPING_PASSAGES[language];
    return list[passageIndex % list.length];
  }, [language, passageIndex]);

  const resetTest = useCallback(
    (nextPassage: boolean, durationOverride?: DurationOption) => {
      const nextDur = durationOverride ?? selectedDuration;
      setIsRunning(false);
      setIsFinished(false);
      setTimeLeft(nextDur);
      setTypedValue('');
      setStatusMessage('Nhấp vào khung hoặc gõ phím để bắt đầu kiểm tra');
      if (nextPassage) {
        setPassageIndex((prev) => prev + 1);
      }
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    },
    [selectedDuration]
  );

  useEffect(() => {
    if (!isRunning || isFinished) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          setIsFinished(true);
          setStatusMessage('Hoàn thành! Nhấn Tab hoặc Làm mới để thử lại.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, isFinished]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      if (e.key === 'Tab') {
        e.preventDefault();
        resetTest(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, resetTest]);

  const handleLanguageChange = (nextLang: TypingLanguage) => {
    setLanguage(nextLang);
    setPassageIndex(0);
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(selectedDuration);
    setTypedValue('');
    setStatusMessage('Nhấp vào khung hoặc gõ phím để bắt đầu kiểm tra');
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleDurationChange = (sec: DurationOption) => {
    setSelectedDuration(sec);
    resetTest(false, sec);
  };

  const handleInputChange = (val: string) => {
    if (isFinished) return;
    if (!isRunning) {
      setIsRunning(true);
      setStatusMessage('Đang kiểm tra tốc độ gõ phím...');
    }

    const clipped = val.slice(0, targetText.length);
    setTypedValue(clipped);

    if (clipped.length >= targetText.length) {
      setIsRunning(false);
      setIsFinished(true);
      setStatusMessage('Hoàn thành đoạn văn! Nhấn Tab hoặc Làm mới để tiếp tục.');
    }
  };

  const { wpm, accuracy, errors } = useMemo(() => {
    let correct = 0;
    let errCount = 0;

    for (let i = 0; i < typedValue.length; i++) {
      if (typedValue[i] === targetText[i]) {
        correct++;
      } else {
        errCount++;
      }
    }

    const totalTyped = typedValue.length;
    const elapsedSec = Math.max(1, selectedDuration - timeLeft);
    const computedWpm =
      totalTyped === 0 ? 0 : Math.round(correct / 5 / (elapsedSec / 60));
    const computedAccuracy =
      totalTyped === 0 ? 100 : Math.round((correct / totalTyped) * 100);

    return {
      wpm: computedWpm,
      accuracy: computedAccuracy,
      errors: errCount,
    };
  }, [typedValue, targetText, selectedDuration, timeLeft]);

  return (
    <div className="flex-1 flex flex-col justify-center w-full gap-gutter-lg py-gutter-md">
      {/* 2. Thanh công cụ cài đặt ngang phía trên vùng gõ */}
      <section
        aria-label="Cài đặt bài kiểm tra"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        {/* Bộ chọn ngôn ngữ */}
        <div className="inline-flex items-center">
          <div
            role="tablist"
            aria-label="Ngôn ngữ văn bản"
            className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant"
          >
            <button
              role="tab"
              type="button"
              aria-selected={language === 'vi'}
              aria-controls="typing-passage-panel"
              onClick={() => handleLanguageChange('vi')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'vi'
                  ? 'bg-light-primary dark:bg-dark-surface-container-high text-light-on-primary dark:text-teal-accent'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-text-bright'
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                translate
              </span>
              <span>Tiếng Việt</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={language === 'en'}
              aria-controls="typing-passage-panel"
              onClick={() => handleLanguageChange('en')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-light-primary dark:bg-dark-surface-container-high text-light-on-primary dark:text-teal-accent'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-text-bright'
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                language
              </span>
              <span>Tiếng Anh</span>
            </button>
          </div>
        </div>

        {/* Bộ chọn mốc thời gian */}
        <div className="inline-flex items-center">
          <div
            role="tablist"
            aria-label="Mốc thời gian kiểm tra"
            className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant"
          >
            {DURATIONS.map((sec) => {
              const isSelected = selectedDuration === sec;
              return (
                <button
                  key={sec}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="typing-passage-panel"
                  onClick={() => handleDurationChange(sec)}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-mono text-mono-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-text-bright'
                  }`}
                >
                  <span>{sec}s</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Vùng hiển thị đoạn văn mẫu chính giữa màn hình */}
      <section aria-label="Vùng gõ văn bản">
        <article
          id="typing-passage-panel"
          role="tabpanel"
          tabIndex={0}
          onClick={() => inputRef.current?.focus()}
          onFocus={() => inputRef.current?.focus()}
          className="w-full p-gutter-xl rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-lg focus:outline-none focus:ring-2 focus:ring-teal-accent cursor-text"
        >
          <header className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-body-lg text-light-secondary dark:text-teal-accent"
                aria-hidden="true"
              >
                edit_note
              </span>
              <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Đoạn văn kiểm tra
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-body-lg text-light-tertiary dark:text-amber-accent"
                aria-hidden="true"
              >
                timer
              </span>
              <span className="font-headline text-headline-md text-light-tertiary dark:text-amber-accent tabular-nums">
                {formatTime(timeLeft)}
              </span>
            </div>
          </header>

          {/* Vùng văn bản monospace */}
          <div className="relative min-h-[144px] flex items-center">
            <p className="font-mono text-mono-lg leading-relaxed select-none break-words">
              {targetText.split('').map((ch, idx) => {
                const isTyped = idx < typedValue.length;
                const isCorrect = isTyped && typedValue[idx] === ch;
                const showCaret = idx === typedValue.length && !isFinished;

                let charClass =
                  'text-light-on-surface-variant dark:text-muted-slate';
                if (isTyped) {
                  charClass = isCorrect
                    ? 'text-light-on-surface dark:text-text-bright'
                    : 'text-light-error dark:text-error-bright underline decoration-2 underline-offset-4';
                }

                return (
                  <span key={idx}>
                    {showCaret && (
                      <span
                        aria-hidden="true"
                        className="typing-caret inline-block w-0.5 h-6 align-middle bg-light-secondary dark:bg-teal-accent -ml-0.5 mr-0.5"
                      />
                    )}
                    <span className={charClass}>{ch}</span>
                  </span>
                );
              })}
            </p>
            <input
              ref={inputRef}
              type="text"
              value={typedValue}
              onChange={(e) => handleInputChange(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Nhập văn bản theo đoạn văn mẫu"
              className="sr-only"
            />
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {statusMessage}
            </span>
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full bg-light-on-surface dark:bg-text-bright"
                  aria-hidden="true"
                />
                <span>Đúng</span>
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-error dark:text-error-bright">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full bg-light-error dark:bg-error-bright"
                  aria-hidden="true"
                />
                <span>Sai</span>
              </span>
            </div>
          </footer>
        </article>
      </section>

      {/* 4. Nút Làm mới (Reset) + gợi ý phím tắt Tab */}
      <section
        aria-label="Điều khiển làm mới"
        className="flex items-center justify-center gap-gutter-md"
      >
        <button
          type="button"
          onClick={() => resetTest(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-light-secondary dark:hover:border-teal-accent hover:text-light-secondary dark:hover:text-teal-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            refresh
          </span>
          <span>Làm mới</span>
        </button>

        <div className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <kbd className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface dark:text-teal-accent">
            Tab
          </kbd>
          <span className="font-label text-label-sm">để làm mới nhanh</span>
        </div>
      </section>

      {/* Hàng 3 thẻ thống kê: Tốc độ (WPM), Độ chính xác (Accuracy %), Số lỗi gõ sai */}
      <section
        aria-label="Thống kê kết quả"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
      >
        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Tốc độ (WPM)
            </h3>
            <span
              className="material-symbols-outlined text-headline-md text-light-secondary dark:text-teal-accent"
              aria-hidden="true"
            >
              speed
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary dark:text-teal-accent tabular-nums">
              {wpm}
            </p>
          </div>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Độ chính xác (Accuracy %)
            </h3>
            <span
              className="material-symbols-outlined text-headline-md text-light-tertiary dark:text-amber-accent"
              aria-hidden="true"
            >
              verified
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg-mobile md:text-display-lg text-light-tertiary dark:text-amber-accent tabular-nums">
              {accuracy}%
            </p>
          </div>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Số lỗi gõ sai
            </h3>
            <span
              className="material-symbols-outlined text-headline-md text-light-error dark:text-error-bright"
              aria-hidden="true"
            >
              error_outline
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg-mobile md:text-display-lg text-light-error dark:text-error-bright tabular-nums">
              {errors}
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
