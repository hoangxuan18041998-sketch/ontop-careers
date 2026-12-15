import { useEffect } from 'react';
import { GENERAL_REQUIREMENTS, type JobPosition } from '../data/jobs';

interface JdModalProps {
  job: JobPosition | null;
  onClose: () => void;
  onApplyNow: (jobId: string) => void;
}

export function JdModal({ job, onClose, onApplyNow }: JdModalProps) {
  useEffect(() => {
    if (!job) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [job, onClose]);

  if (!job) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="jd-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-light-primary/70 dark:bg-navy-deep/80 overflow-y-auto"
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-teal-accent p-gutter-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-tertiary dark:text-amber-accent">
              {job.groupLabel} · Remote 100%
            </span>
            <h3
              id="jd-modal-title"
              className="font-headline text-headline-lg text-light-primary dark:text-text-bright"
            >
              {job.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết công việc"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent hover:border-light-secondary dark:hover:border-teal-accent cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface dark:bg-navy-deep border border-light-secondary/40 dark:border-teal-accent/40">
          <h4 className="font-label text-label-lg text-light-secondary dark:text-teal-accent">
            Quyền lợi &amp; Thu nhập
          </h4>
          <p className="font-label text-label-lg text-light-secondary dark:text-teal-accent tabular-nums">
            {job.salary}
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Cam kết Lương cứng cố định + Thưởng hiệu suất / KPI minh bạch theo kết quả công việc, thanh toán đúng hạn hàng tháng (Remote 100%).
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-label text-label-lg text-light-primary dark:text-text-bright">
            Mô tả công việc
          </h4>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-lg">
            {job.jd.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant">
          <h4 className="font-label text-label-lg text-light-tertiary dark:text-amber-accent">
            Yêu cầu chung
          </h4>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-lg">
            {GENERAL_REQUIREMENTS.map((req) => (
              <li key={req}>{req}</li>
            ))}
            {job.portfolioRequired && (
              <li className="text-light-tertiary dark:text-amber-accent font-semibold">
                Yêu cầu bắt buộc đối với nhóm {job.groupLabel}: Kèm Portfolio hoặc các sản phẩm thực tế đã làm.
              </li>
            )}
          </ul>
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={() => onApplyNow(job.id)}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Ứng tuyển vị trí này ngay</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
