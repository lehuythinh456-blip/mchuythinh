import { Quote } from "lucide-react";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="danh-gia" className="py-20 sm:py-28 bg-background-alt">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Đánh giá"
          title="Khách hàng & đối tác nói gì"
          description="Nhận xét thực tế từ những thương hiệu, đơn vị tổ chức đã đồng hành."
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className={`flex flex-col gap-4 rounded-2xl border p-6 ${
                item.placeholder
                  ? "border-dashed border-border/70 bg-transparent"
                  : "border-border bg-card"
              }`}
            >
              <Quote
                className={`size-6 ${item.placeholder ? "text-foreground-soft/30" : "text-accent"}`}
                aria-hidden="true"
              />
              <p
                className={`text-sm leading-relaxed ${
                  item.placeholder ? "italic text-foreground-soft/60" : "text-foreground-soft"
                }`}
              >
                {item.quote}
              </p>
              <div className="mt-auto flex flex-col gap-0.5">
                <span className={`text-sm font-semibold ${item.placeholder ? "text-foreground-soft/50" : "text-foreground"}`}>
                  {item.name}
                </span>
                {item.role ? <span className="text-xs text-foreground-soft">{item.role}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
