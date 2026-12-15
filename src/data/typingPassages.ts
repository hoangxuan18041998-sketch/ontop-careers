export type TypingLanguage = 'vi' | 'en';

export const TYPING_PASSAGES: Record<TypingLanguage, string[]> = {
  vi: [
    'Tập đoàn ONTOP hướng tới môi trường làm việc minh bạch, tốc độ và chuẩn xác trong từng quy trình vận hành số hóa.',
    'Kỹ năng soạn thảo văn bản nhanh và chính xác giúp đội ngũ nhân sự nâng cao hiệu suất trao đổi thông tin mỗi ngày.',
    'Làm việc từ xa toàn thời gian đòi hỏi sự chủ động, kỷ luật cá nhân và khả năng phối hợp nhịp nhàng qua công cụ số.',
  ],
  en: [
    'ONTOP builds reliable digital workflows where speed, clarity, and accuracy empower every team member to deliver great work.',
    'Consistent keyboard fluency improves communication velocity and reduces friction across internal engineering and recruitment teams.',
    'Remote collaboration thrives on clear documentation, measurable outcomes, and disciplined daily execution across every department.',
  ],
};

export const INITIAL_SHOWCASE_TYPED = 'Tập đoàn ONT0P hướng ';
