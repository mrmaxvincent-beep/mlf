import type { DayPhoto } from "@/components/DayPhotos";

/** tuần-du 06 · điệu hoà phù sa. Nội dung gốc từ bản nháp tuan-du-06.html. */

export const hero = {
  number: "tuần-du 06",
  title: "điệu hoà phù sa",
  tagline: "theo con nước, chạm chuyện ngàn xưa.",
  meta: ["An Giang · Thất Sơn", "4 ngày 3 đêm", "tháng 7", "giới hạn 15 người"],
};

export const loiNgo = {
  lead: "Tháng 7, miền Tây vào mùa mưa. Ở đầu nguồn sông Hậu, con nước đầu mùa đang lặng lẽ lên, mang theo màu nâu đỏ của phù sa từ xa thật xa đổ về.",
  paras: [
    "Mình hay nghĩ phù sa giống con người lắm. Nó đi qua bao nhiêu vùng đất, nhặt nhạnh đủ thứ dọc đường, rồi tới một lúc dòng nước chậm lại, nó lắng xuống, thành một bãi bồi, một cánh đồng cho người ta gieo hạt.",
    "Mình cũng được bồi đắp như thế, từ gia đình, từ quê nhà, từ những người đã đi ngang qua đời mình.",
    "Bốn ngày ở An Giang là bốn ngày lần theo dòng chảy ấy. Và mỗi ngày, khi chiều xuống, cả nhà lại ngồi quanh một ấm trà.",
  ],
  course: ["sông", "đồng bằng", "rừng ngập nước", "núi"],
};

export type Day = {
  n: string;
  title: string;
  sub: string;
  route: string;
  p: string;
  schedule: [string, string][];
  /** ảnh nơi chốn của ngày, để trống thì không hiện */
  photos: DayPhoto[];
  tea: { where: string; q: string };
};

