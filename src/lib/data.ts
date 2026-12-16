export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://mchuythinh-preview.vercel.app";

export const site = {
  name: "Huy Thịnh",
  legalName: "Lê Huy Thịnh",
  role: "MC / Host Livestream / Voice Talent",
  tagline: "Chuyên nghiệp trên sóng, tự nhiên trên sân khấu, cuốn hút trên từng khung hình",
  description:
    "Huy Thịnh — MC truyền hình & sự kiện, Host Livestream thương mại điện tử, Voice Talent lồng tiếng quảng cáo và giảng viên đào tạo kỹ năng giao tiếp, thuyết trình, livestream bán hàng.",
  phone: "0383 476 528",
  phoneHref: "tel:+84383476528",
  email: "lehuythinh456@gmail.com",
  facebook: "https://www.facebook.com/HuyThinhMC/",
  tiktok: "https://www.tiktok.com/@thinhradio",
  zalo: "https://zalo.me/0383476528",
  region: "TP. Hồ Chí Minh & toàn quốc",
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  placeholder?: boolean;
};

// Đang chờ nhận xét thật từ khách hàng/đối tác — thay nội dung placeholder bên dưới
// bằng trích dẫn thật (tin nhắn, email cảm ơn...) khi có, giữ nguyên cấu trúc.
export const testimonials: Testimonial[] = [
  {
    quote: "Đang chờ nhận xét từ đối tác — sẽ cập nhật sớm.",
    name: "Chưa có nhận xét",
    role: "",
    placeholder: true,
  },
  {
    quote: "Đang chờ nhận xét từ đối tác — sẽ cập nhật sớm.",
    name: "Chưa có nhận xét",
    role: "",
    placeholder: true,
  },
  {
    quote: "Đang chờ nhận xét từ đối tác — sẽ cập nhật sớm.",
    name: "Chưa có nhận xét",
    role: "",
    placeholder: true,
  },
];

export const stats = [
  { value: "6+", label: "năm BTV / MC Truyền hình - Sự kiện" },
  { value: "6+", label: "năm kinh nghiệm Host Livestream" },
  { value: "5+", label: "năm đào tạo Giọng nói - Giao tiếp - Thuyết trình" },
  { value: "40+", label: "thương hiệu & đối tác đã đồng hành" },
];

export const bio = {
  heading: "Xin chào, tôi là Huy Thịnh",
  paragraphs: [
    "Tôi hoạt động trong lĩnh vực truyền thông và giải trí với vai trò MC truyền hình - sự kiện, Host Livestream, Voice Talent và giảng viên đào tạo kỹ năng giao tiếp. Với nền tảng giọng nói được rèn luyện bài bản và kinh nghiệm thực chiến trên nhiều sân khấu, tôi luôn hướng tới sự chuyên nghiệp, tự nhiên và truyền cảm hứng trong từng chương trình.",
    "Từ trường quay truyền hình, sân khấu sự kiện doanh nghiệp, đến phòng thu lồng tiếng và các phiên livestream bán hàng triệu lượt xem — mỗi vai trò đều được tôi chuẩn bị kỹ lưỡng về kịch bản, tâm thế và năng lượng để mang lại trải nghiệm tốt nhất cho khách hàng và khán giả.",
  ],
};

export const achievements = [
  {
    title: "Gương mặt triển vọng",
    detail: "Người dẫn chương trình Phát thanh - Truyền hình 2021",
  },
  {
    title: "Giám khảo The MC Race 2026",
    detail: "Hội đồng Giám khảo Vòng Bán kết cuộc thi Người dẫn chương trình",
  },
  {
    title: "Biên tập viên / VJ",
    detail: "Đài Tiếng nói Việt Nam VOV3 — The One Radio",
  },
  {
    title: "Nhân viên triển vọng 2024",
    detail: "Thalic Voice",
  },
  {
    title: "Cộng tác viên biên tập & đưa tin",
    detail: "Báo Pháp luật TP. Hồ Chí Minh",
  },
  {
    title: "Báo chí đưa tin",
    detail: "Thanh Niên, Sài Gòn Giải Phóng — cuộc thi Người dẫn chương trình PT-TH",
  },
];

export type ExpertiseArea = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const expertise: ExpertiseArea[] = [
  {
    id: "su-kien",
    title: "MC Truyền hình & Sự kiện",
    description:
      "Dẫn dắt chương trình truyền hình, hội nghị doanh nghiệp, gala, cuộc thi và các sự kiện quy mô lớn nhỏ.",
    items: ["Hội nghị - hội thảo doanh nghiệp", "Gala & lễ trao giải", "Cuộc thi sắc đẹp - học đường"],
  },
  {
    id: "livestream",
    title: "Host Livestream",
    description:
      "Dẫn dắt phiên livestream bán hàng trên các sàn thương mại điện tử lớn, tối ưu tương tác và chốt đơn.",
    items: ["Lazada", "Shopee", "TikTok Shop"],
  },
  {
    id: "voice-talent",
    title: "Voice Talent",
    description:
      "Lồng tiếng quảng cáo, thuyết minh thương hiệu với chất giọng chuyên nghiệp, truyền cảm.",
    items: ["TVC quảng cáo", "Thuyết minh thương hiệu", "Nội dung âm thanh doanh nghiệp"],
  },
  {
    id: "dao-tao",
    title: "Đào tạo & Biên tập",
    description:
      "Giảng dạy kỹ năng livestream bán hàng, giao tiếp, thuyết trình; biên tập kịch bản radio cho trường học và doanh nghiệp.",
    items: ["Khoá livestream bán hàng", "Giao tiếp & thuyết trình", "Biên tập kịch bản radio"],
  },
];

export type PortfolioCategory = "su-kien" | "livestream" | "voice-talent" | "dao-tao";

