import { useEffect, useState, type FormEvent } from 'react';
import { HR_CONTACT, JOBS } from '../data/jobs';

interface ApplyModalProps {
  isOpen: boolean;
  initialJobId: string;
  onClose: () => void;
  onCopy: (value: string) => void;
}

export function ApplyModal({ isOpen, initialJobId, onClose, onCopy }: ApplyModalProps) {
  const [selectedJobId, setSelectedJobId] = useState(initialJobId || JOBS[0].id);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedJobId(initialJobId || JOBS[0].id);
      setSubmittedSummary(null);
      setFormError('');
    }
  }, [isOpen, initialJobId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedJob = JOBS.find((j) => j.id === selectedJobId) || JOBS[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setFormError('Vui lòng nhập họ và tên đầy đủ.');
      return;
    }

    if (!/^[0-9+]{8,15}$/.test(cleanedPhone)) {
      setFormError('Vui lòng nhập số điện thoại / Zalo hợp lệ (8 - 15 chữ số).');
      return;
    }

    if (selectedJob.portfolioRequired && !portfolioUrl.trim() && !cvFileName) {
      setFormError(`Vị trí ${selectedJob.title} yêu cầu đính kèm Portfolio hoặc file CV.`);
      return;
    }

    setFormError('');
    const summaryLines = [
      `Ứng tuyển ONTOP Careers`,
      `Vị trí: ${selectedJob.title} (${selectedJob.groupLabel})`,
      `Họ tên: ${trimmedName}`,
      `SĐT/Zalo: ${cleanedPhone}`,
      portfolioUrl.trim() ? `Portfolio: ${portfolioUrl.trim()}` : null,
      cvFileName ? `File CV: ${cvFileName}` : null,
    ].filter(Boolean);

    setSubmittedSummary(summaryLines.join('\n'));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-primary/70 dark:bg-navy-deep/80 overflow-y-auto"
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-teal-accent p-gutter-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-tertiary dark:text-amber-accent">
              Hồ sơ ứng tuyển ONTOP Careers
            </span>
            <h3
              id="apply-modal-title"
              className="font-headline text-headline-md text-light-primary dark:text-text-bright"
            >
              Nộp CV / Tạo CV ứng tuyển
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu ứng tuyển"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent hover:border-light-secondary dark:hover:border-teal-accent cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-primary dark:text-text-bright">
              Chưa có CV? Tạo nhanh chuẩn ONTOP
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Xuất file PDF chuyên nghiệp chỉ trong 2 phút.
            </span>
          </div>
          <a
            href={HR_CONTACT.cvBuilderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-tertiary dark:bg-amber-accent text-light-on-tertiary dark:text-dark-on-tertiary font-label text-label-lg hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              open_in_new
            </span>
            <span>Mở công cụ Tạo CV</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="apply-job-select"
              className="font-label text-label-lg text-light-primary dark:text-text-bright"
            >
              Vị trí ứng tuyển
            </label>
            <select
              id="apply-job-select"
              required
              value={selectedJobId}
              onChange={(e) => {
                setSelectedJobId(e.target.value);
                setSubmittedSummary(null);
              }}
              className="w-full rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-text-bright font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-secondary dark:focus:border-teal-accent focus:outline-none focus:ring-1 focus:ring-teal-accent"
            >
              {JOBS.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} ({job.groupLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="apply-name"
                className="font-label text-label-lg text-light-primary dark:text-text-bright"
              >
                Họ và tên
              </label>
              <input
                id="apply-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-text-bright placeholder:text-light-outline dark:placeholder:text-muted-slate font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-secondary dark:focus:border-teal-accent focus:outline-none focus:ring-1 focus:ring-teal-accent"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="apply-phone"
                className="font-label text-label-lg text-light-primary dark:text-text-bright"
              >
                Số điện thoại / Zalo
              </label>
              <input
                id="apply-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx xxx xxx"
                className="w-full rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-text-bright placeholder:text-light-outline dark:placeholder:text-muted-slate font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-secondary dark:focus:border-teal-accent focus:outline-none focus:ring-1 focus:ring-teal-accent tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="apply-portfolio"
              className="font-label text-label-lg text-light-primary dark:text-text-bright"
            >
              Link Portfolio / Sản phẩm đã làm{' '}
              {selectedJob.portfolioRequired ? '(Bắt buộc cho vị trí này)' : '(nếu có)'}
            </label>
            <input
              id="apply-portfolio"
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://behance.net/... hoặc Google Drive"
              className="w-full rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-text-bright placeholder:text-light-outline dark:placeholder:text-muted-slate font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-secondary dark:focus:border-teal-accent focus:outline-none focus:ring-1 focus:ring-teal-accent"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="apply-cv-file"
              className="font-label text-label-lg text-light-primary dark:text-text-bright"
            >
              Đính kèm file CV (PDF, DOC, DOCX)
            </label>
            <input
              id="apply-cv-file"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setCvFileName(file ? file.name : '');
              }}
              className="w-full rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-body-md p-gutter-xs file:mr-gutter-md file:py-gutter-xs file:px-gutter-md file:rounded-sm file:border-0 file:bg-light-surface-container-high dark:file:bg-dark-surface-container-high file:text-light-secondary dark:file:text-teal-accent file:font-label file:text-label-sm file:cursor-pointer"
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="p-gutter-md rounded-md bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-error-bright text-light-on-error-container dark:text-dark-on-error-container font-body text-body-md"
            >
              {formError}
            </div>
          )}

          {submittedSummary && (
            <div
              role="status"
              className="p-gutter-md rounded-md bg-light-secondary-container dark:bg-dark-secondary-container border border-light-secondary dark:border-teal-accent text-light-on-secondary-container dark:text-teal-accent font-body text-body-md flex flex-col gap-gutter-sm"
            >
              <p>
                Đã ghi nhận hồ sơ ứng tuyển vị trí <strong>{selectedJob.title}</strong> thành công! Bộ phận HR ONTOP sẽ liên hệ bạn qua Zalo/Telegram trong thời gian sớm nhất.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => onCopy(submittedSummary)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-surface dark:bg-navy-deep border border-light-secondary dark:border-teal-accent text-light-secondary dark:text-teal-accent font-label text-label-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    content_copy
                  </span>
                  <span>Sao chép thông tin gửi HR</span>
                </button>
                <a
                  href={HR_CONTACT.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-sm"
                >
                  <span>Gửi qua Telegram</span>
                </a>
                <a
                  href={HR_CONTACT.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-tertiary dark:bg-amber-accent text-light-on-tertiary dark:text-dark-on-tertiary font-label text-label-sm"
                >
                  <span>Gửi qua Zalo</span>
                </a>
              </div>
            </div>
          )}

          <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                send
              </span>
              <span>Gửi hồ sơ cho HR</span>
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