export const days: Day[] = [
  {
    n: "ngày 01",
    title: "theo dòng",
    sub: "chạm vào mạch sống",
    route: "TP.HCM · Long Xuyên · cù lao Ông Hổ",
    p: "Rời Sài Gòn khi trời còn tối. Tới Long Xuyên, mình qua sông sang cù lao Ông Hổ, quê hương của Chủ tịch Tôn Đức Thắng, nơi người ta đã sống cùng sông Hậu bao đời, nhà quay mặt ra sông, vườn cây chờ phù sa mỗi mùa nước về. Chiều đạp xe chầm chậm qua đường làng, ngắm hơn 100 ngôi nhà trăm tuổi còn giữ nguyên nếp xưa, ngồi với một gia đình trên cù lao, nghe họ kể sông lên sông xuống ra sao.",
    schedule: [
      ["03:45", "thức dậy"],
      ["04:30", "khởi hành từ TP.HCM, ăn sáng dọc đường"],
      ["09:30", "tới Long Xuyên, cà phê bên sông Hậu"],
      ["11:30", "cơm trưa chay, nhận phòng trên cù lao, nghỉ trưa"],
      ["15:00", "đạp xe đường làng, ghé khu lưu niệm Chủ tịch Tôn Đức Thắng"],
      ["16:30", "ngồi với một gia đình trên cù lao"],
      ["18:00", "cơm tối"],
      ["19:30", "vòng-trà · hiên nhà nhìn ra sông Hậu"],
      ["22:00", "ngủ"],
    ],
    photos: [
      { src: "/assets/cu-lao-ong-ho1.webp", alt: "khu lưu niệm Chủ tịch Tôn Đức Thắng giữa rừng cây trên cù lao Ông Hổ nhìn từ trên cao", caption: "khu lưu niệm Chủ tịch Tôn Đức Thắng, cù lao Ông Hổ" },
      { src: "/assets/cu-lao-ong-ho2.webp", alt: "ngôi nhà cổ mái ngói bên luống hoa mua trên cù lao Ông Hổ", caption: "nhà cổ trăm tuổi, cù lao Ông Hổ" },
      { src: "/assets/lamnhangculaoongho.webp", alt: "người thợ làm nhang phơi những thanh nhang vàng đỏ giữa vườn chuối", caption: "làm nhang ở cù lao Ông Hổ", focus: "60% 50%" },
    ],
    tea: { where: "19:30 · hiên nhà nhìn ra sông Hậu", q: "Dòng chảy nào đã đưa mình đến hôm nay?" },
  },
  {
    n: "ngày 02",
    title: "bồi đắp",
    sub: "đi qua những miền văn hoá",
    route: "chợ nổi Long Xuyên · Châu Giang · núi Sam",
    p: "Trời chưa sáng đã xuống thuyền ra chợ nổi, ăn sáng giữa tiếng máy ghe và tiếng gọi nhau í ới. Rồi mình sang làng Chăm Châu Giang, ngồi bên khung dệt của các cô, các mẹ. Đầu giờ chiều là buổi cảm tâm “chảy” ở Victoria Núi Sam Lodge, để những gì đã nhận từ sáng chảy qua mình. Rồi dưới chân núi Sam là chùa Tây An, lăng Thoại Ngọc Hầu, miếu Bà Chúa Xứ, ba nếp tin cách nhau vài bước chân mà vẫn ở yên bên nhau.",
    schedule: [
      ["04:15", "thức dậy"],
      ["05:00", "thuyền ra chợ nổi Long Xuyên, ăn sáng trên sông"],
      ["07:30", "thu xếp hành lý, đi Châu Đốc"],
      ["09:30", "qua phà sang làng Chăm Châu Giang, khung dệt Châu Phong, thánh đường Mubarak"],
      ["12:00", "cơm trưa, nhận phòng Victoria Núi Sam Lodge, nghỉ trưa"],
      ["14:30", "buổi cảm tâm “chảy” (90 phút) · mình đang mang theo những gì mà chưa từng đặt xuống"],
      ["16:15", "chùa Tây An, lăng Thoại Ngọc Hầu, miếu Bà Chúa Xứ (ba nơi nằm sát nhau dưới chân núi)"],
      ["17:45", "ngắm chiều buông từ lưng chừng núi"],
      ["18:30", "cơm tối"],
      ["19:30", "vòng-trà · hiên Núi Sam Lodge"],
      ["22:00", "ngủ"],
    ],
    photos: [
      { src: "/assets/chonoi1.webp", alt: "hai chiếc ghe chở đầy dừa trên sông nhìn từ trên cao", caption: "ghe dừa ở chợ nổi", focus: "50% 50%" },
      { src: "/assets/chonoi2.webp", alt: "người phụ nữ chèo xuồng bán nước giữa chợ nổi lúc sớm", caption: "chèo xuồng giữa chợ nổi", focus: "40% 50%" },
      { src: "/assets/chonoi3.webp", alt: "hai cô bán hàng cười trên ghe dừa, ly cà phê đá bên cạnh", caption: "cà phê trên ghe", focus: "50% 40%" },
      { src: "/assets/chonoilongxuyen.webp", alt: "chợ nổi Long Xuyên lúc bình minh", caption: "chợ nổi Long Xuyên" },
      { src: "/assets/langdetchauphong.webp", alt: "hai cô gái Chăm bên khung dệt Châu Phong", caption: "làng dệt Châu Phong" },
    ],
    tea: { where: "19:30 · hiên Núi Sam Lodge", q: "Mình đang tiếp nối điều gì?" },
  },
  {
    n: "ngày 03",
    title: "lắng đọng",
    sub: "giữa rừng xanh, nghe tiếng thời gian",
    route: "Trà Sư · Văn Giáo · núi Cấm",
    p: "Sáng sớm, xuồng ba lá đưa mình vào rừng tràm, nhịp chèo chậm tới mức nghe rõ tiếng chim gọi bầy. Rồi về Văn Giáo xem người Khmer dệt vải, ghé bếp đường thốt nốt thơm khét, trước khi lên núi Cấm, nơi mây hay sà xuống sân chùa vào mùa mưa. Chiều trên núi có buổi cảm tâm “lắng”, ngồi vòng tròn cho cái đục tự trong lại.",
    schedule: [
      ["05:00", "thức dậy"],
      ["05:45", "trả phòng, đi rừng tràm Trà Sư"],
      ["06:30", "xuồng vào rừng, ngồi yên giữa rừng ba mươi phút"],
      ["08:30", "ăn sáng"],
      ["09:30", "làng dệt thổ cẩm Văn Giáo"],
      ["11:00", "bếp đường thốt nốt, cơm trưa chay"],
      ["13:30", "lên núi Cấm, nhận phòng, nghỉ trưa"],
      ["15:00", "buổi cảm tâm “lắng” (90 phút) · nước đục không cần khuấy, chỉ cần thời gian"],
      ["16:45", "chùa Vạn Linh, chùa Phật Lớn, nhìn đồng bằng từ trên cao"],
      ["18:30", "cơm tối"],
      ["19:30", "vòng-trà · nơi nghỉ trên núi Cấm, rồi thiền hành, viết vài dòng, ngồi dưới trời đêm"],
      ["21:30", "ngủ"],
    ],
    photos: [
      { src: "/assets/tramtrasu2.webp", alt: "rừng tràm Trà Sư nhìn từ trên cao, những chiếc xuồng nối đuôi nhau", caption: "rừng tràm Trà Sư nhìn từ trên cao" },
      { src: "/assets/tramtrasu3.webp", alt: "người đội nón lá ngồi đầu xuồng giữa thảm bèo xanh", caption: "giữa thảm bèo Trà Sư" },
      { src: "/assets/tramtrasu.webp", alt: "xuồng ba lá len giữa rừng tràm Trà Sư phủ bèo xanh", caption: "rừng tràm Trà Sư · ảnh jethuynh" },
      { src: "/assets/thocamvangiao.webp", alt: "cô gái dệt thổ cẩm trên khung cửi, sợi chỉ cam căng dài", caption: "dệt thổ cẩm Văn Giáo", focus: "50% 38%" },
      { src: "/assets/chuavanlinh.webp", alt: "chùa Vạn Linh và hồ trên núi Cấm nhìn từ trên cao", caption: "chùa Vạn Linh, núi Cấm" },
    ],
    tea: { where: "18:00 · nơi nghỉ trên núi Cấm, rồi thiền hành, viết vài dòng, ngồi dưới trời đêm", q: "Có những điều chỉ khi đủ lặng, mình mới nhìn thấy." },
  },
  {
    n: "ngày 04",
    title: "hoà điệu",
    sub: "trở về giữa đất trời bao la",
    route: "chùa Soài So · Tà Pạ · Óc Eo – Ba Thê · TP.HCM",
    p: "Rời núi khi trời còn mờ, ghé chùa Soài So rồi lên Tà Pạ, đi giữa chùa, hồ và những hàng thốt nốt. Rồi về Óc Eo – Ba Thê, xem những mảnh gốm, những pho tượng đã ngủ dưới đất hơn nghìn năm, nơi phù sa đã phủ kín một đô thị cổ. Vòng-trà cuối cùng diễn ra ngay ở đó, trước khi cả nhà lên xe về.",
    schedule: [
      ["05:30", "rời nơi lưu trú"],
      ["06:00–06:45", "ghé chùa Soài So"],
      ["07:00–08:00", "Tà Pạ: chùa Tà Pạ, hồ Tà Pạ"],
      ["08:00–09:00", "ăn sáng, cà phê"],
      ["09:00–10:30", "di chuyển đến Óc Eo – Ba Thê"],
      ["10:30–12:00", "nhà trưng bày Óc Eo, tìm hiểu di chỉ khảo cổ"],
      ["12:00–13:00", "ăn trưa"],
      ["13:00", "khởi hành về TP.HCM"],
    ],
    photos: [
      { src: "/assets/congtroitriton.webp", alt: "cổng chùa Khmer ba tháp, xe máy chạy qua giữa đồng", caption: "cổng trời Tri Tôn", focus: "50% 62%" },
      { src: "/assets/chuasoaiso.webp", alt: "chùa Soài So lên đèn lúc hoàng hôn, ruộng nước phản chiếu trời đỏ", caption: "chùa Soài So", focus: "50% 60%" },
      { src: "/assets/tapa.webp", alt: "thung lũng Tà Pạ lúc nắng sớm, con đường uốn giữa ruộng dưới chân núi", caption: "thung lũng Tà Pạ" },
      { src: "/assets/chuatapa.webp", alt: "chùa Khmer vàng trên đồi dưới chân núi Tà Pạ", caption: "chùa Tà Pạ" },
      { src: "/assets/hotapa.webp", alt: "hồ Tà Pạ xanh ngọc giữa những vách đá và núi", caption: "hồ Tà Pạ" },
      { src: "/assets/thotnot.webp", alt: "đồng thốt nốt và ruộng lúa chiều nắng dưới chân núi", caption: "đồng thốt nốt · ảnh Việt Anh" },
      { src: "/assets/nuibathe.webp", alt: "núi Ba Thê nhô lên giữa cánh đồng lúa xanh", caption: "núi Ba Thê, Óc Eo" },
    ],
    tea: { where: "10:45 · sườn núi Ba Thê, nhìn xuống cánh đồng Óc Eo", q: "Sau những dòng chảy đã đi qua, điều gì sẽ còn lắng lại trong mình?" },
  },
];

