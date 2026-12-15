export type JobCategoryId =
  | 'all'
  | 'kinh-doanh'
  | 'marketing'
  | 'sang-tao'
  | 'tro-ly'
  | 'nhan-su-ky-thuat';

export interface JobPosition {
  id: string;
  category: Exclude<JobCategoryId, 'all'>;
  groupLabel: string;
  title: string;
  urgent: boolean;
  portfolioRequired: boolean;
  salary: string;
  summary: string;
  jd: string[];
}

export interface JobCategoryTab {
  id: JobCategoryId;
  label: string;
  count: number;
}

export const HR_CONTACT = {
  telegramHandle: '@BASTIAN_HRONTOP',
  telegramUrl: 'https://t.me/BASTIAN_HRONTOP',
  phone: '0353378290',
  zaloUrl: 'https://zalo.me/0353378290',
  cvBuilderUrl: 'https://ontop-cv.vercel.app',
  typingTestUrl: 'https://ontop-typing-ten.vercel.app/',
} as const;

export const GENERAL_REQUIREMENTS: string[] = [
  'Độ tuổi từ 20 - 35 tuổi, tác phong làm việc chuyên nghiệp.',
  'Có PC hoặc Laptop cá nhân cấu hình ổn định và đường truyền Internet tốc độ cao.',
  'Thái độ kỷ luật, chủ động giao tiếp và cam kết hoàn thành KPI khi làm việc Remote 100%.',
];

export const JOB_CATEGORIES: JobCategoryTab[] = [
  { id: 'all', label: 'Tất cả (19)', count: 19 },
  { id: 'kinh-doanh', label: 'Kinh doanh & CSKH (4)', count: 4 },
  { id: 'marketing', label: 'Marketing & Truyền thông (4)', count: 4 },
  { id: 'sang-tao', label: 'Sáng tạo & Thiết kế (3)', count: 3 },
  { id: 'tro-ly', label: 'Khối Trợ lý (6)', count: 6 },
  { id: 'nhan-su-ky-thuat', label: 'Nhân sự & Kỹ thuật (2)', count: 2 },
];

