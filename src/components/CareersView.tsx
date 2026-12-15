import { useState } from 'react';
import {
  HR_CONTACT,
  JOB_CATEGORIES,
  JOBS,
  type JobCategoryId,
  type JobPosition,
} from '../data/jobs';

interface CareersViewProps {
  onOpenJd: (job: JobPosition) => void;
  onOpenApply: (jobId?: string) => void;
  onCopy: (value: string) => void;
  onOpenTypingStudio: () => void;
}

export function CareersView({
  onOpenJd,
  onOpenApply,
  onCopy,
  onOpenTypingStudio,
}: CareersViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<JobCategoryId>('all');

  const filteredJobs =
    selectedCategory === 'all'
      ? JOBS
      : JOBS.filter((job) => job.category === selectedCategory);

  return (
    <div className="flex flex-col gap-section">
      {/* 2. Banner đầu trang (Hero Section) */}
      <section
        aria-labelledby="hero-title"
        className="rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl md:p-section flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-teal-accent font-label text-label-sm">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              public
            </span>
            <span>Remote 100% tại nhà</span>
          </span>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-amber-accent font-label text-label-sm">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              trending_up
            </span>
            <span>Thu nhập hấp dẫn · Lộ trình rõ ràng</span>
          </span>
        </div>

        <h1
          id="hero-title"
          className="font-display text-display-lg-mobile md:text-display-lg text-light-primary dark:text-text-bright text-balance max-w-4xl"
        >
          GIA NHẬP ĐỘI NGŨ ONTOP – LÀM VIỆC REMOTE 100%, BỨT PHÁ THU NHẬP
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-2xl">
          Môi trường làm việc Remote 100% tại nhà, minh bạch và năng động, đo lường hiệu suất rõ ràng theo số liệu thực tế. Tập đoàn ONTOP mang đến thu nhập hấp dẫn, lộ trình thăng tiến rõ ràng và cơ hội phát triển toàn diện.
        </p>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <a
            href="#vi-tri"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              work
            </span>
            <span>Khám phá 19 vị trí tuyển dụng</span>
          </a>

          <a
            id="tao-cv"
            href={HR_CONTACT.cvBuilderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-light-surface dark:bg-navy-deep border border-light-outline dark:border-amber-accent text-light-tertiary dark:text-amber-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              description
            </span>
            <span>Tạo CV Online ngay</span>
          </a>

          <button
            type="button"
            onClick={onOpenTypingStudio}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-light-secondary dark:hover:border-teal-accent hover:text-light-secondary dark:hover:text-teal-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              keyboard
            </span>
            <span>Kiểm tra gõ phím (Typing Studio)</span>
          </button>
        </div>
      </section>

      {/* Quyền lợi cốt lõi */}
      <section
        id="quyen-loi"
        aria-labelledby="benefits-heading"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
      >
        <h2 id="benefits-heading" className="sr-only">
          Quyền lợi nổi bật tại ONTOP
        </h2>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
          <header className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-light-secondary dark:text-teal-accent"
              aria-hidden="true"
            >
              laptop_mac
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-text-bright">
              Remote 100% linh hoạt
            </h3>
          </header>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Làm việc từ xa toàn thời gian, tiết kiệm thời gian di chuyển, tập trung hoàn toàn vào kết quả công việc.
          </p>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
          <header className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-light-tertiary dark:text-amber-accent"
              aria-hidden="true"
            >
              payments
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-text-bright">
              Thu nhập minh bạch
            </h3>
          </header>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Lương cứng cạnh tranh kết hợp cơ chế hoa hồng rõ ràng theo hiệu suất, thanh toán đúng hạn hàng tháng.
          </p>
        </article>

        <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
          <header className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-light-secondary dark:text-teal-accent"
              aria-hidden="true"
            >
              school
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-text-bright">
              Đào tạo &amp; Ngân sách lớn
            </h3>
          </header>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Quy trình onboarding bài bản từ đầu, hỗ trợ công cụ và cấp ngân sách vận hành không giới hạn cho nhân sự đạt chuẩn.
          </p>
        </article>
      </section>

      {/* 3. Danh sách đầy đủ 19 vị trí đang tuyển dụng */}
      <section id="vi-tri" aria-labelledby="jobs-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="jobs-heading"
              className="font-headline text-headline-lg text-light-primary dark:text-text-bright"
            >
              19 Vị trí đang tuyển dụng
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Lọc theo nhóm ngành phù hợp để xem mô tả công việc chi tiết hoặc nộp CV ứng tuyển trực tiếp.
            </p>
          </div>
          <span
            id="jobs-count-badge"
            className="font-mono text-mono-sm px-gutter-md py-gutter-xs rounded bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant text-light-secondary dark:text-teal-accent tabular-nums"
          >
            {filteredJobs.length} vị trí đang mở
          </span>
        </div>

        {/* Bộ lọc 6 nhóm ngành */}
        <div className="w-full">
          <div
            role="tablist"
            aria-label="Lọc vị trí theo nhóm ngành"
            className="flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant"
          >
            {JOB_CATEGORIES.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-text-bright'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lưới 19 vị trí */}
        <div id="jobs-grid" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="h-full p-gutter-xl rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change hover:border-light-secondary dark:hover:border-teal-accent"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    {job.urgent ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-amber-accent font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          local_fire_department
                        </span>
                        <span>Đang tuyển gấp</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm">
                        <span>{job.groupLabel}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-teal-accent font-label text-label-sm">
                      <span>Remote 100%</span>
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-text-bright">
                    {job.title}
                  </h3>
                </header>

                <div className="flex flex-col gap-gutter-sm">
                  <p className="font-label text-label-lg text-light-secondary dark:text-teal-accent tabular-nums">
                    {job.salary}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {job.summary}
                  </p>
                </div>
              </div>

              <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => onOpenJd(job)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-light-secondary dark:hover:border-teal-accent hover:text-light-secondary dark:hover:text-teal-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Xem JD chi tiết</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenApply(job.id)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Nộp CV / Tạo CV ứng tuyển</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Khu vực Liên hệ Bộ phận Tuyển dụng (HR Contact Section) */}
      <section id="lien-he" aria-labelledby="contact-heading">
        <article className="w-full p-gutter-xl rounded-lg bg-light-surface-container dark:bg-navy-card border border-light-outline dark:border-teal-accent flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="font-label text-label-sm text-light-tertiary dark:text-amber-accent uppercase tracking-wider">
                Bộ phận Tuyển dụng Tập đoàn ONTOP
              </span>
              <h2
                id="contact-heading"
                className="font-headline text-headline-lg text-light-primary dark:text-text-bright"
              >
                Liên hệ Bộ phận Tuyển dụng HR
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Kết nối trực tiếp với HR qua Telegram hoặc Zalo để gửi CV, nhận tư vấn vị trí phù hợp và đặt lịch phỏng vấn online nhanh chóng.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm p-gutter-md rounded-md bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-body-lg text-light-secondary dark:text-teal-accent"
                    aria-hidden="true"
                  >
                    send
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface dark:text-text-bright">
                    {HR_CONTACT.telegramHandle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(HR_CONTACT.telegramHandle)}
                  aria-label="Sao chép username Telegram"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-teal-accent hover:border-light-secondary dark:hover:border-teal-accent font-label text-label-sm transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    content_copy
                  </span>
                  <span>Copy</span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-body-lg text-light-tertiary dark:text-amber-accent"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface dark:text-text-bright tabular-nums">
                    {HR_CONTACT.phone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(HR_CONTACT.phone)}
                  aria-label="Sao chép số điện thoại Zalo"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container dark:bg-navy-card border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-tertiary dark:hover:text-amber-accent hover:border-light-tertiary dark:hover:border-amber-accent font-label text-label-sm transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    content_copy
                  </span>
                  <span>Copy</span>
                </button>
              </div>
            </div>
          </div>

          <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="inline-flex items-center gap-gutter-xs flex-wrap">
              <a
                href={HR_CONTACT.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-secondary dark:bg-teal-accent text-light-on-secondary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  send
                </span>
                <span>Liên hệ Telegram ({HR_CONTACT.telegramHandle})</span>
              </a>
              <button
                type="button"
                onClick={() => onCopy(HR_CONTACT.telegramHandle)}
                aria-label={`Sao chép ${HR_CONTACT.telegramHandle}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-teal-accent hover:border-light-secondary dark:hover:border-teal-accent transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  content_copy
                </span>
              </button>
            </div>

            <div className="inline-flex items-center gap-gutter-xs flex-wrap">
              <a
                href={`tel:${HR_CONTACT.phone}`}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-tertiary dark:bg-amber-accent text-light-on-tertiary dark:text-dark-on-tertiary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent tabular-nums whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  call
                </span>
                <span>SĐT / Zalo: {HR_CONTACT.phone}</span>
              </a>
              <a
                href={HR_CONTACT.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-amber-accent text-light-tertiary dark:text-amber-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent whitespace-nowrap shrink-0"
              >
                <span>Mở Zalo</span>
              </a>
              <button
                type="button"
                onClick={() => onCopy(HR_CONTACT.phone)}
                aria-label={`Sao chép số điện thoại ${HR_CONTACT.phone}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface dark:bg-navy-deep border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-amber-accent hover:border-light-tertiary dark:hover:border-amber-accent transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  content_copy
                </span>
              </button>
            </div>
          </footer>
        </article>
      </section>
    </div>
  );
}