export const stayIntro = "Đêm đầu ngủ bên sông, đêm thứ hai lưng chừng núi Sam, đêm cuối trên núi Cấm giữa mây Thất Sơn. Mỗi đêm cao thêm một chút, xa sông thêm một chút.";

export const stays: { n: string; name: string; where: string; photo?: DayPhoto }[] = [
  { n: "đêm 1", name: "cù lao Ông Hổ", where: "Long Xuyên, giữa sông Hậu" },
  { n: "đêm 2", name: "Victoria Núi Sam Lodge", where: "Châu Đốc, lưng chừng núi Sam", photo: { src: "/assets/victoria-nui-sam-lodge-3.webp", alt: "mái ngói và sân thượng Victoria Núi Sam Lodge nhìn ra đồng lúa" } },
  { n: "đêm 3", name: "trên núi Cấm", where: "Tri Tôn, Thất Sơn" },
];

export const forWhom = [
  "Cho người muốn đi chậm một chuyến, không cần biết gì về miền Tây, cũng không cần mang theo câu trả lời nào. Ở mộc, mình ở yên trong một nơi quen để lắng xuống. Còn tuần-du thì ngược lại, mình đi qua những miền đất lạ, để cái mới đánh thức sự có-mặt trong mình, rồi mỗi chiều ngồi lại cho những gì đã thấy được lắng thật lắng.",
  "Cả chuyến ăn chay, đi nhóm nhỏ giới hạn 15 người, có một xe riêng cùng đi từ Sài Gòn và đưa về tận nơi.",
];

