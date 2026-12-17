import { routes } from "@/lib/nav";

export const ngoLines = [
  "nhiều người nghĩ,",
  "sống giữa núi rừng Măng Đen đã là tự do bất tận.",
  "nhưng thật ra, có lúc lòng cũng chật.",
  "vì muốn được ở trong đời sống nhiều hơn.",
  "nên khi đặt bút viết ra hai chữ tuần-du,",
  "chúng tôi chỉ mong tạo ra",
  "một chuyến đi thật dịu dàng",
  "để thấy mình",
  "giữa những nhịp điệu biến hoá",
  "của đời sống.",
];

export const scheduleRows = [
  { time: "05:00 – 06:30", activity: "thời gian rỗng rang của bản thân · thiền, đi bộ, uống trà, tĩnh lặng" },
  { time: "06:30 – 07:30", activity: "ăn sáng" },
  { time: "07:30 – 17:00", activity: "ghé thăm các địa điểm văn hoá, kể chuyện & vòng-trà-tâm", highlight: true },
  { time: "11:00 – 14:00", activity: "ăn trưa & nghỉ trưa" },
  { time: "17:00 – 19:00", activity: "ăn tối & về nơi nghỉ" },
  { time: "19:00", activity: "thời gian tự do · nghỉ ngơi, tự khám phá" },
];

export const kyList = [
  { num: "00", title: "cánh cửa mở hé", places: "Hội An", status: "đã đi qua", statusColor: "var(--color-stone)" },
  { num: "01", title: "bến chờ, bến đợi", places: "Hà Nội · Bắc Ninh · Phú Thọ · Ninh Bình", status: "đã đi qua", statusColor: "var(--color-stone)" },
  { num: "02", title: "qua miền tư lự", places: "Huế", status: "đã đi qua", statusColor: "var(--color-stone)" },
  { num: "03", title: "một nẻo Trúc Lâm", places: "Quảng Ninh · Bắc Giang · Hải Dương · Hưng Yên  ·  Bắc Ninh", status: "đã đi qua", statusColor: "var(--color-stone)" },
  { num: "04", title: "a pause in Saigon", places: "Sài Gòn", status: "đã đi qua", statusColor: "var(--color-stone)" },
  { num: "05", title: "chuông vọng đôi bờ", places: "Hà Nội · Ninh Bình · Thái Bình · Hải Phòng · Quảng Ninh · Hải Dương · Bắc Ninh", status: "HẾT CHỖ", statusColor: "var(--color-cham-dem)" },
  { num: "06", title: "điệu hoà phù sa", places: "An Giang", status: "ĐANG CẬP NHẬT", statusColor: "var(--color-stone)" },
];

export const testimonials = [
  { text: "các anh đã làm rất tốt, đây là chuyến tuần-du đầu tiên đôi lúc sẽ không diễn ra như dự định. nhưng đã giúp cho mọi người có một trải nghiệm không bao giờ quên. lần đầu đã tốt như vậy em tin lần sau các anh sẽ còn làm tốt hơn nữa. cảm ơn a Tâm luôn năng nổ khích lệ mọi người đưa ra những lời khuyên sâu sắc, cảm ơn a Vũ luôn từ tốn quan sát mọi người, làm bánh cho cả chuyến đi, tạo nên những buổi thiền trà để có thể gắn kết mọi người, cảm ơn thầy Thuận đã giúp mọi người thực hành thiền, là đại diện phát ngôn, là người góp phần rất lớn cho chuyến đi miền Bắc lần này.", attribution: "NGƯỜI THAM GIA · KỲ 01" },
  { text: "sau chuyến đi này, đầu tiên là em dần dần cảm nhận được mình là ai và mình cần phải làm gì trong cuộc đời này. điều thứ hai là khá bất ngờ và mới mẻ với em khi được nghe anh phân tích về vận mệnh của nước ta trong dòng chảy thời đại. được khám phá sâu hơn về bản thân mình và khám phá những điều mới mẻ rộng lớn về quê hương mình chính là ấn tượng sâu sắc nhất của em ạ.", attribution: "NGƯỜI THAM GIA · KỲ 01" },
  { text: "mỗi điểm đến đều có ấn tượng riêng sâu sắc. nhất là vùng đất Phú Thọ, cảm nhận rõ dòng chảy của cội nguồn tổ tiên, tuy leo lên có lúc mệt nhưng mọi sự mệt đều được tan biến khi đứng ở nơi chứa đựng chiều sâu lịch sử, không chỉ đẹp mà còn thiêng liêng.", attribution: "NGƯỜI THAM GIA · KỲ 01" },
];

export const tuanDuSubnav = [
  { label: "tuần-du", href: routes.tuanDu },
  { label: "chuỗi tuần-du", href: routes.chuoiTuanDu },
  { label: "tuần-du ký", href: routes.tuanDuBlog },
];