export const JOBS: JobPosition[] = [
  // 1. Kinh doanh & CSKH (4)
  {
    id: 'sale-online-1',
    category: 'kinh-doanh',
    groupLabel: 'Kinh doanh & CSKH',
    title: 'Sale Online 1',
    urgent: true,
    portfolioRequired: false,
    salary: 'Lương cứng 10 - 20 triệu + 22% hoa hồng',
    summary: 'Không yêu cầu kinh nghiệm - Đào tạo từ A-Z, cấp ngân sách Ads không giới hạn.',
    jd: [
      'Tiếp nhận data khách hàng có sẵn từ hệ thống marketing, tư vấn và chốt đơn trực tuyến.',
      'Không yêu cầu kinh nghiệm trước đó — được đào tạo quy trình bài bản từ A-Z.',
      'Được cấp ngân sách quảng cáo không giới hạn khi đạt ngưỡng hiệu suất chuẩn.',
      'Theo dõi tiến độ đơn hàng và phối hợp đội ngũ vận hành để tối ưu tỷ lệ chuyển đổi.',
    ],
  },
  {
    id: 'sale-online-2',
    category: 'kinh-doanh',
    groupLabel: 'Kinh doanh & CSKH',
    title: 'Sale Online 2',
    urgent: true,
    portfolioRequired: false,
    salary: 'Lương cứng 17 - 22 triệu + 20% hoa hồng',
    summary: 'Mức lương cứng cao dành cho ứng viên có nền tảng tư vấn, cấp ngân sách Ads không giới hạn.',
    jd: [
      'Trực tiếp tư vấn, đàm phán và chốt hợp đồng/đơn hàng giá trị cao qua kênh trực tuyến.',
      'Khai thác tối đa tệp khách hàng tiềm năng với ngân sách Ads cấp không giới hạn.',
      'Đo lường tỷ lệ chuyển đổi cá nhân và phối hợp phản hồi chất lượng lead cho bộ phận Ads.',
      'Đảm bảo KPI doanh số hàng tuần/tháng theo cơ chế minh bạch của tập đoàn.',
    ],
  },
  {
    id: 'fk-online',
    category: 'kinh-doanh',
    groupLabel: 'Kinh doanh & CSKH',
    title: 'FK Online',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Công việc ổn định lâu dài, quy trình vận hành chuẩn hóa và đào tạo chi tiết.',
    jd: [
      'Kiểm tra và xét duyệt các lệnh nhận KM hoặc lệnh rút tiền của khách.',
      'Phát hiện, xác minh và xử lý các trường hợp có dấu hiệu gian lận giao dịch bên rút tiền như chơi lạm dụng hay đối đầu hay cược tất tay, lạm dụng khuyến mãi hoặc hoạt động bất thường của KH.',
      'Thực hiện xét duyệt đơn hàng, đảm bảo thông tin giao dịch chính xác, đầy đủ và tuân thủ quy trình vận hành.',
    ],
  },
  {
    id: 'cskh-online',
    category: 'kinh-doanh',
    groupLabel: 'Kinh doanh & CSKH',
    title: 'CSKH Online',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Chăm sóc và hỗ trợ khách hàng trực tuyến, giải đáp thắc mắc kịp thời và chuyên nghiệp.',
    jd: [
      'Tiếp nhận yêu cầu, giải đáp thắc mắc và hướng dẫn khách hàng trên các kênh chat/hotline.',
      'Theo dõi lịch sử hỗ trợ, xử lý khiếu nại phát sinh khéo léo và đúng quy định.',
      'Thu thập ý kiến đóng góp của khách hàng để cải thiện chất lượng dịch vụ.',
      'Duy trì tỷ lệ hài lòng khách hàng (CSAT) và thời gian phản hồi nhanh.',
    ],
  },
  // 2. Marketing & Truyền thông (4)
  {
    id: 'ads-new-online',
    category: 'marketing',
    groupLabel: 'Marketing & Truyền thông',
    title: 'Ads New Online',
    urgent: true,
    portfolioRequired: false,
    salary: 'LCB 18 - 23 triệu + 1% - 7% hoa hồng',
    summary: 'Facebook & TikTok Ads — triển khai chiến dịch mới, tối ưu chi phí chuyển đổi.',
    jd: [
      'Nghiên cứu sản phẩm, thiết lập và vận hành chiến dịch quảng cáo trên Facebook Ads & TikTok Ads.',
      'Theo dõi sát các chỉ số CPM, CTR, CPA để tối ưu ngân sách và mở rộng tệp khách hàng mới.',
      'Phối hợp bộ phận Media/Design sản xuất các mẫu creative mới liên tục.',
      'Lập báo cáo hiệu quả chiến dịch hàng ngày và đề xuất hướng scale ngân sách.',
    ],
  },
  {
    id: 'ads-brand-online',
    category: 'marketing',
    groupLabel: 'Marketing & Truyền thông',
    title: 'Ads Brand Online',
    urgent: true,
    portfolioRequired: false,
    salary: 'LCB 18 - 23 triệu + 1,5% - 3% hoa hồng',
    summary: 'Tuyển gấp, yêu cầu kinh nghiệm thực chiến chạy ngân sách lớn và xây dựng thương hiệu.',
    jd: [
      'Vận hành các chiến dịch quảng cáo thương hiệu (Brand Ads) quy mô ngân sách lớn.',
      'Xây dựng cấu trúc tài khoản bền vững, kiểm soát rủi ro và giữ vững ROAS mục tiêu.',
      'Phân tích hành vi người dùng, A/B testing thông điệp và tối ưu phễu chuyển đổi.',
      'Yêu cầu có kinh nghiệm thực chiến chạy Ads đa nền tảng và xử lý tình huống nhanh.',
    ],
  },
  {
    id: 'seo',
    category: 'marketing',
    groupLabel: 'Marketing & Truyền thông',
    title: 'SEO',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI (Traffic & Top từ khóa)',
    summary: 'Tối ưu hóa công cụ tìm kiếm, phát triển lưu lượng truy cập tự nhiên bền vững.',
    jd: [
      'Nghiên cứu bộ từ khóa, lập kế hoạch cấu trúc website và chiến lược SEO tổng thể.',
      'Thực hiện tối ưu Onpage, Technical SEO và xây dựng hệ thống liên kết Offpage chất lượng.',
      'Theo dõi biến động thứ hạng trên Google Search Console, Ahrefs và Analytics.',
      'Phối hợp với đội ngũ Content/Trợ lý SEO để nâng cao tỷ lệ chuyển đổi từ organic traffic.',
    ],
  },
  {
    id: 'truyen-thong',
    category: 'marketing',
    groupLabel: 'Marketing & Truyền thông',
    title: 'Truyền thông',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI chiến dịch',
    summary: 'Sáng tạo nội dung, quản lý kênh truyền thông thương hiệu và gia tăng độ nhận diện.',
    jd: [
      'Lên kế hoạch nội dung và quản lý các kênh truyền thông chính thức của Tập đoàn ONTOP.',
      'Viết bài PR, thông cáo báo chí, nội dung mạng xã hội thu hút và đúng định vị thương hiệu.',
      'Phối hợp triển khai các chiến dịch truyền thông nội bộ và tuyển dụng.',
      'Đo lường tương tác, mức độ phủ sóng và đề xuất ý tưởng truyền thông mới.',
    ],
  },
  // 3. Sáng tạo & Thiết kế (3)
  {
    id: 'ui-ux',
    category: 'sang-tao',
    groupLabel: 'Sáng tạo & Thiết kế',
    title: 'UI/UX',
    urgent: false,
    portfolioRequired: true,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI · Yêu cầu Portfolio',
    summary: 'Thiết kế giao diện người dùng và tối ưu trải nghiệm sản phẩm số trên web/app.',
    jd: [
      'Thiết kế wireframe, prototype và giao diện UI hoàn chỉnh cho các sản phẩm web/app nội bộ và khách hàng.',
      'Xây dựng và duy trì Design System đồng bộ trên Figma.',
      'Phối hợp chặt chẽ với đội ngũ lập trình và sản phẩm để đảm bảo trải nghiệm mượt mà.',
      'Nghiên cứu hành vi người dùng và cải tiến luồng thao tác liên tục.',
    ],
  },
  {
    id: 'media',
    category: 'sang-tao',
    groupLabel: 'Sáng tạo & Thiết kế',
    title: 'Media',
    urgent: true,
    portfolioRequired: true,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI Video',
    summary: 'Quay dựng, biên tập video quảng cáo, viral clip và hình ảnh truyền thông.',
    jd: [
      'Lên ý tưởng kịch bản, quay dựng và hậu kỳ video quảng cáo cho TikTok, Facebook Reels, YouTube.',
      'Cắt ghép, chỉnh màu, lồng tiếng và thêm hiệu ứng motion thu hút trong 3 giây đầu.',
      'Phối hợp cùng bộ phận Ads để tối ưu hook video tăng tỷ lệ giữ chân người xem.',
      'Quản lý kho tư liệu media và cập nhật nhanh các xu hướng dựng video mới.',
    ],
  },
  {
    id: 'design',
    category: 'sang-tao',
    groupLabel: 'Sáng tạo & Thiết kế',
    title: 'Design',
    urgent: false,
    portfolioRequired: true,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI · Yêu cầu Portfolio',
    summary: 'Thiết kế ấn phẩm đồ họa 2D, banner quảng cáo, bộ nhận diện thương hiệu.',
    jd: [
      'Thiết kế banner quảng cáo, poster, thumbnail và ấn phẩm truyền thông số.',
      'Phát triển bộ nhận diện thương hiệu, tài liệu tuyển dụng và ấn phẩm nội bộ.',
      'Đảm bảo tính thẩm mỹ, bố cục rõ ràng và đúng quy chuẩn màu sắc của ONTOP.',
      'Phối hợp linh hoạt với team Marketing để bàn giao thiết kế đúng tiến độ.',
    ],
  },
  // 4. Khối Trợ lý (6)
  {
    id: 'tro-ly-ads',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý Ads',
    urgent: true,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Theo dõi ngân sách, tổng hợp báo cáo chỉ số quảng cáo và lưu trữ tài nguyên.',
    jd: [
      'Tổng hợp số liệu chi tiêu, hiệu suất chiến dịch Ads theo khung giờ và theo ngày.',
      'Quản lý, phân bổ và lưu trữ tài nguyên tài khoản quảng cáo gọn gàng, bảo mật.',
      'Cảnh báo kịp thời các chỉ số bất thường để chuyên viên Ads xử lý nhanh.',
      'Hỗ trợ các công việc hành chính, đối soát dữ liệu cho phòng Marketing.',
    ],
  },
  {
    id: 'tro-ly-sale',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý Sale',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI đội nhóm',
    summary: 'Lọc data khách hàng, điều phối lịch hẹn và cập nhật tiến độ chốt đơn.',
    jd: [
      'Tiếp nhận, phân loại và chia data khách hàng cho đội ngũ Sale Online theo ca.',
      'Theo dõi tiến độ chăm sóc, nhắc lịch hẹn và cập nhật trạng thái đơn hàng trên hệ thống.',
      'Tổng hợp bảng doanh số ngày/tuần của từng nhân sự Sale.',
      'Hỗ trợ chuẩn bị tài liệu bán hàng và giải quyết các vướng mắc vận hành.',
    ],
  },
  {
    id: 'tro-ly-oa',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý OA',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Quản lý và vận hành hệ thống Official Account, hỗ trợ điều phối thông tin.',
    jd: [
      'Giám sát, theo dõi và hỗ trợ công việc của nhân viên.',
      'Thực hiện các thủ tục nhân sự: nhận việc, nghỉ việc.',
      'Check góc làm việc, đảm bảo tuân thủ quy định.',
      'Lập và làm bảng lương cho nhân viên nghỉ việc.',
    ],
  },
  {
    id: 'tro-ly-kiem-toan',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý Kiểm toán',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Kiểm tra, đối chiếu số liệu sổ sách, rà soát chứng từ cẩn thận và chính xác.',
    jd: [
      'Kiểm tra, đối chiếu số liệu doanh thu, chi phí Ads và hoa hồng giữa các bộ phận.',
      'Rà soát chứng từ, hóa đơn và phát hiện kịp thời các sai lệch dữ liệu.',
      'Lập báo cáo kiểm soát nội bộ định kỳ bằng Excel / Google Sheets.',
      'Đảm bảo tính minh bạch và chính xác tuyệt đối trong hệ thống sổ sách.',
    ],
  },
  {
    id: 'tro-ly-nguyen-lieu',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý Nguyên liệu',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Quản lý, theo dõi và điều phối nguồn nguyên liệu phục vụ vận hành liên tục.',
    jd: [
      'Kiểm kê, phân loại và quản lý kho nguyên liệu số / tài nguyên phục vụ vận hành.',
      'Cấp phát kịp thời theo đề xuất của các phòng ban và ghi nhận lịch sử xuất nhập.',
      'Kiểm tra chất lượng định kỳ và chủ động bổ sung khi nguồn dự trữ xuống thấp.',
      'Báo cáo tồn kho và tối ưu chi phí sử dụng nguyên liệu.',
    ],
  },
  {
    id: 'tro-ly-seo',
    category: 'tro-ly',
    groupLabel: 'Khối Trợ lý',
    title: 'Trợ lý SEO',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI',
    summary: 'Hỗ trợ triển khai từ khóa, kiểm tra bài viết và theo dõi thứ hạng hàng ngày.',
    jd: [
      'Đăng tải, định dạng chuẩn SEO và kiểm tra lỗi chính tả, hình ảnh cho bài viết.',
      'Cập nhật bảng theo dõi thứ hạng từ khóa và liên kết nội bộ theo hướng dẫn.',
      'Hỗ trợ thu thập danh sách từ khóa mới và phân tích đối thủ cơ bản.',
      'Phối hợp cùng chuyên viên SEO hoàn thành tiến độ nội dung hàng tuần.',
    ],
  },
  // 5. Nhân sự & Kỹ thuật (2)
  {
    id: 'hr',
    category: 'nhan-su-ky-thuat',
    groupLabel: 'Nhân sự & Kỹ thuật',
    title: 'HR',
    urgent: true,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI tuyển dụng',
    summary: 'Tìm kiếm ứng viên, sàng lọc hồ sơ, sắp xếp phỏng vấn và gắn kết nhân sự.',
    jd: [
      'Đăng tin tuyển dụng đa kênh, tìm kiếm và tiếp cận ứng viên phù hợp cho 19 vị trí của tập đoàn.',
      'Sàng lọc CV, đặt lịch phỏng vấn online và đồng hành cùng ứng viên trong quá trình nhận việc.',
      'Thực hiện onboarding, theo dõi trải nghiệm nhân sự mới và tổ chức gắn kết nội bộ.',
      'Cập nhật dữ liệu ứng viên và tối ưu tỷ lệ chuyển đổi tuyển dụng.',
    ],
  },
  {
    id: 'it',
    category: 'nhan-su-ky-thuat',
    groupLabel: 'Nhân sự & Kỹ thuật',
    title: 'IT',
    urgent: false,
    portfolioRequired: false,
    salary: 'Lương cứng cố định + Thưởng hiệu suất / KPI dự án',
    summary: 'Hỗ trợ kỹ thuật hệ thống, phần mềm, mạng và bảo mật nội bộ cho nhân sự Remote.',
    jd: [
      'Hỗ trợ kỹ thuật (Helpdesk) từ xa cho nhân sự về phần mềm, tài khoản và kết nối hệ thống.',
      'Quản trị hạ tầng mạng, máy chủ, phân quyền truy cập và sao lưu dữ liệu định kỳ.',
      'Giám sát an toàn thông tin, phát hiện và xử lý kịp thời các lỗ hổng bảo mật.',
      'Phối hợp triển khai và tối ưu các công cụ làm việc nội bộ của ONTOP.',
    ],
  },
];