export const faqs = [
  { q: "Chuyến đi có bao nhiêu người?", a: "Tối đa 15 người, đi chung một xe riêng suốt hành trình." },
  { q: "Tôi không biết gì về miền Tây, cũng không theo tôn giáo nào, có đi được không?", a: "Được. Chuyến đi không đòi bạn phải có kiến thức gì về miền Tây, cũng không cần mang theo câu trả lời nào. Khi ghé làng Chăm, chùa Khmer hay các nơi thờ tự, bạn chỉ cần giữ ý, nói khẽ và đi cùng đoàn." },
  { q: "Cần mang theo gì?", a: "Áo mưa mỏng, dép đi được đường ướt, một chiếc áo khoác nhẹ cho đêm trên núi Cấm, và đồ kín đáo khi ghé làng Chăm, chùa Khmer." },
  { q: "Thời gian và chi phí", a: "Hành trình diễn ra vào tháng 7. Ngày khởi hành cụ thể và chi phí sẽ được cập nhật sớm trên trang này." },
  { q: "Đi và về thế nào?", a: "Cả đoàn khởi hành từ TP.HCM lúc 4:30 sáng ngày đầu và về lại TP.HCM vào tối ngày thứ tư, khoảng 18:30 đến 20:00 tuỳ đường. Suốt chuyến đi chung một xe riêng, tài xế quen đường miền Tây." },
  { q: "Tháng 7 ở An Giang ra sao?", a: "Đây là đầu mùa mưa và đầu mùa nước. Mưa thường đổ vào buổi chiều, nên các chuyến đi ngoài trời đều xếp vào buổi sáng. Rừng tràm lúc này đang xanh lại nhưng nước chưa ngập sâu như những tháng 9, 10, 11. Bạn nên mang áo mưa mỏng, dép đi được đường ướt và một chiếc áo khoác nhẹ cho đêm trên núi Cấm." },
  { q: "Khi ghé làng Chăm và chùa Khmer", a: "Mình là khách của cộng đồng, nên ăn mặc kín đáo, nói khẽ, xin phép trước khi chụp ảnh. Thánh đường Mubarak chỉ vào khi được cộng đồng đón tiếp." },
  { q: "Ăn uống", a: "Tất cả các bữa trong hành trình đều là món chay, nấu theo vị miền Tây. Nếu bạn có món cần kiêng, hãy báo trước để nhà mộc chuẩn bị." },
];