export type PortfolioItem = {
  category: PortfolioCategory;
  title: string;
  meta?: string;
  /** Giới thiệu sơ về chương trình, hiển thị dưới tên trên thẻ dự án. */
  description?: string;
  /** Cover photo shown on the grid card. */
  image?: string;
  /** Full set of photos for this event, shown in the lightbox when the card is clicked. Falls back to [image] when omitted. */
  images?: string[];
  /** Video / file voice đã lồng tiếng cho thương hiệu; bấm vào thẻ sẽ mở trình phát. */
  media?: VoiceMedia[];
  /** Logo thương hiệu cho thẻ Voice Talent (khác với `image`/`images`, không đưa vào Lightbox). */
  logo?: string;
  /** Ẩn khỏi tab "Tất cả", chỉ hiện khi khách mở đúng thư mục (tab) của mục đó. */
  hideInAll?: boolean;
};

export type VoiceMedia = {
  /** Nơi đặt video/file voice. Mặc định là Google Drive. "file" = tự host trong public/. */
  source?: "drive" | "facebook" | "youtube" | "file";
  kind: "video" | "audio";
  /** Drive: ID file (chia sẻ "Bất kỳ ai có đường liên kết") · YouTube: ID video · Facebook: link đầy đủ của reel/video công khai · file: đường dẫn trong public/ (vd "/audio/ten-file.mp3"). */
  id: string;
  /** Video dọc (reel 9:16): khung phát sẽ cao hơn. */
  portrait?: boolean;
  /** Tên hiển thị khi một thương hiệu có nhiều video. */
  label?: string;
};

export const portfolioCategories: { id: PortfolioCategory; label: string }[] = [
  { id: "su-kien", label: "Sự kiện" },
  { id: "livestream", label: "Livestream" },
  { id: "voice-talent", label: "Voice Talent" },
  { id: "dao-tao", label: "Giảng dạy" },
];

/** Thương hiệu đã đồng hành livestream (theo profile livestream), hiển thị đầu thư mục Livestream. */
export const livestreamBrands: string[] = [
  "Lazada",
  "Shopee",
  "Samsung",
  "ASUS",
  "Epson",
  "Instax Fujifilm",
  "Knorr",
  "Highlands Coffee",
  "Gờ Café",
  "Pônnie",
  "KIDO Group",
  "SuperSports",
  "Biti's",
  "Nguyễn Kim",
  "Daikin",
  "Robot",
  "IMÈNE",
  "BeeCube",
  "Bami Home",
  "Clever Box",
  "Hanama",
  "Lazychef",
  "Bamozo",
  "Anessa",
  "Duo&Talent",
];

