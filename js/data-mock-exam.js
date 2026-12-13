/* ==========================================================================
   HSK 1 Final Mock Exam (Đề thi thử HSK 1 Tổng hợp — from de-thi-thu.html + PDF)
   Includes:
   - Phần 1: Nghe hiểu chọn đáp án đúng (Audio TTS + 3 options each with speaker!)
   - Phần 2: Đọc hiểu — Nối câu đối đáp (Câu 26–30 chuẩn de-thi-thu.html)
   - Phần 3: Đọc hiểu — Chọn từ điền vào chỗ trống (Câu 31–35 chuẩn de-thi-thu.html)
   - Phần 4: Đọc hiểu tình huống (Câu 36–40 chuẩn de-thi-thu.html)
   - Phần 5: Tự luận tổng hợp cuối kỳ (Dịch câu & Đặt câu trọng tâm)
   ========================================================================== */

window.HSK1_MOCK_EXAM = {
  title: "Đề thi thử Cuối kỳ HSK 1 Tổng hợp (CHI 101 K)",
  subtitle: "Tổng hợp từ Đề thi thử HSK 1 (de-thi-thu.html), Bài 1–15 và Tài liệu PDF Bài khóa 3. Có loa phát âm cho từng câu và từng đáp án!",
  part1Listening: [
    {
      id: "L1",
      audioText: "你喜欢吃什么？我非常喜欢吃包子。",
      py: "Nǐ xǐhuan chī shénme? Wǒ fēicháng xǐhuan chī bāozi.",
      vi: "Bạn thích ăn gì? Tôi vô cùng thích ăn bánh bao.",
      question: "Nghe câu và chọn món ăn người nói thích:",
      opts: [
        { zh: "米饭", py: "mǐfàn", vi: "cơm" },
        { zh: "包子", py: "bāozi", vi: "bánh bao" },
        { zh: "面条儿", py: "miàntiáor", vi: "mì sợi" }
      ],
      ans: 1,
      explain: "Người nói nói '我非常喜欢吃包子' (Tôi vô cùng thích ăn bánh bao)."
    },
    {
      id: "L2",
      audioText: "你在做什么呢？我在给朋友打电话呢。",
      py: "Nǐ zài zuò shénme ne? Wǒ zài gěi péngyou dǎ diànhuà ne.",
      vi: "Bạn đang làm gì thế? Tôi đang gọi điện thoại cho bạn.",
      question: "Người trả lời đang làm gì? (Mô phỏng câu 6 đề thi thử)",
      opts: [
        { zh: "哪里", py: "nǎlǐ", vi: "ở đâu" },
        { zh: "打电话", py: "dǎ diànhuà", vi: "gọi điện thoại" },
        { zh: "做饭好吃", py: "zuò fàn hǎochī", vi: "nấu cơm ngon" }
      ],
      ans: 1,
      explain: "Đáp án chuẩn đề thi thử: B — 打电话 (dǎ diànhuà)."
    },
    {
      id: "L3",
      audioText: "你去哪儿买苹果？我去学校前边的水果店。",
      py: "Nǐ qù nǎr mǎi píngguǒ? Wǒ qù xuéxiào qiánbian de shuǐguǒdiàn.",
      vi: "Bạn đi đâu mua táo? Tôi đi cửa hàng trái cây phía trước trường.",
      question: "Người trả lời đi đâu mua táo? (Mô phỏng câu 7 đề thi thử)",
      opts: [
        { zh: "白天", py: "báitiān", vi: "ban ngày" },
        { zh: "生病了", py: "shēngbìng le", vi: "bị ốm rồi" },
        { zh: "水果店", py: "shuǐguǒdiàn", vi: "cửa hàng trái cây" }
      ],
      ans: 2,
      explain: "Đáp án chuẩn đề thi thử: C — 水果店 (shuǐguǒdiàn)."
    },
    {
      id: "L4",
      audioText: "这是你的新电脑吗？不是，是我弟弟的。",
      py: "Zhè shì nǐ de xīn diànnǎo ma? Bú shì, shì wǒ dìdi de.",
      vi: "Đây là máy tính mới của bạn à? Không phải, là của em trai tôi.",
      question: "Chọn câu trả lời phù hợp với câu hỏi trên (Câu 8 đề thi thử):",
      opts: [
        { zh: "八元", py: "bā yuán", vi: "tám tệ" },
        { zh: "不是", py: "bú shì", vi: "không phải" },
        { zh: "便宜", py: "piányi", vi: "rẻ" }
      ],
      ans: 1,
      explain: "Câu hỏi với 是……吗？ đáp lại bằng 是 hoặc 不是."
    },
    {
      id: "L5",
      audioText: "星期天我们去西安饭店吃晚饭，坐出租车去。",
      py: "Xīngqītiān wǒmen qù Xī'ān Fàndiàn chī wǎnfàn, zuò chūzūchē qù.",
      vi: "Chủ nhật chúng ta đi nhà hàng Tây An ăn tối, đi bằng taxi.",
      question: "Họ đi ăn bữa nào và bằng phương tiện gì? (Trọng tâm Slide 16 PDF)",
      opts: [
        { zh: "吃早饭 · 坐公交车", py: "chī zǎofàn · zuò gōngjiāochē", vi: "ăn sáng · đi xe buýt" },
        { zh: "吃午饭 · 坐地铁", py: "chī wǔfàn · zuò dìtiě", vi: "ăn trưa · đi tàu điện ngầm" },
        { zh: "吃晚饭 · 坐出租车", py: "chī wǎnfàn · zuò chūzūchē", vi: "ăn tối · đi taxi" }
      ],
      ans: 2,
      explain: "Họ đi 吃晚饭 (ăn tối) và 坐出租车 (đi taxi)."
    },
    {
      id: "L6",
      audioText: "我今天上午没看见我的手机，它在桌子下呢。问：说话人在找什么？",
      py: "Wǒ jīntiān shàngwǔ méi kànjiàn wǒ de shǒujī, tā zài zhuōzi xià ne. Wèn: Shuōhuàrén zài zhǎo shénme?",
      vi: "Sáng nay tôi không thấy điện thoại của tôi, nó ở dưới bàn. Hỏi: Người nói đang tìm gì?",
      question: "Người nói đang tìm vật gì? (Câu 17 đề thi thử)",
      opts: [
        { zh: "电脑", py: "diànnǎo", vi: "máy tính" },
        { zh: "杯子", py: "bēizi", vi: "cái cốc" },
        { zh: "手机", py: "shǒujī", vi: "điện thoại di động" }
      ],
      ans: 2,
      explain: "Đáp án chuẩn đề thi thử: C — 手机 (shǒujī)."
    }
  ],
  part2Matching: {
    bank: [
      { key: "A", zh: "商店。", py: "Shāngdiàn.", vi: "Cửa hàng." },
      { key: "B", zh: "我学生。", py: "Wǒ xuéshēng.", vi: "Học sinh của tôi." },
      { key: "C", zh: "在桌子上。", py: "Zài zhuōzi shang.", vi: "Ở trên bàn." },
      { key: "D", zh: "还没有。", py: "Hái méiyǒu.", vi: "Vẫn chưa." },
      { key: "E", zh: "下雪了。", py: "Xià xuě le.", vi: "Tuyết rơi rồi." }
    ],
    questions: [
      { num: 26, zh: "这是我的书，你的呢？", py: "Zhè shì wǒ de shū, nǐ de ne?", vi: "Đây là sách của tôi, còn của bạn?", ans: "C", explain: "Hỏi vị trí quyển sách của bạn → 在桌子上 (Ở trên bàn)." },
      { num: 27, zh: "你去哪儿买苹果？", py: "Nǐ qù nǎr mǎi píngguǒ?", vi: "Bạn đi đâu mua táo?", ans: "A", explain: "Hỏi địa điểm (哪儿) → 商店 (Cửa hàng)." },
      { num: 28, zh: "昨天天气怎么样？", py: "Zuótiān tiānqì zěnmeyàng?", vi: "Hôm qua thời tiết thế nào?", ans: "E", explain: "Hỏi thời tiết → 下雪了 (Tuyết rơi rồi)." },
      { num: 29, zh: "你和谁打电话呢？", py: "Nǐ hé shéi dǎ diànhuà ne?", vi: "Bạn đang gọi điện với ai thế?", ans: "B", explain: "Hỏi người (谁) → 我学生 (Học sinh của tôi)." },
      { num: 30, zh: "你下班了吗？", py: "Nǐ xiàbān le ma?", vi: "Bạn tan làm chưa?", ans: "D", explain: "Hỏi đã hoàn thành chưa (……了吗？) → 还没有 (Vẫn chưa)." }
    ]
  },
  part3FillBank: {
    bank: [
      { key: "A", zh: "认识", py: "rènshi", vi: "quen biết" },
      { key: "B", zh: "住", py: "zhù", vi: "ở, sống" },
      { key: "C", zh: "晚饭", py: "wǎnfàn", vi: "bữa tối" },
      { key: "E", zh: "汉字", py: "Hànzì", vi: "chữ Hán" },
      { key: "F", zh: "块", py: "kuài", vi: "đồng (tệ)" }
    ],
    questions: [
      { num: 31, zh: "大家都没吃（　）呢。", py: "Dàjiā dōu méi chī ( ) ne.", vi: "Mọi người đều chưa ăn (...) đâu.", ans: "C", fullZh: "大家都没吃晚饭呢。", explain: "吃 + 晚饭 = ăn bữa tối." },
      { num: 32, zh: "在今天的中文课上，我学了很多（　）。", py: "Zài jīntiān de Zhōngwén kè shang, wǒ xuéle hěn duō ( ).", vi: "Trong tiết tiếng Trung hôm nay, tôi học rất nhiều (...).", ans: "E", fullZh: "在今天的中文课上，我学了很多汉字。", explain: "Học tiếng Trung → học nhiều 汉字 (chữ Hán)." },
      { num: 33, zh: "对不起，我不（　）这个人。", py: "Duìbuqǐ, wǒ bú ( ) zhège rén.", vi: "Xin lỗi, tôi không (...) người này.", ans: "A", fullZh: "对不起，我不认识这个人。", explain: "不认识这个人 = không quen biết người này." },
      { num: 34, zh: "我和家人（　）在北京。", py: "Wǒ hé jiārén ( ) zài Běijīng.", vi: "Tôi và người nhà (...) ở Bắc Kinh.", ans: "B", fullZh: "我和家人住在北京。", explain: "住在北京 = sống ở Bắc Kinh." },
      { num: 35, zh: "男：这些东西可以卖多少钱？　女：80（　）。", py: "Nán: Zhèxiē dōngxi kěyǐ mài duōshao qián? Nǚ: Bāshí ( ).", vi: "Nam: Những đồ này bán bao nhiêu tiền? Nữ: 80 (...).", ans: "F", fullZh: "这些东西可以卖多少钱？80块。", explain: "Đơn vị tiền khẩu ngữ: 80块 (80 tệ)." }
    ]
  },
  part4Reading: [
    {
      num: 36,
      passage: "下雨了，我们坐出租车回家吧。",
      py: "Xià yǔ le, wǒmen zuò chūzūchē huíjiā ba.",
      vi: "Mưa rồi, chúng ta đi taxi về nhà đi.",
      question: "★ 说话人想怎么回家？(Người nói muốn về nhà bằng cách nào?)",
      opts: [
        { zh: "开车", py: "kāichē", vi: "tự lái xe" },
        { zh: "坐飞机", py: "zuò fēijī", vi: "đi máy bay" },
        { zh: "坐出租车", py: "zuò chūzūchē", vi: "đi taxi" }
      ],
      ans: 2,
      explain: "Trong câu có ghi rõ '坐出租车回家' (đi taxi về nhà)."
    },
    {
      num: 37,
      passage: "我儿子今年16岁了，正在上中学。",
      py: "Wǒ érzi jīnnián shíliù suì le, zhèngzài shàng zhōngxué.",
      vi: "Con trai tôi năm nay 16 tuổi rồi, đang học trung học.",
      question: "★ 说话人的儿子是：(Con trai người nói là:)",
      opts: [
        { zh: "小学生", py: "xiǎoxuéshēng", vi: "học sinh tiểu học" },
        { zh: "中学生", py: "zhōngxuéshēng", vi: "học sinh trung học" },
        { zh: "大学生", py: "dàxuéshēng", vi: "sinh viên đại học" }
      ],
      ans: 1,
      explain: "'正在上中学' → là 中学生 (học sinh trung học)."
    },
    {
      num: 38,
      passage: "小猫和小狗都在房间外睡觉呢。",
      py: "Xiǎo māo hé xiǎo gǒu dōu zài fángjiān wài shuìjiào ne.",
      vi: "Mèo con và chó con đều đang ngủ ở ngoài phòng.",
      question: "★ 小狗在：(Chú chó con ở:)",
      opts: [
        { zh: "桌子下", py: "zhuōzi xià", vi: "dưới bàn" },
        { zh: "房间里", py: "fángjiān lǐ", vi: "trong phòng" },
        { zh: "房间外", py: "fángjiān wài", vi: "ngoài phòng" }
      ],
      ans: 2,
      explain: "'都在房间外睡觉呢' → ở 房间外 (ngoài phòng)."
    },
    {
      num: 39,
      passage: "我同学在这个学校工作很多年了，你有问题可以问他。",
      py: "Wǒ tóngxué zài zhège xuéxiào gōngzuò hěn duō nián le, nǐ yǒu wèntí kěyǐ wèn tā.",
      vi: "Bạn học tôi làm việc ở ngôi trường này nhiều năm rồi, bạn có câu hỏi có thể hỏi anh ấy.",
      question: "★ 说话人的同学在哪儿上班？(Bạn học của người nói làm việc ở đâu?)",
      opts: [
        { zh: "饭店", py: "fàndiàn", vi: "nhà hàng" },
        { zh: "医院", py: "yīyuàn", vi: "bệnh viện" },
        { zh: "学校", py: "xuéxiào", vi: "trường học" }
      ],
      ans: 2,
      explain: "'在这个学校工作' → làm việc ở 学校 (trường học)."
    },
    {
      num: 40,
      passage: "这个小朋友写字真好看。",
      py: "Zhège xiǎopéngyou xiězì zhēn hǎokàn.",
      vi: "Bạn nhỏ này viết chữ thật đẹp.",
      question: "★ 那个小朋友：(Bạn nhỏ đó:)",
      opts: [
        { zh: "名字好听", py: "míngzi hǎotīng", vi: "tên hay" },
        { zh: "写字好看", py: "xiězì hǎokàn", vi: "viết chữ đẹp" },
        { zh: "正在读书", py: "zhèngzài dúshū", vi: "đang đọc sách" }
      ],
      ans: 1,
      explain: "'写字真好看' → 写字好看 (viết chữ đẹp)."
    }
  ],
  part5EssayFinal: [
    {
      id: "E1",
      type: "Dịch Việt → Trung (Câu liên động mục đích + PDF)",
      prompt: "Chủ nhật chúng tôi muốn đến nhà hàng Tây An ăn tối.",
      answer: "星期天我们想去西安饭店吃晚饭。",
      py: "Xīngqītiān wǒmen xiǎng qù Xī'ān Fàndiàn chī wǎnfàn.",
      hint: "星期天 + 我们 + 想 + 去西安饭店 + 吃晚饭。"
    },
    {
      id: "E2",
      type: "Dịch Việt → Trung (Câu liên động phương thức + PDF)",
      prompt: "Chúng ta đi taxi đến siêu thị mua đồ nhé.",
      answer: "我们坐出租车去超市买东西吧。",
      py: "Wǒmen zuò chūzūchē qù chāoshì mǎi dōngxi ba.",
      hint: "我们 + 坐出租车 + 去超市 + 买东西 + 吧。"
    },
    {
      id: "E3",
      type: "Dịch Việt → Trung (Phó từ mức độ 非常 — Slide 5 PDF)",
      prompt: "Tôi vô cùng thích đồ ăn mẹ nấu.",
      answer: "我非常喜欢妈妈做的菜。",
      py: "Wǒ fēicháng xǐhuan māma zuò de cài.",
      hint: "我 + 非常 + 喜欢 + 妈妈做的菜。"
    },
    {
      id: "E4",
      type: "Dịch Việt → Trung (Trạng ngữ thời gian & nơi chốn — Bài 9)",
      prompt: "Sáng mai tôi học tiếng Trung ở trường.",
      answer: "我明天上午在学校学习中文。",
      py: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí Zhōngwén.",
      hint: "Thời gian (明天上午) đứng trước nơi chốn (在学校)."
    },
    {
      id: "E5",
      type: "Phân biệt ngữ pháp (这里 vs 这边 — Slide 7–8 PDF)",
      prompt: "Dịch câu: 'Mời ngồi ở đây (vị trí cái ghế cụ thể).' và giải thích vì sao dùng 这里 thay vì 这边.",
      answer: "请坐这里。",
      py: "Qǐng zuò zhèlǐ.",
      hint: "这里 chỉ một điểm/vị trí cụ thể cố định (như cái ghế, cái bàn); 这边 chỉ một phía rộng hơn."
    }
  ]
};