export const closing = ["Con nước rồi sẽ rút…", "thứ ở lại là một lớp đất mềm.", "Hẹn bạn tháng 7, ở đầu nguồn sông Hậu."];

/** Cung đường: các điểm dừng theo thứ tự và quãng đường (km, ước chừng) tới điểm kế tiếp. */
export const routeStops = [
  { name: "TP.HCM", note: "khởi hành 04:30", day: "ngày 1", km: 190 },
  { name: "Long Xuyên · cù lao Ông Hổ", note: "đêm 1, giữa sông Hậu", day: "ngày 1", km: 60 },
  { name: "Châu Giang · núi Sam, Châu Đốc", note: "đêm 2, lưng chừng núi Sam", day: "ngày 2", km: 30 },
  { name: "rừng tràm Trà Sư", note: "xuồng vào rừng lúc chim thức", day: "ngày 3", km: 15 },
  { name: "làng dệt Văn Giáo", note: "bếp đường thốt nốt", day: "ngày 3", km: 20 },
  { name: "núi Cấm", note: "đêm 3, giữa mây Thất Sơn", day: "ngày 3", km: 40 },
  { name: "Tà Pạ", note: "bình minh giữa đồng thốt nốt", day: "ngày 4", km: 40 },
  { name: "Óc Eo · Ba Thê", note: "vòng-trà cuối", day: "ngày 4", km: 250 },
  { name: "TP.HCM", note: "về tới khoảng 18:30 đến 20:00", day: "ngày 4", km: 0 },
];
export const routeTotalKm = 645;

/** Mục "chú ý" của tuần-du 06. */
export const notes = [
  {
    title: "về tinh thần của tuần-du",
    body: [
      "Tuần-du không phải là chuyến du lịch thuần túy, mà là hoạt động trải nghiệm và chia sẻ không gian tinh thần dành cho một nhóm nhỏ. Chúng tôi không phải là đơn vị lữ hành. Các hoạt động thu phí không mang mục tiêu thương mại, mà nhằm chia sẻ các chi phí ăn ở, chi phí tổ chức trong suốt hành trình của chuyến đi.",
    ],
  },
  {
    title: "về ăn uống",
    body: [
      "Tất cả các bữa trong hành trình đều là món chay, nấu theo vị miền Tây. Chúng tôi cố gắng hết sức chọn những điểm ăn uống tốt nhất có thể tại địa phương, nhưng việc này phụ thuộc nhiều vào sự sẵn có của các quán chay, thói quen sinh hoạt và văn hóa ẩm thực bản địa ở từng vùng đất.",
      "Vì vậy, tuần-du mời bạn đến với sự cởi mở. Có bữa ăn rất tròn đầy, có bữa ăn đơn sơ hơn. Điều quan trọng không nằm ở sự cầu kỳ, mà ở cách ta hiện diện với bữa ăn ấy.",
      "Chúng tôi cũng mong mỗi người cùng thực tập ăn vừa đủ, tránh lãng phí thực phẩm. Khi bớt khắt khe trong việc ăn uống, thân nhẹ hơn và hành trình cũng nhẹ hơn. Nếu bạn có món cần kiêng, hãy báo trước để nhà mộc chuẩn bị.",
    ],
  },
  {
    title: "về chỗ ở",
    body: [
      "Ba đêm ở ba nơi rất khác nhau: bên sông Hậu trên cù lao, lưng chừng núi Sam, và trên núi Cấm giữa mây Thất Sơn. Mỗi đêm cao thêm một chút, xa sông thêm một chút, và sự khác nhau đó cũng là một phần của hành trình. Đó là những nơi sạch sẽ, an toàn, có đủ không gian để nghỉ ngơi và trở về với mình.",
      "Có thể những nơi ở này không hoàn toàn trùng khớp với thói quen du lịch hay kỳ vọng quen thuộc của bạn. Và chính điều đó cũng là một phần của trải nghiệm. Tuần-du không tìm cách tạo ra sự tiện nghi tối đa, mà tạo ra điều kiện vừa đủ để ta lắng lại, chạm vào nhịp sống khác và quan sát những phản ứng rất thật của mình.",
    ],
  },
  {
    title: "về năng lượng chung của chuyến đi",
    body: [
      "Tuần-du là một hành trình tập thể. Năng lượng của chuyến đi không chỉ đến từ lịch trình hay không gian, mà được tạo nên từ sự hiện diện của từng người.",
      "Mỗi người đều đang góp phần vào bầu không khí chung ấy, bằng cách mình lắng nghe, mình bước đi, mình trò chuyện hay giữ im lặng. Vì vậy, chúng tôi mong bạn thật sự có mặt trong hành trình, hạn chế tách đoàn hoặc dành quá nhiều thời gian cho các hoạt động cá nhân riêng lẻ.",
    ],
  },
];