export const portfolio: PortfolioItem[] = [
  {
    category: "su-kien",
    title: "Unilever x FIFA World Cup 2026™",
    description:
      "Sự kiện thương hiệu của Unilever gắn với mùa FIFA World Cup 2026™, Thịnh đảm nhận vai trò người dẫn chương trình.",
    meta: "Người dẫn chương trình",
    image: "/images/portfolio/su-kien-unilever-fifa-3.jpg",
    images: [
      "/images/portfolio/su-kien-unilever-fifa-3.jpg",
      "/images/portfolio/su-kien-unilever-fifa-4.jpg",
      "/images/portfolio/su-kien-unilever-fifa-2.jpg",
      "/images/portfolio/su-kien-unilever-fifa.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "CALI CLUB — Vui chơi Hàn Quốc",
    meta: "MC sự kiện",
    description: "Sự kiện trò chơi tương tác của CALI CLUB Vietnam với chủ đề Step into the Game World.",
    image: "/images/portfolio/su-kien-cali-club-2.jpg",
    images: [
      "/images/portfolio/su-kien-cali-club-2.jpg",
      "/images/portfolio/su-kien-cali-club-3.jpg",
      "/images/portfolio/su-kien-cali-club-4.jpg",
      "/images/portfolio/su-kien-cali-club-5.jpg",
      "/images/portfolio/su-kien-cali-club-6.jpg",
      "/images/portfolio/su-kien-cali-club-7.jpg",
      "/images/portfolio/su-kien-cali-club-8.jpg",
      "/images/portfolio/su-kien-cali-club-9.jpg",
      "/images/portfolio/su-kien-cali-club-10.jpg",
      "/images/portfolio/su-kien-cali-club.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Hutech Next Gen Creative",
    meta: "MC sự kiện",
    description: "Vòng chung kết cuộc thi The Next Gen Creators – Mùa 3 tại HUTECH, tháng 4/2026.",
    image: "/images/portfolio/su-kien-hutech-next-gen.jpg",
    images: [
      "/images/portfolio/su-kien-hutech-next-gen.jpg",
      "/images/portfolio/su-kien-hutech-next-gen-2.jpg",
      "/images/portfolio/su-kien-hutech-next-gen-3.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Giám khảo The MC Race 2026",
    meta: "Ban Giám khảo Vòng Bán kết — Đại học Ngân hàng TP.HCM",
    description:
      "Thịnh được Ban Tổ chức mời làm thành viên Hội đồng Giám khảo Vòng Bán kết cuộc thi Người dẫn chương trình The MC Race 2026, tổ chức tại Trường Đại học Ngân hàng TP.HCM.",
    image: "/images/portfolio/su-kien-giam-khao-mc-race-ngan-hang.jpg",
    images: [
      "/images/portfolio/su-kien-giam-khao-mc-race-ngan-hang.jpg",
      "/images/portfolio/su-kien-mc-race-2026.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Fan Screening Huy Ka — Võ Điền Gia Huy",
    meta: "MC sự kiện",
    description: "Buổi fan screening tại rạp phim dành cho người hâm mộ Võ Điền Gia Huy (Huy Ka).",
    image: "/images/portfolio/su-kien-fan-screening-huy-ka.jpg",
    images: [
      "/images/portfolio/su-kien-fan-screening-huy-ka.jpg",
      "/images/portfolio/su-kien-fan-screening-huy-ka-2.jpg",
      "/images/portfolio/su-kien-fan-screening-huy-ka-3.jpg",
      "/images/portfolio/su-kien-fan-screening-huy-ka-4.jpg",
      "/images/portfolio/su-kien-fan-screening-huy-ka-5.jpg",
      "/images/portfolio/su-kien-fan-screening-huy-ka-6.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "HTV — Lên xe đi người đẹp",
    meta: "MC truyền hình",
    description: "Chương trình truyền hình phát sóng trên HTV, Thịnh tham gia dẫn dắt.",
    image: "/images/portfolio/su-kien-htv-len-xe-2.jpg",
    images: [
      "/images/portfolio/su-kien-htv-len-xe-2.jpg",
      "/images/portfolio/su-kien-htv-len-xe-3.jpg",
      "/images/portfolio/su-kien-htv-len-xe.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Đạt Vĩnh Tiến — Kỷ niệm 20 năm",
    meta: "MC sự kiện",
    description: "Chương trình kỷ niệm 20 năm (2005 – 2025) của Đạt Vĩnh Tiến, tổ chức tại sân golf Tân Sơn Nhất.",
    image: "/images/portfolio/su-kien-dat-vinh-tien-20-nam.jpg",
    images: [
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-2.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-3.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-4.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-5.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-6.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-7.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-8.jpg",
      "/images/portfolio/su-kien-dat-vinh-tien-20-nam-9.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Gala Chào Đón Tân Sinh Viên NTTU 2025 - 2026",
    description:
      "Đêm gala âm nhạc chào đón tân sinh viên năm học 2025 – 2026 của Đại học Nguyễn Tất Thành, thực hiện cùng NTTU Studio.",
    meta: "MC sự kiện · NTTU Studio",
    image: "/images/portfolio/su-kien-nttu-gala.jpg",
    images: [
      "/images/portfolio/su-kien-nttu-gala.jpg",
      "/images/portfolio/su-kien-nttu-gala-2.jpg",
      "/images/portfolio/su-kien-nttu-gala-3.jpg",
      "/images/portfolio/su-kien-nttu-gala-4.jpg",
      "/images/portfolio/su-kien-nttu-gala-6.jpg",
      "/images/portfolio/su-kien-nttu-gala-7.jpg",
      "/images/portfolio/su-kien-nttu-gala-8.jpg",
      "/images/portfolio/su-kien-nttu-gala-9.jpg",
      "/images/portfolio/su-kien-nttu-gala-10.jpg",
      "/images/portfolio/su-kien-nttu-gala-5.jpg",
      "/images/portfolio/su-kien-nttu-gala-11.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Khai giảng Đại học Nguyễn Tất Thành",
    description:
      "Lễ khai giảng của Đại học Nguyễn Tất Thành với khoảng 5.000 khán giả tham dự.",
    meta: "MC sự kiện · 5.000 khán giả",
    image: "/images/portfolio/su-kien-khai-giang-nttu.jpg",
    images: [
      "/images/portfolio/su-kien-khai-giang-nttu.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-2.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-3.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-4.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-5.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-6.jpg",
      "/images/portfolio/su-kien-khai-giang-nttu-7.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Ngày hội Văn hoá & Việc làm Việt – Hàn 2025",
    meta: "MC sự kiện",
    description:
      "Vietnam – Korea Cultural & Job Fair Festival 2025, có sự tham dự của Tổng Lãnh sự quán Hàn Quốc tại TP.HCM, lãnh đạo doanh nghiệp Việt – Hàn và khoảng 30 cơ quan báo chí, trong đó có KBS.",
    image: "/images/portfolio/su-kien-viet-han-2025.jpg",
    images: [
      "/images/portfolio/su-kien-viet-han-2025.jpg",
      "/images/portfolio/su-kien-ngay-hoi-viet-han-2025.jpg",
      "/images/portfolio/su-kien-ngay-hoi-viet-han-2025-2.jpg",
      "/images/portfolio/su-kien-viet-han-2025-2.jpg",
      "/images/portfolio/su-kien-ngay-hoi-viet-han-2025-3.jpg",
      "/images/portfolio/su-kien-ngay-hoi-viet-han-2025-4.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Talkshow “Chuyện nhà” — Nguyễn Kim x Daikin",
    meta: "Host talkshow",
    description:
      "Chuỗi talkshow “Chuyện nhà” của Nguyễn Kim, chia sẻ giải pháp giúp ngôi nhà thông minh, tiện lợi và “xanh” hơn, cùng khách mời từ Daikin Vietnam và KOL Châu Muối.",
    image: "/images/portfolio/su-kien-talkshow-nguyen-kim.jpg",
    images: [
      "/images/portfolio/su-kien-talkshow-nguyen-kim.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-2.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-4.jpg",
      "/images/portfolio/su-kien-talkshow-nguyen-kim-2.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-3.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Fashion Show \"Sắc Hương Di Sản\"",
    description:
      "Chương trình trình diễn thời trang \"Sắc Hương Di Sản\", Thịnh dẫn dắt toàn bộ chương trình.",
    meta: "MC sự kiện",
    image: "/images/portfolio/su-kien-fashion-show.jpg",
    images: [
      "/images/portfolio/su-kien-fashion-show.jpg",
      "/images/portfolio/su-kien-fashion-show-2.jpg",
      "/images/portfolio/su-kien-fashion-show-3.jpg",
      "/images/portfolio/su-kien-fashion-show-4.jpg",
      "/images/portfolio/su-kien-fashion-show-5.jpg",
      "/images/portfolio/su-kien-fashion-show-6.jpg",
      "/images/portfolio/su-kien-fashion-show-7.jpg",
      "/images/portfolio/su-kien-fashion-show-8.jpg",
      "/images/portfolio/su-kien-fashion-show-9.jpg",
      "/images/portfolio/su-kien-fashion-show-10.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Year End Party — Shinhan Group Beauty Legends",
    description:
      "Tiệc tri ân cuối năm của Shinhan Group Beauty Legends với phần dẫn dắt chương trình và kết nối nghệ sĩ.",
    meta: "MC sự kiện",
    image: "/images/portfolio/su-kien-year-end-shinhan.jpg",
    images: [
      "/images/portfolio/su-kien-year-end-shinhan.jpg",
      "/images/portfolio/su-kien-year-end-shinhan-2.jpg",
      "/images/portfolio/su-kien-year-end-shinhan-3.jpg",
      "/images/portfolio/su-kien-year-end-shinhan-4.jpg",
      "/images/portfolio/su-kien-year-end-shinhan-6.jpg",
      "/images/portfolio/su-kien-year-end-shinhan-5.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Vở diễn tốt nghiệp “Bến đợi đời người”",
    meta: "Voice off & MC",
    description:
      "Đêm diễn báo cáo tốt nghiệp lớp Đạo diễn sân khấu K7A, Trường Đại học Sân khấu – Điện ảnh TP.HCM, tháng 3/2025. Thịnh đảm nhận voice off và dẫn chương trình.",
    image: "/images/portfolio/su-kien-ben-doi-doi-nguoi-4.jpg",
    images: [
      "/images/portfolio/su-kien-ben-doi-doi-nguoi-4.jpg",
      "/images/portfolio/su-kien-ben-doi-doi-nguoi-3.jpg",
      "/images/portfolio/su-kien-ben-doi-doi-nguoi.jpg",
      "/images/portfolio/su-kien-ben-doi-doi-nguoi-2.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Gameshow truyền hình \"Siêu Thị Voucher\"",
    description:
      "Gameshow truyền hình \"Siêu Thị Voucher\" với các phần chơi tương tác và quà tặng voucher cho người chơi.",
    meta: "MC truyền hình",
    image: "/images/portfolio/su-kien-sieu-thi-voucher.jpg",
    images: [
      "/images/portfolio/su-kien-sieu-thi-voucher.jpg",
      "/images/portfolio/su-kien-sieu-thi-voucher-2.jpg",
      "/images/portfolio/su-kien-sieu-thi-voucher-3.jpg",
      "/images/portfolio/su-kien-sieu-thi-voucher-4.jpg",
      "/images/portfolio/su-kien-sieu-thi-voucher-5.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Talkshow \"Ra Chơi Hóng Chuyện Nghề\" — HUTECH",
    description:
      "Talkshow hướng nghiệp \"Ra Chơi Hóng Chuyện Nghề\" tại HUTECH, trò chuyện cùng khách mời về các ngành nghề.",
    meta: "MC talkshow",
    image: "/images/portfolio/su-kien-talkshow-hutech.jpg",
    images: [
      "/images/portfolio/su-kien-talkshow-hutech.jpg",
      "/images/portfolio/su-kien-talkshow-hutech-2.jpg",
      "/images/portfolio/su-kien-talkshow-hutech-3.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "HUTECH Law in Frames — Vòng chung kết",
    meta: "Sự kiện · HUTECH",
    description: "Vòng chung kết cuộc thi HUTECH Law in Frames.",
    image: "/images/portfolio/su-kien-hutech-law-in-frames.jpg",
    images: [
      "/images/portfolio/su-kien-hutech-law-in-frames.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-2.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-3.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-4.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-6.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-7.jpg",
      "/images/portfolio/su-kien-hutech-law-in-frames-5.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Hội nghị Đối thoại Doanh nghiệp Thương mại điện tử TP. Hồ Chí Minh",
    meta: "MC sự kiện",
    description: "Hội nghị Đối thoại Doanh nghiệp Thương mại điện tử TP. Hồ Chí Minh năm 2022 do Sở Công Thương TP.HCM tổ chức, Thịnh dẫn chương trình.",
    image: "/images/portfolio/su-kien-hoi-nghi-tmdt.jpg",
    images: [
      "/images/portfolio/su-kien-hoi-nghi-tmdt.jpg",
      "/images/portfolio/su-kien-hoi-nghi-tmdt-2.jpg",
      "/images/portfolio/su-kien-hoi-nghi-tmdt-3.jpg",
      "/images/portfolio/su-kien-hoi-nghi-tmdt-4.jpg",
      "/images/portfolio/su-kien-hoi-nghi-tmdt-5.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Lazada Run 2023",
    meta: "MC sự kiện",
    description: "Giải chạy Lazada Run, Thịnh dẫn chương trình và đồng hành cùng các vận động viên trên đường chạy. Kèm hình ảnh Lazada Run Đông Nam Á 2023 tại Singapore.",
    image: "/images/portfolio/su-kien-lazada-run.jpg",
    images: [
      "/images/portfolio/su-kien-lazada-run.jpg",
      "/images/portfolio/su-kien-lazada-run-2.jpg",
      "/images/portfolio/su-kien-lazada-run-3.jpg",
      "/images/portfolio/su-kien-lazada-run-4.jpg",
      "/images/portfolio/su-kien-lazada-run-5.jpg",
      "/images/portfolio/su-kien-lazada-run-6.jpg",
      "/images/portfolio/su-kien-lazada-run-7.jpg",
      "/images/portfolio/su-kien-lazada-run-8.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Miss HUTECH 2021 — Vòng sơ khảo",
    meta: "MC sự kiện",
    description: "Vòng sơ khảo cuộc thi Miss HUTECH 2021, tổ chức tháng 11/2020 tại Trường Đại học Công nghệ TP.HCM (HUTECH).",
    image: "/images/portfolio/su-kien-miss-hutech-2021.jpg",
    images: [
      "/images/portfolio/su-kien-miss-hutech-2021.jpg",
      "/images/portfolio/su-kien-miss-hutech-2021-2.jpg",
      "/images/portfolio/su-kien-miss-hutech-2021-3.jpg",
      "/images/portfolio/su-kien-miss-hutech-2021-4.jpg",
    ],
  },
  {
    category: "su-kien",
    title: "Liveshow Cha và Con",
    meta: "MC sự kiện",
    description: "Liveshow âm nhạc chủ đề \"Cha và Con\".",
    image: "/images/portfolio/su-kien-liveshow-cha-va-con-2.jpg",
    images: [
      "/images/portfolio/su-kien-liveshow-cha-va-con-2.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-4.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-5.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-8.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-3.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-6.jpg",
      "/images/portfolio/su-kien-liveshow-cha-va-con-7.jpg",
    ],
  },
  {
    category: "livestream",
    title: "TMV Ngọc Dung — Birthday Party Live 28 năm",
    meta: "Host Livestream",
    description:
      "Phiên livestream mừng sinh nhật 28 năm của Thẩm mỹ viện Ngọc Dung ngày 8.8, kéo dài từ 10:00 đến 16:00. Thịnh cũng dẫn phiên live 7.7 kéo dài 8 tiếng của thương hiệu.",
    image: "/images/portfolio/livestream-ngoc-dung-28-nam.jpg",
    images: [
      "/images/portfolio/livestream-ngoc-dung-28-nam.jpg",
      "/images/portfolio/livestream-tmv-ngoc-dung-28-nam.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Knorr — Mega Live “Đại tiệc Shopping Giáng sinh”",
    meta: "Host Livestream",
    description:
      "Mega Live cùng nghệ sĩ Trường Giang giới thiệu nước mắm Knorr, deal combo bán hết hàng chỉ sau khoảng 20 phút.",
    image: "/images/portfolio/livestream-knorr.jpg",
    images: [
      "/images/portfolio/livestream-knorr.jpg",
      "/images/portfolio/livestream-knorr-2.jpg",
      "/images/portfolio/livestream-knorr-mega-live-giang-sinh.jpg",
      "/images/portfolio/livestream-knorr-mega-live-giang-sinh-2.jpg",
      "/images/portfolio/livestream-knorr-mega-live-giang-sinh-3.jpg",
      "/images/portfolio/livestream-knorr-mega-live-giang-sinh-4.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Livestream ASUS Singapore",
    description:
      "Phiên livestream giới thiệu sản phẩm ASUS trong chuyến làm việc tại Singapore.",
    meta: "Host Livestream",
    image: "/images/portfolio/livestream-asus-singapore.jpg",
    images: [
      "/images/portfolio/livestream-asus-singapore.jpg",
      "/images/portfolio/livestream-asus-singapore-2.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Livestream Highlands Coffee",
    meta: "Host Livestream",
    description: "Phiên livestream giới thiệu sản phẩm Highlands Coffee.",
    image: "/images/portfolio/livestream-highland-coffee.jpg",
    images: [
      "/images/portfolio/livestream-highland-coffee.jpg",
      "/images/portfolio/livestream-highland-coffee-2.jpg",
      "/images/portfolio/livestream-highland-coffee-3.jpg",
    ],
  },
  {
    category: "dao-tao",
    title: "Giảng viên Giọng nói — Thalic Voice",
    description:
      "Giảng dạy kỹ năng giọng nói và giao tiếp tại Thalic Voice.",
    meta: "Đào tạo giọng nói & giao tiếp",
    image: "/images/portfolio/daotao-giang-vien-thalic.jpg",
    images: [
      "/images/portfolio/daotao-giang-vien-thalic.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-2.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-3.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-4.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-5.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-6.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-7.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-8.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-9.jpg",
      "/images/portfolio/daotao-giang-vien-thalic-10.jpg",
    ],
  },
  {
    category: "dao-tao",
    title: "Coach kỹ năng Livestream thu hút triệu đơn — UEF",
    description:
      "Buổi đào tạo kỹ năng livestream bán hàng dành cho sinh viên Đại học Kinh tế – Tài chính (UEF).",
    meta: "Đào tạo livestream bán hàng",
    image: "/images/portfolio/daotao-coach-livestream-uef.jpg",
    images: [
      "/images/portfolio/daotao-coach-livestream-uef.jpg",
      "/images/portfolio/daotao-coach-livestream-uef-2.jpg",
    ],
  },
  {
    category: "dao-tao",
    title: "Workshop “KOL/KOC & Nghề livestream trong thời đại số” — HCE",
    meta: "Diễn giả",
    description:
      "Workshop dành cho sinh viên Trường Cao đẳng Kinh tế TP.HCM ngày 23/10/2025: biến đam mê livestream thành thu nhập.",
    image: "/images/portfolio/daotao-workshop-hce.jpg",
    images: [
      "/images/portfolio/daotao-workshop-hce.jpg",
      "/images/portfolio/dao-tao-dien-gia-nghe-livestream-hce.jpg",
    ],
  },
  {
    category: "dao-tao",
    title: "Biên tập kịch bản Radio",
    meta: "Trường Đại học, doanh nghiệp, tập đoàn",
    description:
      "Biên tập kịch bản và dẫn dắt các chương trình radio như Tech Story, Karma or Drama (102.7 MHz) cho trường đại học và doanh nghiệp.",
    image: "/images/portfolio/daotao-bien-tap-radio.jpg",
    images: [
      "/images/portfolio/daotao-bien-tap-radio.jpg",
      "/images/portfolio/daotao-bien-tap-radio-3.jpg",
      "/images/portfolio/daotao-bien-tap-radio-4.jpg",
      "/images/portfolio/daotao-bien-tap-radio-5.jpg",
      "/images/portfolio/daotao-bien-tap-radio-2.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Epson Việt Nam — Livestream EcoTank",
    description:
      "Gần 1 năm đồng hành host các phiên livestream của Epson Việt Nam trên Shopee Mall (8.8, 9.9, 10.10, Countdown...) cùng khách mời Happy Hidari, Vân Vân, Châu Bí Ngô, Gà Tổng. Thịnh còn hát và tương tác trực tiếp trên live để giữ chân người xem.",
    meta: "Host Livestream",
    image: "/images/portfolio/livestream-epson-ecotank.jpg",
    images: [
      "/images/portfolio/livestream-epson-ecotank.jpg",
      "/images/portfolio/livestream-epson-ecotank-2.jpg",
      "/images/portfolio/livestream-epson-ecotank-3.jpg",
      "/images/portfolio/livestream-epson-ecotank-4.jpg",
      "/images/portfolio/livestream-epson-ecotank-5.jpg",
      "/images/portfolio/livestream-epson-ecotank-6.jpg",
      "/images/portfolio/livestream-epson-branding-kol.jpg",
      "/images/portfolio/livestream-epson-branding-kol-2.jpg",
      "/images/portfolio/livestream-epson-branding-kol-3.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Lazada Siêu Live Công Nghệ — Misthy x Chika MVK",
    meta: "Host Livestream",
    description: "Siêu live công nghệ trên Lazada, Thịnh dẫn dắt khung giờ 20h – 22h cùng khách mời KOL.",
    image: "/images/portfolio/livestream-lazada-sieu-live-cong-nghe.jpg",
    images: [
      "/images/portfolio/livestream-lazada-sieu-live-cong-nghe.jpg",
      "/images/portfolio/livestream-lazada-sieu-live-cong-nghe-2.jpg",
      "/images/portfolio/livestream-lazada-sieu-live-cong-nghe-3.jpg",
      "/images/portfolio/livestream-lazada-sieu-live-cong-nghe-4.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Siêu Thị Voucher — Gameshow livestream hằng tuần",
    meta: "Host Livestream · Gameshow",
    description:
      "Gameshow livestream “Siêu Thị Voucher” lên sóng hằng tuần tại trường quay dựng như siêu thị. Thịnh cùng đồng host dẫn dắt các phần chơi và giới thiệu sản phẩm đến người xem.",
    image: "/images/portfolio/livestream-sieu-thi-voucher.jpg",
    images: [
      "/images/portfolio/livestream-sieu-thi-voucher.jpg",
      "/images/portfolio/livestream-sieu-thi-voucher-2.jpg",
      "/images/portfolio/livestream-sieu-thi-voucher-3.jpg",
      "/images/portfolio/livestream-sieu-thi-voucher-4.jpg",
    ],
  },
  {
    category: "livestream",
    title: "Talkshow livestream “Đẹp cho đời mình” — Khách mời nghệ sĩ Lộ Lộ",
    meta: "Host Livestream · Talkshow",
    description:
      "Talkshow livestream “Đẹp cho đời mình” với sự góp mặt của khách mời nghệ sĩ Lộ Lộ. Thịnh dẫn dắt chương trình tại trường quay phông xanh, trò chuyện và tương tác trực tiếp cùng khán giả.",
    image: "/images/portfolio/livestream-dep-cho-doi-minh.jpg",
    images: [
      "/images/portfolio/livestream-dep-cho-doi-minh.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-2.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-3.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-4.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-5.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-6.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-7.jpg",
      "/images/portfolio/livestream-dep-cho-doi-minh-8.jpg",
    ],
  },
  // --- Các thẻ livestream dưới đây chỉ hiện trong thư mục Livestream (không đưa lên tab "Tất cả") ---
  {
    category: "livestream",
    title: "Nguyễn Kim x Daikin — Livestream talkshow “Chuyện nhà”",
    meta: "Host Livestream",
    description:
      "Talkshow “Chuyện nhà” phát trực tiếp trên kênh livestream điện máy Nguyễn Kim cùng KOL Châu Muối và khách mời từ Daikin Vietnam: hơn 800K người xem, hơn 1.000 bình luận và hơn 50 phần quà tặng.",
    image: "/images/portfolio/su-kien-talkshow-nguyen-kim.jpg",
    images: [
      "/images/portfolio/su-kien-talkshow-nguyen-kim.jpg",
      "/images/portfolio/su-kien-talkshow-nguyen-kim-2.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-2.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-3.jpg",
      "/images/portfolio/su-kien-daikin-nguyenkim-talkshow-chau-muoi-4.jpg",
    ],
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "Lazada — LazLive 9.9 Siêu Sale Hàng Hiệu",
    meta: "Host Livestream",
    description:
      "Host phiên LazLive trên kênh Laz Official trong chương trình 9.9 Siêu Sale Hàng Hiệu (9–11 tháng 9): giới thiệu các deal bách hóa, sữa, đồ gia dụng và chốt đơn cùng người xem.",
    image: "/images/portfolio/livestream-lazada-9-9.jpg",
    images: [
      "/images/portfolio/livestream-lazada-9-9.jpg",
      "/images/portfolio/livestream-lazada-9-9-4.jpg",
      "/images/portfolio/livestream-lazada-9-9-2.jpg",
      "/images/portfolio/livestream-lazada-9-9-3.jpg",
    ],
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "Lazada — Talent livestream tại trường quay",
    meta: "Host Livestream",
    description:
      "Từng có 2 năm là Talent độc quyền của Lazada, tham gia các chương trình Laz Đẹp, Supershow, Tiệc Livestream 12.12 và nhiều khung giờ livestream bán hàng.",
    image: "/images/portfolio/livestream-lazada-truong-quay.jpg",
    images: [
      "/images/portfolio/livestream-lazada-truong-quay.jpg",
      "/images/portfolio/livestream-lazada-truong-quay-2.jpg",
      "/images/portfolio/livestream-lazada-truong-quay-3.jpg",
    ],
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "ASUS ROG — Livestream laptop gaming",
    meta: "Host Livestream",
    description:
      "Phiên livestream giới thiệu laptop gaming ASUS ROG cùng đồng host ngay tại trường quay, kết hợp trải nghiệm sản phẩm và tương tác với người xem.",
    image: "/images/portfolio/livestream-asus-rog.jpg",
    images: [
      "/images/portfolio/livestream-asus-rog.jpg",
      "/images/portfolio/livestream-asus-rog-2.jpg",
    ],
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "Gờ Café — Siêu deal livestream",
    meta: "Host Livestream",
    description:
      "Phiên livestream TikTok Shop cho thương hiệu cà phê Gờ Café với chủ đề “Siêu deal livestream”: giới thiệu cà phê, phin pha và phụ kiện, tương tác và chốt đơn trực tiếp.",
    image: "/images/portfolio/livestream-go-cafe.jpg",
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "Robot — Giờ vàng săn sale",
    meta: "Host Livestream",
    description:
      "Phiên livestream TikTok Shop của thương hiệu đồ điện tử Robot trong khung “Giờ vàng săn sale”: giới thiệu loa Bluetooth, sạc dự phòng, tai nghe và chốt các deal ưu đãi chớp nhoáng.",
    image: "/images/portfolio/livestream-robot.jpg",
    hideInAll: true,
  },
  {
    category: "livestream",
    title: "IMÈNE Store — Livestream thời trang nam",
    meta: "Host Livestream",
    description:
      "Livestream TikTok Shop cho thương hiệu thời trang nam IMÈNE: lên đồ trực tiếp, tư vấn size theo chiều cao – cân nặng của khách và chốt deal chớp nhoáng ngay trong phiên live.",
    image: "/images/portfolio/livestream-imene.jpg",
    images: [
      "/images/portfolio/livestream-imene.jpg",
      "/images/portfolio/livestream-imene-2.jpg",
    ],
    hideInAll: true,
  },
  // --- Livestream bán hàng: ẩn khỏi "Tất cả", chỉ hiện khi khách mở thư mục Livestream ---
  { category: "livestream", title: "Host Livestream bán hàng — Shopee", meta: "Host Livestream", hideInAll: true },
  { category: "livestream", title: "Host Livestream bán hàng — TikTok Shop", meta: "Host Livestream", hideInAll: true },
  { category: "livestream", title: "Host Livestream bán hàng — Lazada", meta: "Host Livestream", description: "Dẫn dắt các phiên livestream bán hàng trên Lazada, tối ưu tương tác và chốt đơn.", hideInAll: true },
  // --- Voice Talent: ẩn khỏi "Tất cả"; bấm vào thẻ để xem video / nghe file voice (xem kiểu VoiceMedia) ---
  {
    category: "voice-talent",
    title: "Sony Vietnam",
    meta: "Voice Talent",
    logo: "/images/partners/sony.png",
    hideInAll: true,
    media: [
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/1855398595339025/", portrait: true, label: "Khu vực Manifest năm mới" },
      { source: "youtube", kind: "video", id: "PKgqyvGyhe4", label: "INZONE E9 — Tai nghe gaming in-ear" },
      { source: "youtube", kind: "video", id: "-Z58v9fYELI", label: "INZONE H9 II — Tai nghe gaming chống ồn không dây" },
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/3777730002362897/", portrait: true, label: "Manifest với Sony — Đón Tết như ý" },
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/1941325300095868/", portrait: true, label: "Tết chill kiểu nào? Sony chiều như ý" },
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/1085393050295238/", portrait: true, label: "Manifest năm mới — Cầu gì cũng phải “nét”" },
    ],
  },
  {
    category: "voice-talent",
    title: "Zalopay",
    meta: "Voice Talent",
    logo: "/images/partners/zalopay.png",
    hideInAll: true,
    media: [
      { kind: "video", id: "1d3h1sL5poC_899sKd-aaXCO_043lvMrX" },
      { kind: "video", id: "1p0KceFHt_NjE6EodE7TIJ5enwr4JI-sz", portrait: true, label: "TVC bản dọc" },
      { kind: "video", id: "17e3ijm1WACZREv3aTI5YvdNL09SPTmd0", label: "TVC bản ngang" },
      { kind: "video", id: "1dgXh4dl4yZNZ8irkAEq5GAKiDk_RW9Ve", label: "TVC bản mở rộng" },
    ],
  },
  {
    category: "voice-talent",
    title: "We Choice — WeYoung Awards",
    meta: "Voice Talent",
    logo: "/images/partners/wechoice-weyoung.jpg",
    hideInAll: true,
    media: [
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/1379431837019963/" },
    ],
  },
  {
    category: "voice-talent",
    title: "Nutrilite",
    meta: "Voice Talent",
    logo: "/images/partners/nutrilite.png",
    hideInAll: true,
    media: [
      { source: "facebook", kind: "video", id: "https://www.facebook.com/reel/1609689827415294/" },
    ],
  },
  {
    category: "voice-talent",
    title: "Mì Cay Seoul",
    meta: "Voice Talent",
    logo: "/images/partners/mi-cay-seoul.jpg",
    hideInAll: true,
    media: [
      { kind: "video", id: "1WnV4kQm5-C1LSwqGu31Iys6CIpQr5n51", portrait: true },
    ],
  },
  {
    category: "voice-talent",
    title: "Nam A Bank",
    meta: "Voice Talent",
    logo: "/images/partners/nam-a-bank.png",
    hideInAll: true,
    media: [
      { kind: "video", id: "1IYYWvuRVIr6g97Pd1H6o7iexReURWzNv" },
    ],
  },
  {
    category: "voice-talent",
    title: "Reflective Learnings",
    meta: "Voice Talent",
    logo: "/images/partners/reflective-learnings.jpg",
    hideInAll: true,
    media: [
      { kind: "video", id: "1cxOLnMsMFAh3fPXkvoX1V725eUnuCo7D" },
    ],
  },
  {
    category: "voice-talent",
    title: "Droppi",
    meta: "Voice Talent",
    logo: "/images/partners/droppi.jpg",
    hideInAll: true,
    media: [
      { kind: "video", id: "1dZJ7xnwZ4YIPQZgBg1hQq6qwMSvAIkTR" },
    ],
  },
  {
    category: "voice-talent",
    title: "Masan Group",
    meta: "Voice Talent",
    logo: "/images/partners/masan.png",
    hideInAll: true,
    media: [{ source: "file", kind: "audio", id: "/audio/masan-group.mp3" }],
  },
  {
    category: "voice-talent",
    title: "CJ Foods — Ohya!",
    meta: "Voice Talent",
    logo: "/images/partners/cj-foods-ohya.jpg",
    hideInAll: true,
    media: [{ source: "file", kind: "video", id: "/video/cj-foods-ohya.mp4", portrait: true }],
  },
];

export const partners = [
  "Lazada",
  "Shopee",
  "TikTok Shop",
  "Sony Vietnam",
  "Zalopay",
  "Masan Group",
  "Mì Cay Seoul",
  "Nam A Bank",
  "VOV3 - The One Radio",
  "Unilever",
  "Epson",
  "TMV Ngọc Dung",
  "Knorr",
  "Nutrilite",
  "Nguyễn Kim",
  "Daikin",
  "ASUS",
  "Highlands Coffee",
  "WeChoice Awards",
  "HTV",
  "Shinhan",
  "Droppi",
  "Reflective Learnings",
  "CJ Foods",
];

// Khi có logo chính thức: bỏ file vào public/images/partners/ rồi khai báo ở đây,
// ví dụ: "Zalo": "/images/partners/zalo.png". Đối tác chưa có logo sẽ hiện bằng chữ.
export const partnerLogos: Record<string, string> = {
  Lazada: "/images/partners/lazada.png",
  Shopee: "/images/partners/shopee.png",
  "Sony Vietnam": "/images/partners/sony.png",
  Zalopay: "/images/partners/zalopay.png",
  "Masan Group": "/images/partners/masan.png",
  "Nam A Bank": "/images/partners/nam-a-bank.png",
  "Mì Cay Seoul": "/images/partners/mi-cay-seoul.jpg",
  "WeChoice Awards": "/images/partners/wechoice-weyoung.jpg",
  Droppi: "/images/partners/droppi.jpg",
  "Reflective Learnings": "/images/partners/reflective-learnings.jpg",
  Nutrilite: "/images/partners/nutrilite.png",
  Unilever: "/images/partners/unilever.png",
  Epson: "/images/partners/epson.png",
  Daikin: "/images/partners/daikin.png",
  ASUS: "/images/partners/asus.png",
  Knorr: "/images/partners/knorr.png",
  Shinhan: "/images/partners/shinhan.png",
  HTV: "/images/partners/htv.png",
  "Nguyễn Kim": "/images/partners/nguyen-kim.png",
  "Highlands Coffee": "/images/partners/highlands-coffee.png",
};

export const navLinks = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#linh-vuc", label: "Lĩnh vực" },
  { href: "#du-an", label: "Dự án" },
  { href: "#showreel", label: "Showreel" },
  { href: "#danh-gia", label: "Đánh giá" },
  { href: "#doi-tac", label: "Đối tác" },
  { href: "#thu-vien", label: "Thư viện" },
  { href: "#lien-he", label: "Liên hệ" },
];

export type ShowreelItem = {
  title: string;
  /** Google Drive file ID, chia sẻ "Bất kỳ ai có đường liên kết". */
  driveId: string;
  /** Video đại diện, hiển thị thành ô lớn đầu tiên. */
  featured?: boolean;
};

export const showreel: ShowreelItem[] = [
  {
    title: "MC hoạt náo sự kiện",
    driveId: "1zJOZD5dMphWg57uOXRz90zbymTDBl6WC",
    featured: true,
  },
  { title: "MC cho Sở Công Thương TP.HCM", driveId: "1g4fRUgk6BxOYdHOKtwVMXGnD30qmzHq-" },
  { title: "Ngày hội Việt – Hàn, ĐSQ Hàn Quốc", driveId: "1oAXs_zhhuQSCo-AL0KjgPQHcaEgvlbCZ" },
  { title: "Hội thảo Đại sứ quán Hàn", driveId: "1HD_kzceYm4KK7VjodLCfg2f7lvbILEBK" },
  { title: "Dẫn dắt vở kịch", driveId: "11qMYR_3cfXrUT5lUiGP_04X8ZbePgNlc" },
  { title: "Khai trương", driveId: "19Ii5QB9teerOnBs1KRrSlXjDJztorYgI" },
  { title: "Talkshow cùng KOL", driveId: "15TiHdeiB8wSg-V_e-3zplaYtl49WE_gy" },
  { title: "KOL Châu Muối", driveId: "1ZcWV02YEurAQKh4n0ZQwzeRHsWFUgUiu" },
  { title: "Livestream Soundcore by Anker", driveId: "1hLSsP54GM0C0WkRs2dc8brVu9xbkpDnG" },
  { title: "Gala Âm nhạc", driveId: "1kABE5CYuGgLA62JXnd5g5sNXXtwCFH4T" },
  { title: "Gala NTTU", driveId: "1dCkZL2Bk3i8ckSCLZFrIsdyvH4fsl4-Z" },
  { title: "Giao lưu nghệ sĩ", driveId: "12g0uIuRlMwH5kytsDlw0K2Dn7YP64ttC" },
  { title: "Crackon", driveId: "11yXAiAPA4l2H2J5FoWYX-4vbSfPIlfd-" },
];
