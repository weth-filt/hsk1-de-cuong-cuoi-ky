/* ==========================================================================
   Dedicated PDF 16-Page Special Module (Chuyên đề PDF — Bài khóa 3 Mở rộng)
   Captures 100% of slides 1-16 from the user's attached PDF file
   ========================================================================== */

window.HSK1_PDF_SPECIAL = {
  id: "pdf",
  code: "Chuyên đề PDF",
  titleZh: "Bài khóa 3 — 吃 · 非常 · 那边 · 怎么 · 连动句",
  titleVi: "Tổng hợp đầy đủ 16 trang slide PDF ôn thi của bạn",
  extraVocab: [
    { hz: "吃", py: "chī", pos: "đgt.", vi: "ăn", exZh: "你今天想吃什么？明天你想吃什么？", exVi: "Hôm nay bạn muốn ăn gì? Ngày mai bạn muốn ăn gì?" },
    { hz: "米饭", py: "mǐfàn", pos: "dt.", vi: "cơm", exZh: "我想吃米饭。", exVi: "Tôi muốn ăn cơm." },
    { hz: "包子", py: "bāozi", pos: "dt.", vi: "bánh bao nhân", exZh: "那边的包子非常好吃。", exVi: "Bánh bao bên kia vô cùng ngon." },
    { hz: "面条", py: "miàntiáo", pos: "dt.", vi: "mì sợi", exZh: "我非常喜欢吃面条。", exVi: "Tôi vô cùng thích ăn mì." },
    { hz: "饺子", py: "jiǎozi", pos: "dt.", vi: "sủi cảo", exZh: "怎么包饺子？", exVi: "Gói sủi cảo như thế nào?" },
    { hz: "晚", py: "wǎn", pos: "tt. / dt.", vi: "muộn, tối (tính từ); buổi tối (danh từ)", exZh: "很晚了。", exVi: "Rất muộn (tối) rồi." },
    { hz: "饭", py: "fàn", pos: "dt.", vi: "cơm / bữa ăn", exZh: "他们吃什么饭？", exVi: "Họ ăn bữa gì?" },
    { hz: "早饭", py: "zǎofàn", pos: "dt.", vi: "bữa sáng", exZh: "吃早饭", exVi: "Ăn sáng" },
    { hz: "午饭", py: "wǔfàn", pos: "dt.", vi: "bữa trưa", exZh: "吃午饭", exVi: "Ăn trưa" },
    { hz: "晚饭", py: "wǎnfàn", pos: "dt.", vi: "bữa tối", exZh: "星期天我们去哪儿吃晚饭？", exVi: "Chủ nhật chúng ta đi đâu ăn tối?" },
    { hz: "吃饭", py: "chīfàn", pos: "đgt.", vi: "ăn cơm", exZh: "他们在做什么？他们在吃饭。", exVi: "Họ đang làm gì? Họ đang ăn cơm." },
    { hz: "贵", py: "guì", pos: "tt.", vi: "đắt", exZh: "不贵 / 不太贵 / 很贵 / 贵吗？/ 贵不贵？", exVi: "Không đắt / Không đắt lắm / Rất đắt / Đắt không?" },
    { hz: "非常", py: "fēicháng", pos: "phó từ mức độ", vi: "vô cùng (dùng trước A / V tâm lí)", exZh: "非常好 / 非常喜欢 / 非常忙", exVi: "Vô cùng tốt / Vô cùng thích / Vô cùng bận" },
    { hz: "饱", py: "bǎo", pos: "tt.", vi: "no", exZh: "我非常饱。", exVi: "Tôi vô cùng no." },
    { hz: "忙", py: "máng", pos: "tt.", vi: "bận", exZh: "他非常忙。", exVi: "Anh ấy vô cùng bận." },
    { hz: "冷", py: "lěng", pos: "tt.", vi: "lạnh", exZh: "今天非常冷。", exVi: "Hôm nay vô cùng lạnh." },
    { hz: "好吃", py: "hǎochī", pos: "tt.", vi: "ngon", exZh: "妈妈做的菜非常好吃。", exVi: "Đồ ăn mẹ nấu vô cùng ngon." },
    { hz: "渴", py: "kě", pos: "tt.", vi: "khát", exZh: "我非常渴。", exVi: "Tôi vô cùng khát." },
    { hz: "累", py: "lèi", pos: "tt.", vi: "mệt", exZh: "我非常累。", exVi: "Tôi vô cùng mệt." },
    { hz: "那边", py: "nàbiān", pos: "đt.", vi: "ở bên kia (phạm vi rộng, chỉ hướng)", exZh: "门在那边。", exVi: "Cửa ở bên kia." },
    { hz: "这边", py: "zhèbiān", pos: "đt.", vi: "ở bên này (phạm vi rộng, chỉ hướng)", exZh: "老师的桌子在这边。", exVi: "Bàn giáo viên ở bên này." },
    { hz: "这里", py: "zhèlǐ", pos: "đt.", vi: "ở đây (điểm nhỏ, vị trí cố định)", exZh: "请坐这里。", exVi: "Mời ngồi ở đây." },
    { hz: "怎么", py: "zěnme", pos: "đt.", vi: "sao, làm sao, thế nào (phương thức, nguyên nhân)", exZh: "怎么写 / 怎么做 / 怎么穿 / 怎么吃药", exVi: "Viết thế nào / Làm thế nào / Mặc thế nào / Uống thuốc thế nào" },
    { hz: "吃药", py: "chīyào", pos: "đgt.", vi: "uống thuốc", exZh: "这个药怎么吃？", exVi: "Thuốc này uống như thế nào?" },
    { hz: "车", py: "chē", pos: "dt.", vi: "xe", exZh: "这是什么车？", exVi: "Đây là xe gì?" },
    { hz: "出租车", py: "chūzūchē", pos: "dt.", vi: "xe taxi", exZh: "我们坐出租车去西安饭店。", exVi: "Chúng ta đi taxi đến nhà hàng Tây An." },
    { hz: "公交车", py: "gōngjiāochē", pos: "dt.", vi: "xe buýt", exZh: "我坐公交车去学校。", exVi: "Tôi đi xe buýt đến trường." },
    { hz: "地铁", py: "dìtiě", pos: "dt.", vi: "tàu điện ngầm", exZh: "怎么坐地铁？", exVi: "Đi tàu điện ngầm như thế nào?" },
    { hz: "火车", py: "huǒchē", pos: "dt.", vi: "tàu hỏa", exZh: "我坐火车去北京。", exVi: "Tôi đi tàu hỏa đến Bắc Kinh." },
    { hz: "坐", py: "zuò", pos: "đgt.", vi: "ngồi; đi (bằng phương tiện giao thông)", exZh: "请坐这里。/ 坐出租车去。", exVi: "Mời ngồi đây. / Đi bằng taxi." }
  ],
  degreeScale: [
    { zh: "不好", py: "bù hǎo", vi: "Không tốt" },
    { zh: "不太好", py: "bú tài hǎo", vi: "Không tốt lắm" },
    { zh: "好", py: "hǎo", vi: "Tốt" },
    { zh: "很好", py: "hěn hǎo", vi: "Rất tốt" },
    { zh: "真好", py: "zhēn hǎo", vi: "Thật tốt" },
    { zh: "非常好", py: "fēicháng hǎo", vi: "Vô cùng tốt", highlight: true },
    { zh: "太好了", py: "tài hǎo le", vi: "Quá tốt rồi!" }
  ],
  locationComparison: {
    headers: ["Tiêu chí", "这里 / 那里 (zhèlǐ / nàlǐ)", "这边 / 那边 (zhèbiān / nàbiān)"],
    rows: [
      ["Nghĩa cơ bản", "Ở đây / Ở đó", "Bên này / Bên kia"],
      ["Phạm vi không gian", "Hẹp — chỉ một ĐIỂM hoặc ĐỊA ĐIỂM cụ thể (như một vị trí cố định)", "Rộng hơn — chỉ một PHÍA, một KHU VỰC có hướng (trái/phải/trước/sau)"],
      ["Cách dùng", "Trả lời câu hỏi 'Ở đâu?' cho một vật/người cụ thể", "Trả lời câu hỏi 'Bên nào?' hoặc chỉ phương hướng tính từ mốc cố định"],
      ["Mẹo nhớ PDF", "“里” = điểm nhỏ như cái ghế, cái bàn. VD: 请坐这里。(Mời ngồi đây)", "“边” = bên rộng như phía trái, phía phải. VD: 那边的包子非常好吃。"]
    ]
  },
  zenmePatterns: [
    { zh: "怎么写？", py: "zěnme xiě?", vi: "Viết thế nào?" },
    { zh: "怎么做？", py: "zěnme zuò?", vi: "Làm / nấu thế nào?" },
    { zh: "怎么穿？", py: "zěnme chuān?", vi: "Mặc thế nào?" },
    { zh: "怎么吃药？", py: "zěnme chīyào?", vi: "Uống thuốc thế nào?" },
    { zh: "你怎么去学校？", py: "Nǐ zěnme qù xuéxiào?", vi: "Bạn đi đến trường bằng cách nào?" },
    { zh: "你怎么去超市？", py: "Nǐ zěnme qù chāoshì?", vi: "Bạn đi đến siêu thị bằng cách gì?" },
    { zh: "你怎么去饭店？", py: "Nǐ zěnme qù fàndiàn?", vi: "Bạn đi đến nhà hàng bằng cách gì?" },
    { zh: "怎么坐地铁？", py: "zěnme zuò dìtiě?", vi: "Đi tàu điện ngầm thế nào?" },
    { zh: "怎么包饺子？", py: "zěnme bāo jiǎozi?", vi: "Gói sủi cảo thế nào?" }
  ],
  pdfMcq: [
    { q: "Trong thang mức độ Phó từ + Tính từ (Slide 5 PDF), mức độ cao hơn “很好” và “真好” là:", opts: ["不太好", "非常好", "不好", "好"], ans: 1, explain: "Thang tăng dần: 不好 → 不太好 → 好 → 很好 → 真好 → 非常好 → 太好了." },
    { q: "Cấu trúc “非常” kết hợp với loại từ nào? (Slide 4–5 PDF)", opts: ["Danh từ chỉ địa điểm", "Tính từ (A) hoặc Động từ tâm lí (V tâm lí)", "Số từ", "Lượng từ"], ans: 1, explain: "非常 + A/V(tâm lí): 非常好, 非常忙, 非常喜欢, 非常饱, 非常累." },
    { q: "Muốn mời ai đó ngồi vào một chiếc ghế cụ thể trước mặt, dùng câu nào chuẩn nhất? (Slide 7–8 PDF)", opts: ["请坐这边。", "请坐这里。", "请坐那边。", "请坐怎么。"], ans: 1, explain: "“里” chỉ điểm nhỏ, vị trí cố định cụ thể như cái ghế, cái bàn → 请坐这里。" },
    { q: "Sự khác nhau cốt lõi giữa “里” (这里/那里) và “边” (这边/那边) là:", opts: ["里 chỉ điểm nhỏ cố định; 边 chỉ phía rộng có phương hướng", "里 chỉ quá khứ; 边 chỉ tương lai", "里 dùng cho người; 边 dùng cho đồ vật", "Hai từ hoàn toàn giống nhau"], ans: 0, explain: "Slide 7 PDF: “里” = điểm nhỏ như cái ghế/bàn; “边” = bên rộng như phía trái/phải." },
    { q: "Câu “我们去西安饭店吃晚饭。” là câu liên động biểu thị điều gì? (Slide 13 PDF)", opts: ["Phương thức thực hiện", "Mục đích của hành động (để...)", "Câu phủ định", "Câu cảm thán"], ans: 1, explain: "Cụm ĐT 2 (吃晚饭) là mục đích của cụm ĐT 1 (去西安饭店)." },
    { q: "Câu “她坐出租车去超市。” là câu liên động biểu thị điều gì? (Slide 14 PDF)", opts: ["Mục đích của hành động", "Phương thức thực hiện hành động (bằng cách...)", "Thời gian xảy ra", "Nguyên nhân"], ans: 1, explain: "Cụm ĐT 1 (坐出租车) là phương thức của cụm ĐT 2 (去超市)." },
    { q: "Từ nào nghĩa là “khát” và “mệt” trong Slide 4 PDF?", opts: ["饱 (bǎo) và 冷 (lěng)", "渴 (kě) và 累 (lèi)", "贵 (guì) và 忙 (máng)", "晚 (wǎn) và 吃 (chī)"], ans: 1, explain: "渴 (kě) = khát, 累 (lèi) = mệt; 饱 = no, 冷 = lạnh, 贵 = đắt." },
    { q: "Từ nào nghĩa là “xe buýt” và “tàu điện ngầm” (Slide 11 PDF)?", opts: ["出租车 và 火车", "公交车 và 地铁", "车 và 坐", "饭店 và 超市"], ans: 1, explain: "公交车 (gōngjiāochē) = xe buýt; 地铁 (dìtiě) = tàu điện ngầm; 火车 = tàu hỏa; 出租车 = taxi." }
  ],
  pdfWriting: [
    { vi: "Tôi vô cùng thích đồ ăn mẹ nấu. (Slide 5 PDF)", zh: "我非常喜欢妈妈做的菜。", py: "Wǒ fēicháng xǐhuan māma zuò de cài." },
    { vi: "Tôi vô cùng thích ăn mì. (Slide 5 PDF)", zh: "我非常喜欢吃面条。", py: "Wǒ fēicháng xǐhuan chī miàntiáo." },
    { vi: "Rất muộn (tối) rồi. (Slide 2 PDF)", zh: "很晚了。", py: "Hěn wǎn le." },
    { vi: "Mời ngồi ở đây. (vị trí cố định — Slide 8 PDF)", zh: "请坐这里。", py: "Qǐng zuò zhèlǐ." },
    { vi: "Bạn đi đến trường bằng cách nào? (Slide 10 PDF)", zh: "你怎么去学校？", py: "Nǐ zěnme qù xuéxiào?" },
    { vi: "Bạn đi đến siêu thị bằng cách gì? (Slide 10 PDF)", zh: "你怎么去超市？", py: "Nǐ zěnme qù chāoshì?" },
    { vi: "Chúng tôi đến nhà hàng Tây An ăn tối. (Slide 13 PDF)", zh: "我们去西安饭店吃晚饭。", py: "Wǒmen qù Xī'ān Fàndiàn chī wǎnfàn." },
    { vi: "Cô ấy đi taxi đến siêu thị. (Slide 14 PDF)", zh: "她坐出租车去超市。", py: "Tā zuò chūzūchē qù chāoshì." }
  ]
};
