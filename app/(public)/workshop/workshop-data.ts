export interface WorkshopSession {
  dayLabel: string;
  date: string;
  time: string;
}

export interface WorkshopItem {
  id: string;
  emoji: string;
  title: string;
  sessions: WorkshopSession[];
  description: string;
  outcome: string;
  badgeColor: string;
}

export interface ScheduleColumn {
  label: string;
  items: {
    highlight?: string;
    text: string;
  }[];
}

export const WORKSHOP_CONFIG = {
  pageTitle: "Workshop Noel – Những Sắc Màu Giáng Sinh Tại Vẽ Zì Đó",
  pageDescription:
    "Hai hoạt động sáng tạo đậm không khí Giáng sinh tháng 12/2026 cho bé 5–15 tuổi tại Vẽ Zì Đó: Cây Thông Noel Kẽm Nhung & Ngôi Nhà Mùa Đông.",
  badgeTop: "THÁNG 12/2026 • DÀNH CHO BÉ 5–15 TUỔI",
  heroHeadingTop: "WORKSHOP NOEL",
  heroHeadingMain: "NHỮNG SẮC MÀU GIÁNG SINH TẠI VẼ ZÌ ĐÓ",
  intro:
    "Workshop mà các bạn nhỏ mong chờ đây rồi! Tháng 12 này, Vẽ Zì Đó mang đến hai hoạt động sáng tạo đậm không khí Giáng sinh, để các họa sĩ nhí thỏa sức khám phá và tự tay làm nên những thành phẩm xinh xắn của riêng mình.",
  workshops: [
    {
      id: "cay-thong-noel",
      emoji: "🎄",
      title: "WORKSHOP 1: CÂY THÔNG NOEL KẼM NHUNG",
      sessions: [
        { dayLabel: "Thứ Bảy", date: "19/12/2026", time: "9:00 – 11:00" },
        { dayLabel: "Chủ Nhật", date: "20/12/2026", time: "15:00 – 17:00" },
      ],
      description:
        "Các bạn nhỏ sẽ được làm quen với chất liệu kẽm nhung, tự tay tạo hình từng tầng lá và trang trí cây thông bằng những phụ kiện Noel nhỏ xinh.",
      outcome:
        "Một cây thông Noel handmade đáng yêu để trang trí góc học tập hoặc dành tặng người thân.",
      badgeColor: "bg-[#ffd275]",
    },
    {
      id: "ngoi-nha-mua-dong",
      emoji: "🏠",
      title: "WORKSHOP 2: NGÔI NHÀ MÙA ĐÔNG",
      sessions: [
        { dayLabel: "Chủ Nhật", date: "27/12/2026", time: "15:00 – 17:00" },
      ],
      description:
        "Các con sẽ tự tay vẽ nên một ngôi nhà giữa khung cảnh mùa đông, kết hợp thêm các chi tiết DIY để bức tranh trở nên sinh động và có chiều sâu hơn.",
      outcome:
        "Một bức tranh mùa đông kết hợp DIY mang dấu ấn sáng tạo riêng của mỗi bạn nhỏ.",
      badgeColor: "bg-[#bae1ff]",
    },
  ] satisfies WorkshopItem[],
  scheduleColumns: [
    {
      label: "NGÀY TỔ CHỨC",
      items: [
        { highlight: "WS 1:", text: "T7 19/12 & CN 20/12/2026" },
        { highlight: "WS 2:", text: "CN 27/12/2026" },
      ],
    },
    {
      label: "THỜI GIAN",
      items: [
        { highlight: "19/12:", text: "09:00 – 11:00" },
        { highlight: "20/12 & 27/12:", text: "15:00 – 17:00" },
      ],
    },
    {
      label: "ĐỊA ĐIỂM",
      items: [
        { text: "108C Vương Thừa Vũ," },
        { text: "Khương Đình, Hà Nội" },
      ],
    },
  ] satisfies ScheduleColumn[],
  registrationInfo: {
    heading: "THÔNG TIN ĐĂNG KÝ",
    details: [
      { icon: "📍", label: "Địa điểm", value: "108C Vương Thừa Vũ, Khương Đình, Hà Nội" },
      { icon: "👧", label: "Độ tuổi", value: "5–15 tuổi" },
      { icon: "🎨", label: "Hình thức", value: "Học trực tiếp (Offline)" },
    ],
    limitedNote:
      "Số lượng chỗ của mỗi workshop có giới hạn để đảm bảo mỗi bạn nhỏ đều được giáo viên hướng dẫn và hỗ trợ trong suốt buổi học.",
  },
  enrollmentPromo: {
    intro:
      "Đồng thời, Vẽ Zì Đó vẫn đang tuyển sinh các lớp học vẽ dành cho bé từ 5–15 tuổi với lộ trình học bài bản, phù hợp theo từng độ tuổi và khả năng của mỗi bạn nhỏ.",
    offerTitle: "ƯU ĐÃI ĐẶC BIỆT",
    offers: [
      "Miễn phí hoàn toàn buổi học trải nghiệm đầu tiên.",
      "Nhận ngay gói quà tặng ưu đãi học phí dành cho học viên mới đăng ký.",
    ],
  },
  contact: {
    hotlineDisplay: "0348 823 095",
    hotlineHref: "tel:0348823095",
    fanpageLabel: "Inbox fanpage Vẽ Zì Đó",
    fanpageUrl: "https://www.facebook.com/vezido",
    enrollUrl: "/enroll",
    enrollNote: "Inbox fanpage để đăng ký workshop hoặc được tư vấn lớp học phù hợp cho bé nhé!",
  },
};