/** Chính sách hoàn hủy, áp dụng như các tuần-du khác. */
export const refunds = [
  { when: "trước 60 ngày", what: "hoàn 100% chi phí" },
  { when: "trước 30 ngày", what: "hoàn 50% chi phí" },
  { when: "trước 15 ngày", what: "hoàn 30% chi phí" },
  { when: "dưới 7 ngày hoặc không đến", what: "không hoàn tiền" },
];

/** Tạm thời hiện khung ảnh mẫu ở những chỗ chưa có ảnh thật. Đổi thành false khi đã có đủ ảnh. */
export const photoDemo = true;

/** Khung ảnh mẫu cho từng ngày (đúng thứ tự hiển thị: ảnh rộng, rồi hai ảnh dọc). */
export const demoDayPhotos: DayPhoto[][] = [
  [{ alt: "sông Hậu, cù lao Ông Hổ" }, { alt: "đường làng, nhà quay mặt ra sông" }, { alt: "chiều trên cù lao" }],
  [{ alt: "chợ nổi Long Xuyên" }, { alt: "khung dệt Châu Phong" }, { alt: "chùa Tây An, núi Sam" }],
  [{ alt: "xuồng ba lá trong rừng tràm Trà Sư" }, { alt: "bếp đường thốt nốt Văn Giáo" }, { alt: "mây trên núi Cấm" }],
  [{ alt: "bình minh ở Tà Pạ" }, { alt: "đồng thốt nốt" }, { alt: "cánh đồng Óc Eo nhìn từ Ba Thê" }],
];
export const demoStayPhotos: DayPhoto[] = [{ alt: "cù lao Ông Hổ" }, { alt: "Victoria Núi Sam Lodge" }, { alt: "nơi nghỉ trên núi Cấm" }];

/** Điều làm nên hành trình này (3 mục, như tuần-du 05). */
export const makeNen = [
  { n: "01", label: "vòng-trà", body: ["Mỗi cuối ngày là một vòng-trà. Mọi người cùng ngồi xuống, nghe kể chuyện, nhìn lại một ngày vừa đi qua: đã đến những nơi nào, điều gì đã chạm tới mình, đã thấy ra điều gì. Rồi cùng ở yên trong đó, để cảm nhận rõ hơn những gì tâm mình vừa mở ra."] },
  { n: "02", label: "buổi cảm tâm", body: ["Hành trình có những buổi ngồi lại với nhau, gọi là buổi cảm tâm.", "Để hiểu hơn tâm mình, và đặc biệt là cảm được tâm mình đang ở đâu, ngay trong lúc nó đang ở đó: khi đứng giữa dòng sông rộng, khi bước vào một cộng đồng không phải của mình, khi chân mỏi trên con dốc núi Cấm."] },
  { n: "03", label: "tuần-du ký", body: ["Một quyển sách nhỏ được biên soạn riêng cho chuyến đi, giới thiệu câu chuyện văn hóa và lịch sử của những nơi đi qua, từ cù lao Ông Hổ, làng Chăm Châu Giang, rừng tràm Trà Sư đến núi Cấm. Bên trong cũng có những gợi ý để cảm nhận, thực hành và ghi chép trong từng ngày của hành trình."] },
];
