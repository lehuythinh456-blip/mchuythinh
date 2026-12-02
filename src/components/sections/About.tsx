import Image from "next/image";
import { Award } from "lucide-react";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import { achievements, bio } from "@/lib/data";

type StagePhotoData = {
  src: string;
  alt: string;
  /** Vị trí cắt ảnh (object-position) khi ảnh không cùng tỉ lệ khung, ví dụ ảnh dọc */
  pos?: string;
};

// Ảnh sân khấu lớn NTTU và các chương trình hoạt náo, xen kẽ nhau, trượt từ trái sang phải
const stagePhotos: StagePhotoData[] = [
  { src: "/images/portfolio/su-kien-nttu-bung-no-01.jpg", alt: "MC Huy Thịnh trên sân khấu Gala Chào Đón Tân Sinh Viên NTTU với dàn đèn và màn hình LED khổng lồ" },
  { src: "/images/portfolio/su-kien-khai-giang-nttu-2.jpg", alt: "MC Huy Thịnh trên sân khấu Khai giảng Đại học Nguyễn Tất Thành" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-02.jpg", alt: "MC Huy Thịnh trên sân khấu NTTU giữa mưa giấy kim tuyến và hàng nghìn khán giả" },
  { src: "/images/portfolio/su-kien-cali-club.jpg", alt: "MC Huy Thịnh hoạt náo cùng các bạn nhỏ tại sự kiện Cali Club" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-03.jpg", alt: "Sân khấu NTTU bùng nổ với chùm đèn tím trong nhà thi đấu hàng nghìn chỗ" },
  { src: "/images/portfolio/su-kien-nttu-gala-4.jpg", alt: "MC Huy Thịnh dẫn Gala Chào Đón Tân Sinh Viên NTTU" },
  { src: "/images/portfolio/su-kien-fan-screening-huy-ka.jpg", alt: "MC Huy Thịnh giao lưu và hoạt náo cùng khán giả tại buổi chiếu phim" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-06.jpg", alt: "MC Huy Thịnh cùng ekip chụp ảnh với hàng nghìn sinh viên sau Gala NTTU" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-04.jpg", alt: "Toàn cảnh nhà thi đấu NTTU rực sáng đèn sân khấu trong đêm gala" },
  { src: "/images/portfolio/su-kien-nttu-gala-8.jpg", alt: "MC Huy Thịnh hoạt náo cùng hàng nghìn sinh viên tại Gala NTTU" },
  { src: "/images/portfolio/su-kien-cali-club-4.jpg", alt: "MC Huy Thịnh trò chuyện, hoạt náo cùng khán giả nhí" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-07.jpg", alt: "MC Huy Thịnh cùng khách mời trên sân khấu ngoài trời NTTU trước hàng nghìn sinh viên" },
  { src: "/images/portfolio/su-kien-nttu-gala-2.jpg", alt: "MC Huy Thịnh cùng MC đồng dẫn trên sân khấu Gala NTTU" },
  { src: "/images/portfolio/su-kien-lazada-run.jpg", alt: "MC Huy Thịnh hoạt náo tại giải chạy Lazada Run" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-09.jpg", pos: "50% 38%", alt: "MC Huy Thịnh dẫn chương trình chào mừng năm học mới 2025-2026 trong khói và ánh đèn xanh" },
  { src: "/images/portfolio/su-kien-nttu-gala-9.jpg", alt: "MC Huy Thịnh dẫn trước hàng nghìn khán giả Gala NTTU" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-08.jpg", alt: "Biển ánh đèn điện thoại của hàng nghìn sinh viên trong đêm nhạc NTTU" },
  { src: "/images/portfolio/su-kien-nttu-bung-no-05.jpg", alt: "MC Huy Thịnh dẫn Gala Chào Đón Tân Sinh Viên trước màn hình LED rực cam" },
  { src: "/images/portfolio/su-kien-khai-giang-nttu-4.jpg", alt: "Ekip MC Khai giảng Đại học Nguyễn Tất Thành trên sân khấu" },
];

function StagePhoto({ photo, hidden }: { photo: StagePhotoData; hidden?: boolean }) {
  return (
    <div className="about-item" aria-hidden={hidden || undefined}>
      <Image
        src={photo.src}
        alt={hidden ? "" : photo.alt}
        fill
        sizes="16rem"
        className="object-cover"
        style={photo.pos ? { objectPosition: photo.pos } : undefined}
        loading="lazy"
      />
    </div>
  );
}

export default function About() {
  return (
    <section id="gioi-thieu" className="py-20 sm:py-28">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <div className="about-media flex w-full min-w-0 max-w-md flex-col gap-4 justify-self-center lg:max-w-none lg:justify-self-start">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-border">
            <Image
              src="/images/portrait/about.jpg"
              alt="Chân dung Huy Thịnh"
              fill
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 60vw, 90vw"
              className="object-cover"
            />
          </div>

          <div
            className="about-strip"
            role="group"
            aria-label="Hình ảnh trên sân khấu NTTU và các chương trình hoạt náo"
            style={{ ["--dur" as string]: `${stagePhotos.length * 5}s` }}
          >
            <div className="about-track">
              {stagePhotos.map((photo) => (
                <StagePhoto key={`a-${photo.src}`} photo={photo} />
              ))}
              {stagePhotos.map((photo) => (
                <StagePhoto key={`b-${photo.src}`} photo={photo} hidden />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow="Giới thiệu" title={bio.heading} />

          <div className="flex flex-col gap-5">
            {bio.paragraphs.map((p) => (
              <p key={p} className="text-foreground-soft leading-relaxed text-pretty">
                {p}
              </p>
            ))}
          </div>

          <div className="hairline" />

          <div className="grid gap-5 sm:grid-cols-2">
            {achievements.map((item) => (
              <div key={item.title} className="flex gap-3 rounded-2xl bg-card border border-border p-5">
                <Award className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground leading-snug">
                    {item.title}
                  </span>
                  <span className="text-sm text-foreground-soft leading-snug">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
