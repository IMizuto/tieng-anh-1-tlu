/* Dữ liệu Vocab & Grammar (Unit 1–4) — Học phần Tiếng Anh 1 (ENGL112 · ĐH Thủy Lợi)
 * Bám sát "Cấu trúc đề thi (For SS).pdf" trang 4 (10 chuyên đề Ngữ pháp + 8 nhóm Từ vựng)
 * Khai thác ví dụ từ Key U1–U2 (Compact PET Supplementary Materials) & chuẩn B1 cho U3–U4.
 * Zero-PII: Không chứa thông tin cá nhân giảng viên hay sinh viên.
 */
(function () {
  'use strict';

  var DATA = {
    units: [
      { id: 1, label: 'Unit 1 · All about me', desc: 'Trường học, thói quen, sở thích & liên từ' },
      { id: 2, label: 'Unit 2 · Winning & losing', desc: 'Thể thao, thi đấu, phrasal verbs với in & quá khứ' },
      { id: 3, label: "Unit 3 · Let's shop!", desc: 'Trang phục, mua sắm, tính từ, so sánh & mệnh đề quan hệ' },
      { id: 4, label: 'Unit 4 · Relax!', desc: 'Giải trí, cấu tạo từ, cảm xúc & hiện tại hoàn thành' }
    ],

    grammar: [
      {
        id: 'g1',
        code: 'G01',
        unit: 1,
        title: 'Present Simple Tense',
        titleVi: 'Thì Hiện tại đơn',
        summary: 'Diễn tả thói quen lặp lại hàng ngày, sự thật hiển nhiên, lịch trình cố định và trạng thái lâu dài (work, live, like, know).',
        formulas: [
          '(+) S + V(s/es)  (he/she/it thêm -s/-es; I/you/we/they giữ nguyên)',
          '(-) S + do/does + not + V-bare',
          '(?) Do/Does + S + V-bare?'
        ],
        signals: ['every day', 'always', 'usually', 'often', 'sometimes', 'rarely', 'hardly ever', 'once / twice a week'],
        pitfall: 'Động từ thường không đứng sau "am/is/are". Trạng từ tần suất đứng TRƯỚC động từ thường (She often eats...) nhưng SAU động từ to be (She is always late).',
        examples: [
          { en: 'Every day, Helen gets up at half past seven.', vi: 'Mỗi ngày, Helen thức dậy lúc bảy giờ rưỡi.' },
          { en: 'He hardly ever watches a tennis match.', vi: 'Anh ấy hầu như không bao giờ xem một trận quần vợt.' },
          { en: 'She has a driving lesson twice a week.', vi: 'Cô ấy học lái xe hai lần một tuần.' },
          { en: "We don't usually have dinner before seven.", vi: 'Chúng tôi thường không ăn tối trước bảy giờ.' }
        ],
        template: {
          pattern: 'Every day, I [hoạt động]. I usually [thói quen] with [người], and I [hoạt động] once/twice a week.',
          phrases: ['get up at ...', 'usually go to ...', 'hardly ever ...', 'twice a week'],
          sampleEn: 'Every day, I get up at 6:30 a.m. I usually have breakfast at home, and I go to the gym twice a week.',
          sampleVi: 'Mỗi ngày tôi dậy lúc 6h30 sáng. Tôi thường ăn sáng ở nhà và đi phòng gym hai lần một tuần.'
        }
      },
      {
        id: 'g2',
        code: 'G02',
        unit: 1,
        title: 'Present Continuous Tense',
        titleVi: 'Thì Hiện tại tiếp diễn',
        summary: 'Diễn tả hành động đang diễn ra ngay lúc nói, hành động tạm thời quanh thời điểm hiện tại hoặc kế hoạch đã sắp xếp chắc chắn trong tương lai gần.',
        formulas: [
          '(+) S + am/is/are + V-ing',
          '(-) S + am/is/are + not + V-ing',
          '(?) Am/Is/Are + S + V-ing?'
        ],
        signals: ['now', 'right now', 'at the moment', 'Look!', 'Listen!', 'today', 'this week / this month'],
        pitfall: 'Không dùng thì tiếp diễn với các động từ chỉ trạng thái/sở thích/nhận thức như: like, love, hate, want, need, know, understand, believe.',
        examples: [
          { en: 'My brother is riding his new bike right now.', vi: 'Anh trai tôi đang đạp chiếc xe đạp mới ngay lúc này.' },
          { en: "I'm not listening to the teacher at the moment.", vi: 'Lúc này tôi đang không chú ý nghe giảng.' },
          { en: 'My parents are going shopping for new clothes today.', vi: 'Hôm nay bố mẹ tôi đang đi mua quần áo mới.' },
          { en: 'Is James going to Paris this month?', vi: 'Tháng này James có đi Paris không?' }
        ],
        template: {
          pattern: 'At the moment, I am [V-ing]. This month, I am also [dự định tạm thời / kế hoạch gần].',
          phrases: ['right now', 'at the moment', 'this week', 'Look! Someone is ...'],
          sampleEn: 'At the moment, I am reviewing grammar for my midterm test. This weekend, I am meeting my study group at the library.',
          sampleVi: 'Hiện tại tôi đang ôn ngữ pháp cho bài giữa kỳ. Cuối tuần này tôi sẽ gặp nhóm học ở thư viện.'
        }
      },
      {
        id: 'g3',
        code: 'G03',
        unit: 1,
        title: '–ing Forms (Gerunds)',
        titleVi: 'Danh động từ (V-ing)',
        summary: 'Dùng V-ing sau các động từ chỉ sở thích, sau giới từ (good at, interested in, look forward to...) và khi làm chủ ngữ đầu câu.',
        formulas: [
          'love / like / enjoy / hate / prefer / don\'t mind / can\'t stand + V-ing',
          'Adj + Prep + V-ing (good at, interested in, keen on, tired of, fond of)',
          'V-ing (chủ ngữ số ít) + is/takes/costs ...'
        ],
        signals: ['enjoy', "don't mind", 'good at', 'interested in', 'spend time + V-ing', 'finish / avoid / practise'],
        pitfall: 'Lưu ý quy tắc gấp đôi phụ âm cuối trước -ing (sit → sitting, swim → swimming, run → running, get → getting) và bỏ "e" câm (write → writing, ride → riding).',
        examples: [
          { en: 'I love playing computer games in my free time.', vi: 'Tôi thích chơi trò chơi máy tính vào thời gian rảnh.' },
          { en: "I don't mind getting up early for school.", vi: 'Tôi không ngại việc dậy sớm đi học.' },
          { en: 'Cooking is creative, but it takes a lot of time.', vi: 'Nấu ăn rất sáng tạo, nhưng tốn nhiều thời gian.' },
          { en: 'He enjoys watching the news and reading history books.', vi: 'Anh ấy thích xem tin tức và đọc sách lịch sử.' }
        ],
        template: {
          pattern: 'In my free time, I really enjoy [V-ing] and I am keen on [V-ing]. However, I hate [V-ing] because [lý do].',
          phrases: ["don't mind + V-ing", 'interested in + V-ing', 'good at + V-ing', 'spend time + V-ing'],
          sampleEn: "In my free time, I enjoy reading and listening to podcasts. I don't mind studying late, but I hate waiting in traffic.",
          sampleVi: 'Lúc rảnh tôi thích đọc sách và nghe podcast. Tôi không ngại học khuya nhưng ghét chờ kẹt xe.'
        }
      },
      {
        id: 'g4',
        code: 'G04',
        unit: 1,
        title: 'Linking Words (and / but / so / because)',
        titleVi: 'Từ nối câu cơ bản & nâng cao B1',
        summary: 'Kết nối ý bổ sung (and), tương phản (but, although, despite, however), kết quả (so) và nguyên nhân (because) — đặc biệt hay xuất hiện trong Reading Part 5 và Writing.',
        formulas: [
          'Clause 1 + and / but / so + Clause 2',
          'Clause 1 + because + S + V (nguyên nhân) | S + V, so + S + V (kết quả)',
          'Although + S + V  <=>  Despite / In spite of + N / V-ing',
          'If + S + V(hiện tại), S + will + V  |  Unless = If ... not'
        ],
        signals: ['and (và)', 'but (nhưng)', 'so (vì vậy)', 'because (bởi vì)', 'or (hoặc)', 'although / despite', 'however'],
        pitfall: 'Không dùng đồng thời "although" và "but" trong cùng một câu, và không dùng đồng thời "because" với "so".',
        examples: [
          { en: 'I had a very good time at the party although I didn’t know many people.', vi: 'Tôi rất vui ở bữa tiệc mặc dù không quen nhiều người.' },
          { en: 'She passed her exams because she had studied very hard.', vi: 'Cô ấy đỗ kỳ thi vì đã học rất chăm chỉ.' },
          { en: 'We live in the same street, but we hardly ever see each other.', vi: 'Chúng tôi sống cùng phố nhưng hầu như chẳng gặp nhau.' },
          { en: "I had an umbrella with me, so I didn't get very wet.", vi: 'Tôi mang theo ô nên không bị ướt nhiều.' }
        ],
        template: {
          pattern: 'I like [A] because [lý do]. It is [ưu điểm], but [nhược điểm], so I [cách xử lý].',
          phrases: ['because + clause', 'so + result', 'although + S + V', 'despite + N/V-ing'],
          sampleEn: 'I love playing badminton because it keeps me fit. It is fun, but sometimes it rains, so we move to the indoor gym.',
          sampleVi: 'Tôi thích chơi cầu lông vì nó giúp tôi khỏe mạnh. Môn này vui nhưng đôi khi trời mưa nên chúng tôi vào nhà thi đấu.'
        }
      },
      {
        id: 'g5',
        code: 'G05',
        unit: 2,
        title: 'Past Simple Tense',
        titleVi: 'Thì Quá khứ đơn',
        summary: 'Diễn tả hành động đã xảy ra và kết thúc hoàn toàn tại một thời điểm xác định trong quá khứ (kể chuyện, kỳ nghỉ cũ, trận đấu đã qua).',
        formulas: [
          '(+) S + V2 / V-ed  (was/were với động từ to be)',
          '(-) S + did not (didn\'t) + V-bare',
          '(?) Did + S + V-bare?  (Was/Were + S + ...?)'
        ],
        signals: ['yesterday', 'last week / month / year', 'ago (two days ago)', 'in 2020', 'when I was a child'],
        pitfall: 'Sau "didn\'t" và "Did + S", động từ LUÔN quay về nguyên mẫu không chia quá khứ (sai: didn\'t went → đúng: didn\'t go).',
        examples: [
          { en: 'He got up early and had breakfast with his family yesterday morning.', vi: 'Sáng qua anh ấy dậy sớm và ăn sáng cùng gia đình.' },
          { en: "She didn't break the flower vase. Tom did.", vi: 'Cô ấy không làm vỡ lọ hoa. Tom mới là người làm vỡ.' },
          { en: 'Last week my friend and I went to the beach on the bus.', vi: 'Tuần trước tôi và bạn đi biển bằng xe buýt.' },
          { en: 'Did you have a good time during your last holiday?', vi: 'Bạn có vui trong kỳ nghỉ vừa rồi không?' }
        ],
        template: {
          pattern: 'Last [mốc thời gian], I went to [địa điểm] with [ai]. We [V2] and [V2]. It was [tính từ]!',
          phrases: ['last weekend', 'two days ago', "didn't + V-bare", 'Did you + V-bare?'],
          sampleEn: 'Last Sunday, I watched a local football match with my classmates. Our team scored twice and won 2-1. It was unforgettable!',
          sampleVi: 'Chủ nhật trước tôi xem trận bóng đá với các bạn cùng lớp. Đội tôi ghi 2 bàn và thắng 2-1. Thật khó quên!'
        }
      },
      {
        id: 'g6',
        code: 'G06',
        unit: 2,
        title: 'Past Continuous Tense',
        titleVi: 'Thì Quá khứ tiếp diễn',
        summary: 'Diễn tả hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc làm nền cho một hành động ngắn khác xen vào (kết hợp Past Simple).',
        formulas: [
          '(+) S + was/were + V-ing',
          '(-) S + was/were + not + V-ing',
          'When + Past Simple, Past Continuous | While + Past Continuous, Past Simple / Past Continuous'
        ],
        signals: ['at 5 p.m. yesterday', 'at this time last week', 'while', 'when (xen vào hành động đang diễn ra)'],
        pitfall: 'Hành động DÀI (đang diễn ra) dùng was/were + V-ing; hành động NGẮN (xen vào) dùng V2/V-ed.',
        examples: [
          { en: 'I was playing football when she called me.', vi: 'Tôi đang chơi bóng đá thì cô ấy gọi cho tôi.' },
          { en: 'While I was listening to music, I heard the doorbell.', vi: 'Trong khi tôi đang nghe nhạc thì nghe tiếng chuông cửa.' },
          { en: 'Were you studying Maths at 5 p.m. yesterday?', vi: 'Lúc 5 giờ chiều qua bạn có đang học Toán không?' },
          { en: 'What was she doing while her mother was making lunch?', vi: 'Cô ấy đang làm gì khi mẹ đang nấu bữa trưa?' }
        ],
        template: {
          pattern: 'At [giờ] yesterday, I was [V-ing]. Suddenly, while I was [V-ing], [sự việc ngắn V2] happened.',
          phrases: ['while + was/were V-ing', 'when + V2/V-ed', 'at 8 p.m. yesterday'],
          sampleEn: 'At 7 p.m. yesterday, I was jogging in the park. While I was running near the lake, it suddenly started to rain.',
          sampleVi: 'Lúc 7 giờ tối qua tôi đang chạy bộ trong công viên. Trong khi chạy gần hồ thì trời bỗng đổ mưa.'
        }
      },
      {
        id: 'g7',
        code: 'G07',
        unit: 3,
        title: 'Order of Adjectives',
        titleVi: 'Trật tự tính từ trước danh từ',
        summary: 'Khi nhiều tính từ đứng trước một danh từ (đặc biệt khi mô tả quần áo, đồ vật Unit 3), sắp xếp theo quy tắc OSASCOMP.',
        formulas: [
          'O (Opinion) → S (Size) → A (Age) → S (Shape) → C (Colour) → O (Origin) → M (Material) → P (Purpose) + Noun',
          'Mẹo nhớ: Ông Sáu Ăn Súp Cua Ở Miền Phú (Ý kiến → Cỡ → Tuổi → Dáng → Màu → Xuất xứ → Chất liệu → Mục đích)'
        ],
        signals: ['a/an + Adj1 + Adj2 + Adj3 + Noun', 'mô tả quần áo: kiểu dáng + màu sắc + chất liệu + tên món đồ'],
        pitfall: 'Tính từ Ý kiến (nice, lovely, comfortable) luôn đứng đầu; tính từ Chất liệu (cotton, leather, wool, denim) luôn đứng sát danh từ (sai: a cotton white shirt → đúng: a white cotton shirt).',
        examples: [
          { en: 'She bought a lovely small red leather handbag.', vi: 'Cô ấy mua một chiếc túi xách da màu đỏ nhỏ xinh.' },
          { en: 'He is wearing an old blue denim jacket.', vi: 'Anh ấy đang mặc một chiếc áo khoác bò màu xanh cũ.' },
          { en: 'I need a comfortable white cotton T-shirt for summer.', vi: 'Tôi cần một chiếc áo phông cotton trắng thoải mái cho mùa hè.' },
          { en: 'They sell cheap Japanese running shoes here.', vi: 'Ở đây họ bán giày chạy bộ Nhật Bản giá rẻ.' }
        ],
        template: {
          pattern: 'I usually wear a/an [Ý kiến] [Cỡ/Tuổi] [Màu] [Chất liệu] [món đồ].',
          phrases: ['a comfortable white cotton T-shirt', 'a smart dark blue suit', 'an old brown leather jacket'],
          sampleEn: 'For school, I prefer wearing a comfortable light blue cotton shirt with dark jeans.',
          sampleVi: 'Đi học tôi thích mặc một chiếc áo sơ mi cotton xanh nhạt thoải mái với quần bò tối màu.'
        }
      },
      {
        id: 'g8',
        code: 'G08',
        unit: 3,
        title: 'Comparison (Comparative, Superlative & as ... as)',
        titleVi: 'So sánh hơn, so sánh nhất & so sánh bằng',
        summary: 'Dạng ngữ pháp trọng tâm của cả trắc nghiệm và viết lại câu (Sentence Transformation) trong đề cuối kỳ ENGL112.',
        formulas: [
          'So sánh hơn: short adj-er / more + long adj + than',
          'So sánh nhất: the + short adj-est / the most + long adj',
          'So sánh bằng: (not) as + adj + as   <=>   B + adj-er/more adj + than + A',
          'Bất quy tắc: good → better → the best | bad → worse → the worst | far → farther/further → the farthest/furthest'
        ],
        signals: ['than', 'the ... in / of', 'as ... as', 'not as/so ... as', 'too / enough'],
        pitfall: 'Không kết hợp "more" với đuôi "-er" (sai: more cheaper → đúng: cheaper). Đừng quên "the" trước so sánh nhất.',
        examples: [
          { en: 'This cotton jacket is cheaper than the leather one.', vi: 'Chiếc áo khoác cotton này rẻ hơn chiếc bằng da.' },
          { en: 'This is the biggest department store in my city.', vi: 'Đây là trung tâm thương mại lớn nhất ở thành phố tôi.' },
          { en: 'Online shopping is not as expensive as going to the mall.', vi: 'Mua sắm trực tuyến không đắt bằng đi trung tâm mua sắm.' },
          { en: 'Silver trainers are more comfortable than high heels.', vi: 'Giày thể thao bạc thoải mái hơn giày cao gót.' }
        ],
        template: {
          pattern: '[A] is (not) as [adj] as [B]  ⟺  [B] is [adj-er / more + adj] than [A].',
          phrases: ['cheaper than', 'more comfortable than', 'the best ... in', 'not as ... as'],
          sampleEn: 'Buying clothes online is cheaper than buying in a boutique, so boutique shops are not as cheap as online stores.',
          sampleVi: 'Mua quần áo online rẻ hơn ở cửa hàng thời trang, nên cửa hàng thời trang không rẻ bằng cửa hàng online.'
        }
      },
      {
        id: 'g9',
        code: 'G09',
        unit: 3,
        title: 'Relative Pronouns (who / which / where)',
        titleVi: 'Đại từ quan hệ (who / which / where)',
        summary: 'Nối hai câu đơn thành một câu phức rõ nghĩa, dùng rất nhiều trong cả trắc nghiệm và viết lại câu đề cuối kỳ.',
        formulas: [
          'who / that → chỉ NGƯỜI (thay cho he/she/they)',
          'which / that → chỉ VẬT, ĐỒ VẬT, SỰ VIỆC (thay cho it/they)',
          'where → chỉ NƠI CHỐN (thay cho there / in that place / at that place)'
        ],
        signals: ['danh từ chỉ người + who', 'danh từ chỉ vật + which', 'danh từ chỉ nơi chốn + where'],
        pitfall: 'Khi dùng "where", KHÔNG giữ lại "there" hoặc giới từ chỉ vị trí ở cuối câu (sai: the shop where I bought shoes there → đúng: the shop where I bought shoes).',
        examples: [
          { en: 'The shop assistant who helped me was very friendly.', vi: 'Nhân viên bán hàng đã giúp tôi rất thân thiện.' },
          { en: 'This is the blue jacket which I bought on sale yesterday.', vi: 'Đây là chiếc áo khoác xanh tôi mua giảm giá hôm qua.' },
          { en: 'That is the changing room where you can try on the dress.', vi: 'Đó là phòng thử đồ nơi bạn có thể mặc thử chiếc váy.' },
          { en: 'I love cafés which serve cheap iced coffee.', vi: 'Tôi thích những quán cà phê bán cà phê đá giá rẻ.' }
        ],
        template: {
          pattern: 'My favourite [người/vật/nơi] is [tên], [who/which/where] [mô tả chi tiết].',
          phrases: ['the person who ...', 'the shop where ...', 'the item which ...'],
          sampleEn: 'My favourite store is a small bookshop near campus where students can find second-hand English books.',
          sampleVi: 'Cửa hàng yêu thích của tôi là một hiệu sách nhỏ gần trường nơi sinh viên có thể tìm sách tiếng Anh cũ.'
        }
      },
      {
        id: 'g10',
        code: 'G10',
        unit: 4,
        title: 'Present Perfect Tense',
        titleVi: 'Thì Hiện tại hoàn thành & đối chiếu Quá khứ đơn',
        summary: 'Diễn tả trải nghiệm (ever/never), hành động vừa xảy ra (just/already/yet) hoặc kéo dài từ quá khứ đến hiện tại (for/since). Là dạng trọng tâm của viết lại câu Past Simple ⟺ Present Perfect.',
        formulas: [
          '(+) S + have/has + V3/V-ed   |   (-) S + haven\'t/hasn\'t + V3/V-ed   |   (?) Have/Has + S + V3/V-ed?',
          'for + khoảng thời gian (for 3 years)   |   since + mốc thời gian (since 2022 / since last Monday)',
          'Chuyển đổi: S + started/began + V-ing + X ago  ⟺  S + have/has + V3 + for X',
          'Chuyển đổi: The last time S + V2 was ... ago  ⟺  S + haven\'t/hasn\'t + V3 + for ...'
        ],
        signals: ['just', 'already', 'yet (cuối câu phủ định/nghi vấn)', 'ever', 'never', 'for', 'since', 'so far', 'recently'],
        pitfall: 'Không dùng Present Perfect với mốc thời gian đã kết thúc hẳn (yesterday, last week, in 2020) — phải dùng Past Simple!',
        examples: [
          { en: 'I have just watched an amazing sci-fi film at the cinema.', vi: 'Tôi vừa xem một bộ phim khoa học viễn tưởng tuyệt vời ở rạp.' },
          { en: "Have you finished your homework yet? – No, I haven't finished it yet.", vi: 'Bạn làm xong bài tập chưa? – Chưa, tôi vẫn chưa làm xong.' },
          { en: 'She has lived in Hanoi since 2021 (for five years).', vi: 'Cô ấy đã sống ở Hà Nội từ năm 2021 (được năm năm).' },
          { en: 'It is the first time I have ever visited a theme park.', vi: 'Đây là lần đầu tiên tôi tới một công viên giải trí.' }
        ],
        template: {
          pattern: 'I have [V3/ed] for [khoảng thời gian] / since [mốc năm]. I have already [việc xong], but I haven\'t [việc chưa xong] yet.',
          phrases: ['just / already / yet', 'have never V3 before', 'for + duration', 'since + point in time'],
          sampleEn: "I have studied English for six years. I have already finished the listening tests, but I haven't tried the final mock exam yet.",
          sampleVi: 'Tôi đã học tiếng Anh được sáu năm. Tôi đã làm xong các đề nghe, nhưng vẫn chưa làm thử đề thi thử cuối kỳ.'
        }
      }
    ],

    vocabGroups: [
      {
        id: 'v1',
        code: 'V01',
        unit: 1,
        title: 'Places in a school',
        titleVi: 'Địa điểm trong trường học',
        summary: 'Tổng hợp từ vựng cốt lõi Unit 1 (Key U1 Ex.1–3) mô tả phòng chức năng và sân thể thao trong trường.',
        template: {
          pattern: 'My favourite place at school/university is the [địa điểm], where I usually [hoạt động].',
          sampleEn: 'My favourite place at university is the library, where I usually borrow textbooks and study quietly before exams.',
          sampleVi: 'Nơi yêu thích của tôi ở trường là thư viện, nơi tôi thường mượn giáo trình và học yên tĩnh trước kỳ thi.'
        },
        items: [
          { id: 'v1-01', term: 'canteen', ipa: '/kænˈtiːn/', pos: 'n', meaningVi: 'căng tin, nhà ăn trường', exampleEn: 'Students have lunch and chat in the canteen.', exampleVi: 'Sinh viên ăn trưa và trò chuyện ở căng tin.' },
          { id: 'v1-02', term: 'library', ipa: '/ˈlaɪbrəri/', pos: 'n', meaningVi: 'thư viện', exampleEn: 'You must be quiet inside the school library.', exampleVi: 'Bạn phải giữ yên lặng trong thư viện trường.' },
          { id: 'v1-03', term: 'science lab', ipa: '/ˈsaɪəns læb/', pos: 'n', meaningVi: 'phòng thí nghiệm khoa học', exampleEn: 'We do chemistry experiments in the science lab.', exampleVi: 'Chúng tôi làm thí nghiệm hóa ở phòng thí nghiệm.' },
          { id: 'v1-04', term: 'art room', ipa: '/ɑːt ruːm/', pos: 'n', meaningVi: 'phòng mỹ thuật', exampleEn: 'Our class is painting posters in the art room.', exampleVi: 'Lớp tôi đang vẽ áp phích trong phòng mỹ thuật.' },
          { id: 'v1-05', term: 'gym', ipa: '/dʒɪm/', pos: 'n', meaningVi: 'nhà tập / phòng thể dục', exampleEn: 'We play indoor basketball in the gym on rainy days.', exampleVi: 'Chúng tôi chơi bóng rổ trong nhà tập vào ngày mưa.' },
          { id: 'v1-06', term: 'hall', ipa: '/hɔːl/', pos: 'n', meaningVi: 'hội trường, sảnh lớn', exampleEn: 'All students meet in the hall on Monday morning.', exampleVi: 'Toàn thể sinh viên tập trung ở hội trường sáng thứ Hai.' },
          { id: 'v1-07', term: 'reception', ipa: '/rɪˈsepʃən/', pos: 'n', meaningVi: 'quầy lễ tân, nơi đón khách', exampleEn: 'Visitors should sign in at reception first.', exampleVi: 'Khách đến trường cần đăng ký tại quầy lễ tân trước.' },
          { id: 'v1-08', term: 'office', ipa: '/ˈɒfɪs/', pos: 'n', meaningVi: 'văn phòng (bộ môn/giáo vụ)', exampleEn: 'Ask the teacher at the department office.', exampleVi: 'Hãy hỏi giảng viên tại văn phòng bộ môn.' },
          { id: 'v1-09', term: 'tennis court', ipa: '/ˈtenɪs kɔːt/', pos: 'n', meaningVi: 'sân quần vợt', exampleEn: 'There is an outdoor tennis court behind the gym.', exampleVi: 'Có một sân quần vợt ngoài trời phía sau nhà tập.' },
          { id: 'v1-10', term: 'football pitch', ipa: '/ˈfʊtbɔːl pɪtʃ/', pos: 'n', meaningVi: 'sân bóng đá (cỏ)', exampleEn: 'The university team trains on the football pitch.', exampleVi: 'Đội tuyển trường tập luyện trên sân bóng đá.' }
        ]
      },
      {
        id: 'v2',
        code: 'V02',
        unit: 1,
        title: 'School collocations',
        titleVi: 'Cụm từ kết hợp về học đường',
        summary: 'Các cặp động từ + danh từ thường gặp trong Unit 1 (Key U1 Ex.4) và đề thi cuối kỳ phần A.',
        template: {
          pattern: 'To [mục tiêu học tập], students should [collocation 1] and [collocation 2] every week.',
          sampleEn: 'To pass the final exam with high marks, students should attend classes regularly and hand homework in on time.',
          sampleVi: 'Để đỗ kỳ thi cuối kỳ với điểm cao, sinh viên nên đi học đầy đủ và nộp bài đúng hạn.'
        },
        items: [
          { id: 'v2-01', term: 'attend classes', ipa: '/əˈtend ˈklɑːsɪz/', pos: 'colloc', meaningVi: 'tham gia đầy đủ các buổi học', exampleEn: 'Students have to attend classes every weekday.', exampleVi: 'Sinh viên phải tham dự lớp học các ngày trong tuần.' },
          { id: 'v2-02', term: 'hand homework in', ipa: '/hænd ˈhəʊmwɜːk ɪn/', pos: 'colloc', meaningVi: 'nộp bài tập về nhà', exampleEn: 'Please hand your homework in before Friday.', exampleVi: 'Vui lòng nộp bài tập về nhà trước thứ Sáu.' },
          { id: 'v2-03', term: 'pass an exam', ipa: '/pɑːs ən ɪɡˈzæm/', pos: 'colloc', meaningVi: 'thi đỗ, vượt qua kỳ thi', exampleEn: 'She worked hard and passed the B1 exam.', exampleVi: 'Cô ấy học chăm chỉ và đã đỗ kỳ thi B1.' },
          { id: 'v2-04', term: 'fail an exam', ipa: '/feɪl ən ɪɡˈzæm/', pos: 'colloc', meaningVi: 'thi trượt kỳ thi', exampleEn: "If you don't revise, you may fail the exam.", exampleVi: 'Nếu bạn không ôn tập, bạn có thể thi trượt.' },
          { id: 'v2-05', term: 'go on a school trip', ipa: '/ɡəʊ ɒn ə skuːl trɪp/', pos: 'colloc', meaningVi: 'đi dã ngoại / tham quan trường', exampleEn: 'Our class is going on a school trip next month.', exampleVi: 'Lớp tôi sẽ đi tham quan vào tháng tới.' },
          { id: 'v2-06', term: 'wear a uniform', ipa: '/weər ə ˈjuːnɪfɔːm/', pos: 'colloc', meaningVi: 'mặc đồng phục', exampleEn: 'High school students in Vietnam wear a uniform.', exampleVi: 'Học sinh trung học ở Việt Nam mặc đồng phục.' },
          { id: 'v2-07', term: 'arrive on time', ipa: '/əˈraɪv ɒn taɪm/', pos: 'colloc', meaningVi: 'đến đúng giờ', exampleEn: 'Always arrive on time for your speaking test.', exampleVi: 'Luôn đến đúng giờ cho bài thi nói.' },
          { id: 'v2-08', term: 'perform in a play', ipa: '/pəˈfɔːm ɪn ə pleɪ/', pos: 'colloc', meaningVi: 'biểu diễn trong vở kịch', exampleEn: 'They will perform in a school play this weekend.', exampleVi: 'Họ sẽ diễn trong vở kịch của trường cuối tuần này.' },
          { id: 'v2-09', term: 'get good grades', ipa: '/ɡet ɡʊd ɡreɪdz/', pos: 'colloc', meaningVi: 'đạt điểm cao', exampleEn: 'He studies regularly to get good grades in English.', exampleVi: 'Anh ấy học đều đặn để đạt điểm tiếng Anh cao.' }
        ]
      },
      {
        id: 'v3',
        code: 'V03',
        unit: 2,
        title: 'Phrasal verbs (with in)',
        titleVi: 'Cụm động từ với "in"',
        summary: 'Trọng tâm Unit 2 (Key U2 Ex.5). Chú ý phân biệt nghĩa cố định vì rất hay xuất hiện trong Reading Part 5 và MCQ phần A.',
        template: {
          pattern: 'When you [tình huống], never [give in]! Instead, try to [join in / believe in yourself].',
          sampleEn: 'When a race gets tough, never give in! Believe in yourself and keep going until the finish line.',
          sampleVi: 'Khi cuộc đua trở nên khó khăn, đừng bao giờ bỏ cuộc! Hãy tin vào bản thân và chạy tới đích.'
        },
        items: [
          { id: 'v3-01', term: 'join in', ipa: '/dʒɔɪn ɪn/', pos: 'phr v', meaningVi: 'tham gia vào (trò chơi, hoạt động)', exampleEn: 'Why don’t you join in the volleyball game with us?', exampleVi: 'Sao bạn không tham gia trận bóng chuyền cùng bọn mình?' },
          { id: 'v3-02', term: 'believe in', ipa: '/bɪˈliːv ɪn/', pos: 'phr v', meaningVi: 'tin tưởng vào (ai / khả năng)', exampleEn: 'Good coaches always believe in their players.', exampleVi: 'Huấn luyện viên giỏi luôn tin tưởng các cầu thủ.' },
          { id: 'v3-03', term: 'stay in', ipa: '/steɪ ɪn/', pos: 'phr v', meaningVi: 'ở nhà, không đi ra ngoài', exampleEn: 'It rained heavily, so we decided to stay in.', exampleVi: 'Trời mưa to nên chúng tôi quyết định ở nhà.' },
          { id: 'v3-04', term: 'get in', ipa: '/ɡet ɪn/', pos: 'phr v', meaningVi: 'vào được / được nhận vào đội', exampleEn: 'She practised daily to get in the school team.', exampleVi: 'Cô ấy tập hàng ngày để được vào đội tuyển trường.' },
          { id: 'v3-05', term: 'hand in', ipa: '/hænd ɪn/', pos: 'phr v', meaningVi: 'nộp bài / giao nộp', exampleEn: 'Remember to hand in your essay on Monday.', exampleVi: 'Nhớ nộp bài luận vào thứ Hai nhé.' },
          { id: 'v3-06', term: 'give in', ipa: '/ɡɪv ɪn/', pos: 'phr v', meaningVi: 'bỏ cuộc, đầu hàng, nhượng bộ', exampleEn: 'The match was hard, but they refused to give in.', exampleVi: 'Trận đấu rất khó nhưng họ từ chối bỏ cuộc.' },
          { id: 'v3-07', term: 'fill in', ipa: '/fɪl ɪn/', pos: 'phr v', meaningVi: 'điền vào (biểu mẫu, chỗ trống)', exampleEn: 'Please fill in this registration form carefully.', exampleVi: 'Vui lòng điền kỹ vào mẫu đăng ký này.' },
          { id: 'v3-08', term: 'check in', ipa: '/tʃek ɪn/', pos: 'phr v', meaningVi: 'làm thủ tục nhận phòng / lên máy bay', exampleEn: 'We checked in at the hotel two hours early.', exampleVi: 'Chúng tôi làm thủ tục nhận phòng sớm hai tiếng.' }
        ]
      },
      {
        id: 'v4',
        code: 'V04',
        unit: 2,
        title: 'Sports collocations',
        titleVi: 'Cụm từ thể thao & thi đấu',
        summary: 'Phân biệt chính xác DO / GO / PLAY (Key U2 Ex.1), địa điểm thi đấu (court/pitch/track/ring) và cặp từ thắng/thua (beat/defeat/win).',
        template: {
          pattern: 'I [do/go/play] [môn thể thao] at the [sân/địa điểm] to stay fit and [lợi ích].',
          sampleEn: 'I play volleyball on the court twice a week. Even when we lose, we respect our opponents and never stop improving.',
          sampleVi: 'Tôi chơi bóng chuyền trên sân hai lần một tuần. Dù thua, chúng tôi vẫn tôn trọng đối thủ và luôn cố gắng.'
        },
        items: [
          { id: 'v4-01', term: 'do gymnastics / athletics', ipa: '/duː dʒɪmˈnæstɪks/', pos: 'colloc', meaningVi: 'tập thể dục dụng cụ / điền kinh', exampleEn: 'She does athletics at the stadium every morning.', exampleVi: 'Cô ấy tập điền kinh ở sân vận động mỗi sáng.' },
          { id: 'v4-02', term: 'go cycling / swimming', ipa: '/ɡəʊ ˈsaɪklɪŋ/', pos: 'colloc', meaningVi: 'đi đạp xe / đi bơi (đuôi -ing)', exampleEn: 'On Sundays, we often go cycling around West Lake.', exampleVi: 'Vào Chủ nhật chúng tôi hay đạp xe quanh Hồ Tây.' },
          { id: 'v4-03', term: 'play volleyball / basketball', ipa: '/pleɪ ˈvɒlibɔːl/', pos: 'colloc', meaningVi: 'chơi bóng chuyền / bóng rổ (có bóng)', exampleEn: 'They play basketball after classes.', exampleVi: 'Họ chơi bóng rổ sau giờ học.' },
          { id: 'v4-04', term: 'beat an opponent', ipa: '/biːt ən əˈpəʊnənt/', pos: 'colloc', meaningVi: 'đánh bại đối thủ', exampleEn: 'Our team beat the champion in the final match.', exampleVi: 'Đội tôi đã đánh bại nhà vô địch trong trận chung kết.' },
          { id: 'v4-05', term: 'defeat a team', ipa: '/dɪˈfiːt ə tiːm/', pos: 'colloc', meaningVi: 'chiến thắng / hạ gục một đội', exampleEn: 'They defeated the visiting team 3–0.', exampleVi: 'Họ đánh bại đội khách với tỷ số 3–0.' },
          { id: 'v4-06', term: 'break a record', ipa: '/breɪk ə ˈrekɔːd/', pos: 'colloc', meaningVi: 'phá kỷ lục', exampleEn: 'The young swimmer broke the national record.', exampleVi: 'Vận động viên bơi trẻ đã phá kỷ lục quốc gia.' },
          { id: 'v4-07', term: 'win a competition', ipa: '/wɪn ə ˌkɒmpəˈtɪʃən/', pos: 'colloc', meaningVi: 'giành chiến thắng giải đấu', exampleEn: 'If you train hard, you may win the competition.', exampleVi: 'Nếu tập chăm chỉ, bạn có thể thắng giải đấu.' },
          { id: 'v4-08', term: 'respect the rules', ipa: '/rɪˈspekt ðə ruːlz/', pos: 'colloc', meaningVi: 'tôn trọng luật thi đấu', exampleEn: 'All players have to respect the rules and referee.', exampleVi: 'Mọi cầu thủ phải tôn trọng luật chơi và trọng tài.' },
          { id: 'v4-09', term: 'competitive / competitor', ipa: '/kəmˈpetətɪv/', pos: 'adj / n', meaningVi: 'mang tính cạnh tranh / thí sinh', exampleEn: 'Over 200 competitors joined this competitive race.', exampleVi: 'Hơn 200 thí sinh tham gia cuộc đua đầy cạnh tranh này.' },
          { id: 'v4-10', term: 'track / ring', ipa: '/træk/ · /rɪŋ/', pos: 'n', meaningVi: 'đường chạy (điền kinh) / võ đài (boxing)', exampleEn: 'Runners train on the track; boxers fight in a ring.', exampleVi: 'Người chạy tập trên đường chạy; võ sĩ đấu trên võ đài.' }
        ]
      },
      {
        id: 'v5',
        code: 'V05',
        unit: 3,
        title: 'Clothes',
        titleVi: 'Trang phục, chất liệu & họa tiết',
        summary: 'Từ vựng trọng tâm Unit 3 (Compact PET) phục vụ cả đọc hiểu, nghe chọn tranh và bài nói thẻ Clothes & Shopping.',
        template: {
          pattern: 'When I go to [dịp], I prefer [casual/smart] clothes such as a [họa tiết] [chất liệu] [món đồ].',
          sampleEn: 'At weekends, I prefer casual clothes such as a plain cotton T-shirt and loose denim jeans.',
          sampleVi: 'Cuối tuần tôi thích đồ thoải mái như áo phông cotton trơn và quần bò ống rộng.'
        },
        items: [
          { id: 'v5-01', term: 'casual', ipa: '/ˈkæʒuəl/', pos: 'adj', meaningVi: 'thoải mái, thường ngày', exampleEn: 'I wear casual clothes at the weekend.', exampleVi: 'Tôi mặc đồ thường ngày vào cuối tuần.' },
          { id: 'v5-02', term: 'smart', ipa: '/smɑːt/', pos: 'adj', meaningVi: 'lịch sự, chỉnh tề', exampleEn: 'You should wear a smart shirt for the interview.', exampleVi: 'Bạn nên mặc áo sơ mi lịch sự khi phỏng vấn.' },
          { id: 'v5-03', term: 'cotton', ipa: '/ˈkɒtən/', pos: 'n / adj', meaningVi: 'vải bông, cotton', exampleEn: 'A white cotton shirt keeps you cool in summer.', exampleVi: 'Áo sơ mi cotton trắng giúp bạn mát mẻ mùa hè.' },
          { id: 'v5-04', term: 'wool', ipa: '/wʊl/', pos: 'n / adj', meaningVi: 'len', exampleEn: 'He bought a warm grey wool jumper for winter.', exampleVi: 'Anh ấy mua một chiếc áo len xám ấm cho mùa đông.' },
          { id: 'v5-05', term: 'leather', ipa: '/ˈleðə/', pos: 'n / adj', meaningVi: 'da (chất liệu)', exampleEn: 'These brown leather boots are very durable.', exampleVi: 'Đôi bốt da nâu này rất bền.' },
          { id: 'v5-06', term: 'denim', ipa: '/ˈdenɪm/', pos: 'n / adj', meaningVi: 'vải bò / jeans', exampleEn: 'Denim jackets never go out of fashion.', exampleVi: 'Áo khoác vải bò không bao giờ lỗi mốt.' },
          { id: 'v5-07', term: 'striped', ipa: '/straɪpt/', pos: 'adj', meaningVi: 'có sọc kẻ', exampleEn: 'She chose a blue and white striped top.', exampleVi: 'Cô ấy chọn một chiếc áo kẻ sọc xanh trắng.' },
          { id: 'v5-08', term: 'checked', ipa: '/tʃekt/', pos: 'adj', meaningVi: 'kẻ ca-rô', exampleEn: 'He wore a red checked shirt over a T-shirt.', exampleVi: 'Anh ấy khoác áo sơ mi kẻ ca-rô đỏ bên ngoài áo phông.' },
          { id: 'v5-09', term: 'loose / baggy', ipa: '/luːs/ · /ˈbæɡi/', pos: 'adj', meaningVi: 'rộng rãi, thùng thình', exampleEn: 'Loose trousers are comfortable in hot weather.', exampleVi: 'Quần ống rộng rất dễ chịu trong thời tiết nóng.' },
          { id: 'v5-10', term: 'tight / sleeve', ipa: '/taɪt/ · /sliːv/', pos: 'adj / n', meaningVi: 'chật, bó sát / tay áo', exampleEn: 'The sleeves are too tight around my arms.', exampleVi: 'Phần tay áo hơi chật quanh cánh tay tôi.' }
        ]
      },
      {
        id: 'v6',
        code: 'V06',
        unit: 3,
        title: 'Shopping',
        titleVi: 'Mua sắm & giao dịch cửa hàng',
        summary: 'Lưu ý bộ 3 động từ rất hay bẫy trong đề thi: FIT (vừa kích cỡ), SUIT (hợp với bạn), MATCH (phối hợp màu/kiểu giữa 2 món).',
        template: {
          pattern: 'Excuse me, can I [try on] this [món đồ] in the [changing room]? Does it [fit/suit] me?',
          sampleEn: 'This shirt fits me well and matches my black trousers, so I will pay by card and keep the receipt.',
          sampleVi: 'Chiếc áo này vừa vặn và hợp với quần đen của tôi, nên tôi sẽ trả bằng thẻ và giữ hóa đơn.'
        },
        items: [
          { id: 'v6-01', term: 'department store', ipa: '/dɪˈpɑːtmənt stɔː/', pos: 'n', meaningVi: 'cửa hàng bách hóa lớn', exampleEn: 'You can find clothes and gifts in a department store.', exampleVi: 'Bạn có thể tìm quần áo và quà tặng ở bách hóa lớn.' },
          { id: 'v6-02', term: 'changing room', ipa: '/ˈtʃeɪndʒɪŋ ruːm/', pos: 'n', meaningVi: 'phòng thử đồ', exampleEn: 'The changing rooms are at the back of the shop.', exampleVi: 'Phòng thử đồ nằm ở phía cuối cửa hàng.' },
          { id: 'v6-03', term: 'try on', ipa: '/traɪ ɒn/', pos: 'phr v', meaningVi: 'mặc thử / đi thử đồ', exampleEn: 'May I try on this jacket in size M?', exampleVi: 'Tôi có thể mặc thử chiếc áo khoác cỡ M này không?' },
          { id: 'v6-04', term: 'fit', ipa: '/fɪt/', pos: 'v', meaningVi: 'vừa vặn (về kích cỡ, số đo)', exampleEn: 'These trainers don’t fit me — they are too small.', exampleVi: 'Đôi giày này không vừa chân tôi — bị chật quá.' },
          { id: 'v6-05', term: 'suit', ipa: '/suːt/', pos: 'v', meaningVi: 'hợp với ai (màu sắc, phong cách)', exampleEn: 'That green colour really suits you!', exampleVi: 'Màu xanh lá đó trông rất hợp với bạn!' },
          { id: 'v6-06', term: 'match', ipa: '/mætʃ/', pos: 'v', meaningVi: 'hợp tông / ăn nhập giữa 2 món đồ', exampleEn: 'Her handbag matches her new red shoes.', exampleVi: 'Túi xách của cô ấy rất ăn nhập với đôi giày đỏ mới.' },
          { id: 'v6-07', term: 'receipt', ipa: '/rɪˈsiːt/', pos: 'n', meaningVi: 'hóa đơn thanh toán (âm /p/ câm)', exampleEn: 'Keep the receipt if you want to exchange it.', exampleVi: 'Hãy giữ hóa đơn nếu bạn muốn đổi lại món đồ.' },
          { id: 'v6-08', term: 'refund', ipa: '/ˈriːfʌnd/', pos: 'n', meaningVi: 'khoản tiền hoàn lại', exampleEn: 'The shop gave me a full refund for the torn shirt.', exampleVi: 'Cửa hàng hoàn đủ tiền cho chiếc áo bị rách.' },
          { id: 'v6-09', term: 'discount / bargain', ipa: '/ˈdɪskaʊnt/ · /ˈbɑːɡən/', pos: 'n', meaningVi: 'giảm giá / món hời giá tốt', exampleEn: 'I got a 30% discount — it was a real bargain!', exampleVi: 'Tôi được giảm 30% — đúng là một món hời!' },
          { id: 'v6-10', term: 'afford / on sale', ipa: '/əˈfɔːd/ · /ɒn seɪl/', pos: 'v / phr', meaningVi: 'đủ tiền chi trả / đang giảm giá', exampleEn: "I couldn't afford it before, but now it is on sale.", exampleVi: 'Trước đây tôi không đủ tiền mua, giờ nó đang giảm giá.' }
        ]
      },
      {
        id: 'v7',
        code: 'V07',
        unit: 4,
        title: 'Word-building',
        titleVi: 'Cấu tạo từ (Động từ · Tính từ · Danh từ)',
        summary: 'Trọng tâm Unit 4 (Compact PET). Nhận diện nhanh hậu tố để chọn đúng từ loại trong trắc nghiệm và Reading Part 5 (-ment, -tion, -ing, -ed, -er).',
        template: {
          pattern: 'It is an [Adj-ing] activity because it brings [Noun] and helps students [Verb].',
          sampleEn: 'Watching a comedy is an amusing activity that brings great entertainment and helps students relax after exams.',
          sampleVi: 'Xem phim hài là hoạt động thú vị mang lại sự giải trí và giúp sinh viên thư giãn sau kỳ thi.'
        },
        items: [
          { id: 'v7-01', term: 'amuse / amusing / amusement', ipa: '/əˈmjuːz/', pos: 'v / adj / n', meaningVi: 'làm vui / gây cười / sự giải trí', exampleEn: 'The cartoon was so amusing that everyone laughed.', exampleVi: 'Bộ phim hoạt hình vui tới mức ai cũng cười.' },
          { id: 'v7-02', term: 'excite / exciting / excitement', ipa: '/ɪkˈsaɪt/', pos: 'v / adj / n', meaningVi: 'kích thích / hào hứng / sự phấn khích', exampleEn: 'The theme park offers many exciting rides.', exampleVi: 'Công viên giải trí có nhiều trò chơi đầy phấn khích.' },
          { id: 'v7-03', term: 'relax / relaxing / relaxation', ipa: '/rɪˈlæks/', pos: 'v / adj / n', meaningVi: 'thư giãn / dễ chịu / sự thư giãn', exampleEn: 'Listening to soft music is very relaxing.', exampleVi: 'Nghe nhạc nhẹ rất thư giãn.' },
          { id: 'v7-04', term: 'entertain / entertaining / entertainment', ipa: '/ˌentəˈteɪn/', pos: 'v / adj / n', meaningVi: 'giải trí / hấp dẫn / ngành giải trí', exampleEn: 'Streaming platforms provide cheap entertainment.', exampleVi: 'Nền tảng trực tuyến cung cấp giải trí giá rẻ.' },
          { id: 'v7-05', term: 'perform / performance / performer', ipa: '/pəˈfɔːm/', pos: 'v / n / n', meaningVi: 'biểu diễn / màn trình diễn / nghệ sĩ', exampleEn: 'Her live performance impressed the whole audience.', exampleVi: 'Màn trình diễn trực tiếp của cô ấy gây ấn tượng cả khán phòng.' },
          { id: 'v7-06', term: 'act / actor / action', ipa: '/ækt/', pos: 'v / n / n', meaningVi: 'diễn xuất / diễn viên / hành động', exampleEn: 'He prefers action films with famous actors.', exampleVi: 'Anh ấy thích phim hành động có diễn viên nổi tiếng.' },
          { id: 'v7-07', term: 'compete / competition / competitive', ipa: '/kəmˈpiːt/', pos: 'v / n / adj', meaningVi: 'cạnh tranh / cuộc thi / có tính cạnh tranh', exampleEn: 'They entered a national singing competition.', exampleVi: 'Họ tham gia cuộc thi hát toàn quốc.' },
          { id: 'v7-08', term: 'impress / impressive / impression', ipa: '/ɪmˈpres/', pos: 'v / adj / n', meaningVi: 'gây ấn tượng / ấn tượng (adj) / ấn tượng (n)', exampleEn: 'The film made a strong impression on me.', exampleVi: 'Bộ phim để lại ấn tượng mạnh với tôi.' },
          { id: 'v7-09', term: 'enjoy / enjoyable / enjoyment', ipa: '/ɪnˈdʒɔɪ/', pos: 'v / adj / n', meaningVi: 'tận hưởng / thú vị / niềm vui', exampleEn: 'We had an enjoyable evening at the cinema.', exampleVi: 'Chúng tôi có buổi tối thú vị tại rạp chiếu phim.' }
        ]
      },
      {
        id: 'v8',
        code: 'V08',
        unit: 4,
        title: 'Adjectives of personal feelings',
        titleVi: 'Tính từ chỉ cảm xúc cá nhân & giới từ đi kèm',
        summary: 'Mẹo làm bài: đuôi -ED mô tả CẢM XÚC của người; đuôi -ING mô tả BẢN CHẤT của sự vật/bộ phim. Ghi nhớ luôn giới từ đi kèm sau tính từ.',
        template: {
          pattern: 'I felt [tính từ -ed + giới từ] [đối tượng/sự việc] because it was so [tính từ -ing].',
          sampleEn: 'I felt really excited about the new sci-fi movie because the trailer was gripping and the ending was amazing.',
          sampleVi: 'Tôi thấy rất hào hứng về bộ phim viễn tưởng mới vì trailer rất cuốn hút và cái kết tuyệt vời.'
        },
        items: [
          { id: 'v8-01', term: 'excited about', ipa: '/ɪkˈsaɪtɪd əˈbaʊt/', pos: 'adj + prep', meaningVi: 'hào hứng, phấn khởi về', exampleEn: 'We are excited about the upcoming concert.', exampleVi: 'Chúng tôi rất hào hứng về buổi hòa nhạc sắp tới.' },
          { id: 'v8-02', term: 'interested in', ipa: '/ˈɪntrəstɪd ɪn/', pos: 'adj + prep', meaningVi: 'quan tâm, thích thú về', exampleEn: 'She is interested in historical documentaries.', exampleVi: 'Cô ấy thích các bộ phim tài liệu lịch sử.' },
          { id: 'v8-03', term: 'bored with', ipa: '/bɔːd wɪð/', pos: 'adj + prep', meaningVi: 'chán ngán với', exampleEn: 'I got bored with that slow TV show quickly.', exampleVi: 'Tôi nhanh chóng chán chương trình TV chậm chạp đó.' },
          { id: 'v8-04', term: 'frightened of', ipa: '/ˈfraɪtənd əv/', pos: 'adj + prep', meaningVi: 'sợ hãi điều gì', exampleEn: 'My little brother is frightened of horror films.', exampleVi: 'Em trai tôi rất sợ phim kinh dị.' },
          { id: 'v8-05', term: 'disappointed with', ipa: '/ˌdɪsəˈpɔɪntɪd wɪð/', pos: 'adj + prep', meaningVi: 'thất vọng với / về', exampleEn: 'Fans were disappointed with the ending of the movie.', exampleVi: 'Khán giả thất vọng với cái kết của bộ phim.' },
          { id: 'v8-06', term: 'proud of', ipa: '/praʊd əv/', pos: 'adj + prep', meaningVi: 'tự hào về', exampleEn: 'Her parents are proud of her stage performance.', exampleVi: 'Bố mẹ cô ấy tự hào về màn trình diễn của cô.' },
          { id: 'v8-07', term: 'nervous about', ipa: '/ˈnɜːvəs əˈbaʊt/', pos: 'adj + prep', meaningVi: 'lo lắng, hồi hộp về', exampleEn: 'I always feel nervous about speaking exams.', exampleVi: 'Tôi luôn thấy hồi hộp trước kỳ thi nói.' },
          { id: 'v8-08', term: 'annoyed with', ipa: '/əˈnɔɪd wɪð/', pos: 'adj + prep', meaningVi: 'bực bội với (ai)', exampleEn: 'He was annoyed with people talking in the cinema.', exampleVi: 'Anh ấy bực mình vì người nói chuyện trong rạp.' },
          { id: 'v8-09', term: 'amazed at', ipa: '/əˈmeɪzd æt/', pos: 'adj + prep', meaningVi: 'kinh ngạc, ngỡ ngàng trước', exampleEn: 'We were amazed at the special effects in the film.', exampleVi: 'Chúng tôi kinh ngạc trước kỹ xảo trong phim.' },
          { id: 'v8-10', term: 'hilarious / gripping', ipa: '/hɪˈleəriəs/ · /ˈɡrɪpɪŋ/', pos: 'adj', meaningVi: 'cực kỳ hài hước / vô cùng cuốn hút', exampleEn: 'The comedy was hilarious and the thriller was gripping.', exampleVi: 'Phim hài thì cực vui còn phim trinh thám rất lôi cuốn.' }
        ]
      }
    ],

    quizzes: [
      /* ===== Unit 1 (8 câu) ===== */
      {
        id: 'q1-01', unit: 1, category: 'grammar', topicRef: 'G01',
        prompt: 'Every morning, my roommate _____ up at 6:30 and walks to the campus.',
        options: ['get', 'gets', 'is getting', 'got'],
        answer: 1,
        explanationVi: 'Dấu hiệu "Every morning" chỉ thói quen lặp lại → dùng Hiện tại đơn; chủ ngữ ngôi thứ 3 số ít "my roommate" nên thêm -s → "gets".'
      },
      {
        id: 'q1-02', unit: 1, category: 'grammar', topicRef: 'G02',
        prompt: 'Quiet, please! The students _____ their listening test right now.',
        options: ['take', 'takes', 'are taking', 'took'],
        answer: 2,
        explanationVi: 'Có mệnh lệnh "Quiet, please!" và "right now" → hành động đang diễn ra tại lúc nói, dùng Hiện tại tiếp diễn: "are taking".'
      },
      {
        id: 'q1-03', unit: 1, category: 'grammar', topicRef: 'G03',
        prompt: "I don't mind _____ up early, as long as I have enough coffee.",
        options: ['get', 'getting', 'to get', 'got'],
        answer: 1,
        explanationVi: 'Cấu trúc cố định "don\'t mind + V-ing" (không ngại làm gì); động từ get gấp đôi "t" → "getting".'
      },
      {
        id: 'q1-04', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: 'I had a great time at the party _____ I did not know many people there.',
        options: ['because', 'so', 'although', 'despite'],
        answer: 2,
        explanationVi: 'Hai vế tương phản đều là mệnh đề đầy đủ (S + V) nên dùng "although". "Despite" chỉ đi với danh từ/V-ing.'
      },
      {
        id: 'q1-05', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: 'I brought my umbrella with me, _____ I did not get wet in the rain.',
        options: ['so', 'but', 'because', 'or'],
        answer: 0,
        explanationVi: 'Vế sau là kết quả của việc mang ô → dùng "so" (vì vậy).'
      },
      {
        id: 'q1-06', unit: 1, category: 'vocab', topicRef: 'V01',
        prompt: 'We do all our physics and chemistry experiments in the _____.',
        options: ['canteen', 'reception', 'science lab', 'art room'],
        answer: 2,
        explanationVi: 'Làm thí nghiệm lý/hóa (experiments) diễn ra ở "science lab" (phòng thí nghiệm khoa học).'
      },
      {
        id: 'q1-07', unit: 1, category: 'vocab', topicRef: 'V02',
        prompt: 'Remember to _____ your homework in before 5 p.m. on Friday.',
        options: ['attend', 'hand', 'pass', 'arrive'],
        answer: 1,
        explanationVi: 'Cụm từ học đường "hand homework in" mang nghĩa nộp bài tập về nhà.'
      },
      {
        id: 'q1-08', unit: 1, category: 'vocab', topicRef: 'V02',
        prompt: 'You need to _____ classes regularly if you want to understand the lessons well.',
        options: ['perform', 'wear', 'fail', 'attend'],
        answer: 3,
        explanationVi: 'Cụm collocation chuẩn là "attend classes" (đi học / tham gia buổi học).'
      },

      /* ===== Unit 2 (8 câu) ===== */
      {
        id: 'q2-01', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: 'Last weekend, my friends and I _____ to the beach by bus.',
        options: ['go', 'went', 'were going', 'have gone'],
        answer: 1,
        explanationVi: 'Mốc thời gian đã kết thúc "Last weekend" → dùng Quá khứ đơn của "go" là "went".'
      },
      {
        id: 'q2-02', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: 'Why _____ you come to the football practice yesterday?',
        options: ["didn't", "weren't", "don't", "haven't"],
        answer: 0,
        explanationVi: 'Động từ thường "come" ở thì Quá khứ đơn (yesterday) cần mượn trợ động từ "didn\'t".'
      },
      {
        id: 'q2-03', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'I _____ football when my mum suddenly called me.',
        options: ['played', 'am playing', 'was playing', 'play'],
        answer: 2,
        explanationVi: 'Hành động dài đang diễn ra (chơi bóng) bị hành động ngắn xen vào (mẹ gọi) → dùng Quá khứ tiếp diễn "was playing".'
      },
      {
        id: 'q2-04', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'While I was listening to music, I _____ the doorbell ring.',
        options: ['hear', 'heard', 'was hearing', 'am hearing'],
        answer: 1,
        explanationVi: 'Vế sau là hành động ngắn xen vào khi đang nghe nhạc → dùng Quá khứ đơn "heard".'
      },
      {
        id: 'q2-05', unit: 2, category: 'vocab', topicRef: 'V03',
        prompt: 'The race was exhausting, but our runner refused to _____.',
        options: ['fill in', 'check in', 'stay in', 'give in'],
        answer: 3,
        explanationVi: '"give in" nghĩa là bỏ cuộc / đầu hàng. Câu nhấn mạnh vận động viên không chịu bỏ cuộc.'
      },
      {
        id: 'q2-06', unit: 2, category: 'vocab', topicRef: 'V03',
        prompt: 'Would you like to _____ in our badminton game after class?',
        options: ['join', 'hand', 'believe', 'stay'],
        answer: 0,
        explanationVi: '"join in" nghĩa là tham gia vào một trò chơi hoặc hoạt động cùng người khác.'
      },
      {
        id: 'q2-07', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'My sister _____ athletics and goes swimming twice a week.',
        options: ['plays', 'goes', 'does', 'wins'],
        answer: 2,
        explanationVi: 'Athletics/gymnastics đi với động từ "do" → "does athletics".'
      },
      {
        id: 'q2-08', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'Our university team _____ the defending champion 2–1 in the final.',
        options: ['won', 'beat', 'broke', 'earned'],
        answer: 1,
        explanationVi: 'Sau "win" là giải thưởng/cuộc thi (win a match); sau "beat" là ĐỐI THỦ/ĐỘI khác (beat the champion).'
      },

      /* ===== Unit 3 (8 câu) ===== */
      {
        id: 'q3-01', unit: 3, category: 'grammar', topicRef: 'G07',
        prompt: 'She bought a _____ jacket at the weekend market.',
        options: ['leather nice brown', 'brown nice leather', 'nice brown leather', 'nice leather brown'],
        answer: 2,
        explanationVi: 'Theo OSASCOMP: Opinion (nice) → Colour (brown) → Material (leather) + Noun → "nice brown leather".'
      },
      {
        id: 'q3-02', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'Online stores are usually _____ than small shops in the city centre.',
        options: ['cheap', 'cheaper', 'more cheap', 'the cheapest'],
        answer: 1,
        explanationVi: 'So sánh hơn giữa hai đối tượng có "than"; tính từ ngắn "cheap" thêm "-er" → "cheaper".'
      },
      {
        id: 'q3-03', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'This wool sweater is not as _____ as the cotton hoodie.',
        options: ['comfortable', 'more comfortable', 'most comfortable', 'comfortably'],
        answer: 0,
        explanationVi: 'Cấu trúc so sánh bằng "(not) as + tính từ nguyên mẫu + as" → "comfortable".'
      },
      {
        id: 'q3-04', unit: 3, category: 'grammar', topicRef: 'G09',
        prompt: 'That is the boutique _____ I bought my blue graduation shirt.',
        options: ['who', 'which', 'where', 'whose'],
        answer: 2,
        explanationVi: 'Danh từ "the boutique" là nơi chốn và phía sau là mệnh đề đủ nghĩa (I bought...) → dùng "where".'
      },
      {
        id: 'q3-05', unit: 3, category: 'grammar', topicRef: 'G09',
        prompt: 'The shop assistant _____ helped us find the right size was very polite.',
        options: ['which', 'where', 'when', 'who'],
        answer: 3,
        explanationVi: '"The shop assistant" chỉ người → dùng đại từ quan hệ "who".'
      },
      {
        id: 'q3-06', unit: 3, category: 'vocab', topicRef: 'V05',
        prompt: 'You need to wear _____ clothes, such as a shirt and trousers, for the job interview.',
        options: ['baggy', 'smart', 'striped', 'loose'],
        answer: 1,
        explanationVi: '"smart clothes" nghĩa là trang phục lịch sự, chỉnh tề phù hợp phỏng vấn.'
      },
      {
        id: 'q3-07', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'Those trainers are lovely, but they do not _____ me — I need a bigger size.',
        options: ['suit', 'match', 'fit', 'afford'],
        answer: 2,
        explanationVi: 'Nói về kích cỡ vừa hay chật/rộng dùng "fit" (vừa số đo).'
      },
      {
        id: 'q3-08', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'Always keep your _____ in case you want to return the item for a refund.',
        options: ['receipt', 'discount', 'bargain', 'size'],
        answer: 0,
        explanationVi: 'Cần giữ hóa đơn ("receipt") mới đổi trả hoặc nhận hoàn tiền được.'
      },

      /* ===== Unit 4 (8 câu) ===== */
      {
        id: 'q4-01', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: "I haven't seen that new adventure film _____.",
        options: ['just', 'already', 'yet', 'ever'],
        answer: 2,
        explanationVi: 'Câu phủ định ở thì Hiện tại hoàn thành với từ đặt cuối câu dùng "yet" (vẫn chưa).'
      },
      {
        id: 'q4-02', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'My cousin has played the guitar _____ he was ten years old.',
        options: ['for', 'since', 'ago', 'last'],
        answer: 1,
        explanationVi: 'Phía sau là một mốc thời gian bắt đầu (mệnh đề "he was ten years old") → dùng "since".'
      },
      {
        id: 'q4-03', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'We have lived near the cinema _____ more than three years.',
        options: ['since', 'during', 'for', 'yet'],
        answer: 2,
        explanationVi: 'Khoảng thời gian "more than three years" → dùng "for".'
      },
      {
        id: 'q4-04', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'Last night, we _____ to the music festival in the park.',
        options: ['have gone', 'went', 'have been', 'go'],
        answer: 1,
        explanationVi: 'Có mốc quá khứ xác định đã chấm dứt "Last night" → BẮT BUỘC dùng Quá khứ đơn "went".'
      },
      {
        id: 'q4-05', unit: 4, category: 'vocab', topicRef: 'V07',
        prompt: 'The circus show provided two hours of non-stop _____ for the children.',
        options: ['entertain', 'entertaining', 'entertained', 'entertainment'],
        answer: 3,
        explanationVi: 'Sau cụm tính từ "non-stop" cần một danh từ → "entertainment" (sự giải trí).'
      },
      {
        id: 'q4-06', unit: 4, category: 'vocab', topicRef: 'V07',
        prompt: 'Everyone clapped loudly after the singer’s amazing live _____.',
        options: ['perform', 'performance', 'performer', 'performing'],
        answer: 1,
        explanationVi: 'Cần danh từ chỉ màn biểu diễn sau "amazing live" → "performance".'
      },
      {
        id: 'q4-07', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'My younger sister is really frightened _____ horror movies.',
        options: ['about', 'with', 'in', 'of'],
        answer: 3,
        explanationVi: 'Cụm tính từ cảm xúc chuẩn: "frightened of something" (sợ hãi điều gì).'
      },
      {
        id: 'q4-08', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'The audience felt _____ with the ending because it was too predictable.',
        options: ['disappointed', 'disappointing', 'disappoint', 'disappointment'],
        answer: 0,
        explanationVi: 'Mô tả CẢM XÚC của người (the audience felt...) → dùng tính từ đuôi -ed: "disappointed with".'
      },

      /* ===== Unit 1 mở rộng (q1-09..q1-25) ===== */
      {
        id: 'q1-09', unit: 1, category: 'grammar', topicRef: 'G01',
        prompt: 'She _____ late for her morning lecture.',
        options: ['is never', 'never is', 'does never', 'never does'],
        answer: 0,
        explanationVi: 'Trạng từ tần suất "never" đứng SAU động từ to be ("is never").'
      },
      {
        id: 'q1-10', unit: 1, category: 'grammar', topicRef: 'G02',
        prompt: 'Please be quiet! The students _____ their midterm listening test.',
        options: ['take', 'are taking', 'took', 'have taken'],
        answer: 1,
        explanationVi: 'Dấu hiệu mệnh lệnh "Please be quiet!" chỉ hành động đang diễn ra ngay lúc nói → dùng "are taking".'
      },
      {
        id: 'q1-11', unit: 1, category: 'grammar', topicRef: 'G02',
        prompt: 'I _____ what the lecturer is explaining about relative clauses.',
        options: ['am understanding', 'understand', 'am understood', 'understanding'],
        answer: 1,
        explanationVi: '"understand" là động từ chỉ nhận thức (stative verb), không dùng ở thì tiếp diễn.'
      },
      {
        id: 'q1-12', unit: 1, category: 'grammar', topicRef: 'G01',
        prompt: 'How often _____ your brother go to the campus gym?',
        options: ['do', 'is', 'does', 'are'],
        answer: 2,
        explanationVi: 'Chủ ngữ số ít "your brother" + động từ thường "go" ở Hiện tại đơn → mượn trợ động từ "does".'
      },
      {
        id: 'q1-13', unit: 1, category: 'grammar', topicRef: 'G03',
        prompt: "I don't mind _____ early if I have an important exam.",
        options: ['get up', 'to get up', 'getting up', 'got up'],
        answer: 2,
        explanationVi: 'Cấu trúc cố định: "don\'t mind + V-ing" (không ngại làm gì).'
      },
      {
        id: 'q1-14', unit: 1, category: 'grammar', topicRef: 'G03',
        prompt: 'Lan is really keen on _____ watercolour portraits in her free time.',
        options: ['paint', 'painting', 'to paint', 'painted'],
        answer: 1,
        explanationVi: 'Sau giới từ "on" trong "keen on" phải dùng danh động từ V-ing ("painting").'
      },
      {
        id: 'q1-15', unit: 1, category: 'grammar', topicRef: 'G03',
        prompt: 'Avoid _____ your phone right before going to bed.',
        options: ['check', 'to check', 'checking', 'checked'],
        answer: 2,
        explanationVi: 'Động từ "avoid" luôn đi với V-ing ("avoid checking").'
      },
      {
        id: 'q1-16', unit: 1, category: 'grammar', topicRef: 'G03',
        prompt: 'He spends two hours every evening _____ English listening exercises.',
        options: ['doing', 'do', 'to do', 'did'],
        answer: 0,
        explanationVi: 'Cấu trúc: "spend + thời gian + V-ing" → "doing".'
      },
      {
        id: 'q1-17', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: '_____ it was raining heavily, we walked to the science lab on time.',
        options: ['Because', 'So', 'Although', 'Despite'],
        answer: 2,
        explanationVi: 'Phía sau là mệnh đề đầy đủ (it was raining) mang nghĩa tương phản → dùng "Although".'
      },
      {
        id: 'q1-18', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: '_____ the heavy traffic, Nam arrived at the reception before 8 a.m.',
        options: ['Although', 'Despite', 'Because', 'However'],
        answer: 1,
        explanationVi: 'Phía sau là cụm danh từ "the heavy traffic" mang nghĩa nhượng bộ → dùng "Despite".'
      },
      {
        id: 'q1-19', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: 'Minh forgot to bring his umbrella, _____ he got completely wet.',
        options: ['because', 'but', 'so', 'although'],
        answer: 2,
        explanationVi: 'Vế sau là kết quả của việc quên ô → dùng "so" (vì vậy).'
      },
      {
        id: 'q1-20', unit: 1, category: 'vocab', topicRef: 'V01',
        prompt: 'If you have a question about admissions, please ask at the _____.',
        options: ['canteen', 'reception', 'playground', 'football pitch'],
        answer: 1,
        explanationVi: '"reception" là quầy lễ tân / nơi tiếp đón và hướng dẫn khách.'
      },
      {
        id: 'q1-21', unit: 1, category: 'vocab', topicRef: 'V01',
        prompt: 'Students usually have lunch together in the school _____ at noon.',
        options: ['library', 'science lab', 'canteen', 'art room'],
        answer: 2,
        explanationVi: '"canteen" là căn-tin / nhà ăn trong trường học.'
      },
      {
        id: 'q1-22', unit: 1, category: 'vocab', topicRef: 'V02',
        prompt: 'Remember to _____ your written assignment before Friday afternoon.',
        options: ['hand in', 'go on', 'look up', 'turn off'],
        answer: 0,
        explanationVi: '"hand in" nghĩa là nộp bài tập cho giáo viên.'
      },
      {
        id: 'q1-23', unit: 1, category: 'vocab', topicRef: 'V02',
        prompt: 'Huy studied every night because he did not want to _____ the final exam.',
        options: ['pass', 'attend', 'fail', 'perform'],
        answer: 2,
        explanationVi: 'Không muốn trượt kỳ thi → "fail the final exam" (trái nghĩa với "pass").'
      },
      {
        id: 'q1-24', unit: 1, category: 'grammar', topicRef: 'G01',
        prompt: 'Look! Someone _____ our bicycles near the main gate.',
        options: ['fixes', 'is fixing', 'fix', 'fixed'],
        answer: 1,
        explanationVi: 'Có từ cảm thán "Look!" → hành động đang xảy ra ngay lúc nói → dùng "is fixing".'
      },
      {
        id: 'q1-25', unit: 1, category: 'grammar', topicRef: 'G04',
        prompt: 'You will miss the morning bus _____ you leave the house right now.',
        options: ['if', 'unless', 'because', 'so'],
        answer: 1,
        explanationVi: '"unless" = "if ... not" (trừ khi bạn rời nhà ngay bây giờ, bạn sẽ lỡ xe buýt).'
      },

      /* ===== Unit 2 mở rộng (q2-09..q2-25) ===== */
      {
        id: 'q2-09', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: 'Last weekend, our class _____ a friendly volleyball match at the stadium.',
        options: ['win', 'wins', 'won', 'winning'],
        answer: 2,
        explanationVi: 'Mốc quá khứ "Last weekend" → quá khứ đơn của "win" là "won".'
      },
      {
        id: 'q2-10', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: '_____ you enjoy the outdoor climbing trip two days ago?',
        options: ['Do', 'Were', 'Did', 'Are'],
        answer: 2,
        explanationVi: 'Câu hỏi Quá khứ đơn với động từ thường "enjoy" → mượn "Did".'
      },
      {
        id: 'q2-11', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: 'She _____ a new school record in the 100-metre race yesterday.',
        options: ['break', 'broke', 'broken', 'was breaking'],
        answer: 1,
        explanationVi: 'Sự kiện hoàn tất "yesterday" → dạng V2 của "break" là "broke".'
      },
      {
        id: 'q2-12', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'What _____ you doing at 8 p.m. last night when I texted you?',
        options: ['did', 'are', 'were', 'was'],
        answer: 2,
        explanationVi: 'Giờ cụ thể trong quá khứ "at 8 p.m. last night" với chủ ngữ "you" → "were".'
      },
      {
        id: 'q2-13', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'They were warming up on the pitch when the rain _____.',
        options: ['starts', 'started', 'was starting', 'is starting'],
        answer: 1,
        explanationVi: 'Hành động ngắn xen vào (mưa bắt đầu) sau "when" → dùng Quá khứ đơn "started".'
      },
      {
        id: 'q2-14', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'While Dad was mowing the lawn, Mum _____ dinner in the kitchen.',
        options: ['cooked', 'cooks', 'was cooking', 'has cooked'],
        answer: 2,
        explanationVi: 'Hai hành động kéo dài diễn ra SONG SONG trong quá khứ → cả hai đều dùng Quá khứ tiếp diễn ("was cooking").'
      },
      {
        id: 'q2-15', unit: 2, category: 'grammar', topicRef: 'G05',
        prompt: 'Peter turned on the television, but there _____ nothing interesting on.',
        options: ['is', 'was', 'were', 'did'],
        answer: 1,
        explanationVi: 'Chủ ngữ "nothing" luôn đi với động từ số ít; thì kể chuyện quá khứ → "was".'
      },
      {
        id: 'q2-16', unit: 2, category: 'vocab', topicRef: 'V03',
        prompt: 'A great coach always encourages players to _____ in themselves.',
        options: ['join', 'stay', 'believe', 'hand'],
        answer: 2,
        explanationVi: '"believe in" nghĩa là tin tưởng vào năng lực của bản thân/ai đó.'
      },
      {
        id: 'q2-17', unit: 2, category: 'vocab', topicRef: 'V03',
        prompt: 'Because of the storm, we decided to _____ in and watch a sports documentary.',
        options: ['stay', 'give', 'join', 'get'],
        answer: 0,
        explanationVi: '"stay in" nghĩa là ở trong nhà, không ra ngoài.'
      },
      {
        id: 'q2-18', unit: 2, category: 'vocab', topicRef: 'V03',
        prompt: 'Mai trained every day because she wanted to _____ in the university swimming team.',
        options: ['stay', 'get', 'hand', 'give'],
        answer: 1,
        explanationVi: '"get in" nghĩa là được nhận vào / lọt vào đội tuyển.'
      },
      {
        id: 'q2-19', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'In winter, many tourists go to the mountains to _____ skiing.',
        options: ['do', 'play', 'go', 'make'],
        answer: 2,
        explanationVi: 'Hoạt động thể thao ngoài trời kết thúc bằng -ing ("skiing") đi với "go".'
      },
      {
        id: 'q2-20', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'Do you _____ basketball or volleyball with your classmates on Saturdays?',
        options: ['do', 'go', 'play', 'run'],
        answer: 2,
        explanationVi: 'Các môn thể thao có bóng dùng động từ "play".'
      },
      {
        id: 'q2-21', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'The two boxers stepped into the _____ as the crowd cheered loudly.',
        options: ['court', 'pitch', 'ring', 'track'],
        answer: 2,
        explanationVi: 'Võ đài đấm bốc (boxing) gọi là "ring".'
      },
      {
        id: 'q2-22', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'The runners are training hard on the running _____ before the tournament.',
        options: ['track', 'court', 'pitch', 'ring'],
        answer: 0,
        explanationVi: 'Đường chạy điền kinh là "track" (tennis → court, football → pitch).'
      },
      {
        id: 'q2-23', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'Over two hundred _____ from twelve schools entered the marathon.',
        options: ['competitions', 'competitors', 'competitive', 'compete'],
        answer: 1,
        explanationVi: 'Cần danh từ chỉ NGƯỜI (thí sinh / vận động viên) sau số lượng → "competitors".'
      },
      {
        id: 'q2-24', unit: 2, category: 'vocab', topicRef: 'V04',
        prompt: 'Every player should show _____ for the referee’s decisions.',
        options: ['respect', 'record', 'defeat', 'luck'],
        answer: 0,
        explanationVi: 'Cụm từ chuẩn: "show respect for" (tôn trọng trọng tài).'
      },
      {
        id: 'q2-25', unit: 2, category: 'grammar', topicRef: 'G06',
        prompt: 'I _____ to school when I suddenly saw my old PE teacher.',
        options: ['walk', 'walked', 'was walking', 'am walking'],
        answer: 2,
        explanationVi: 'Hành động đang diễn ra làm nền (đang đi bộ tới trường) → dùng Quá khứ tiếp diễn "was walking".'
      },

      /* ===== Unit 3 mở rộng (q3-09..q3-25) ===== */
      {
        id: 'q3-09', unit: 3, category: 'grammar', topicRef: 'G07',
        prompt: 'Hung wants to buy a pair of _____ trainers for jogging.',
        options: ['running new white', 'new white running', 'white new running', 'new running white'],
        answer: 1,
        explanationVi: 'OSASCOMP: Age (new) → Colour (white) → Purpose (running) + trainers.'
      },
      {
        id: 'q3-10', unit: 3, category: 'grammar', topicRef: 'G07',
        prompt: 'My mum gave me a _____ scarf for my birthday.',
        options: ['lovely long silk', 'silk lovely long', 'long silk lovely', 'lovely silk long'],
        answer: 0,
        explanationVi: 'OSASCOMP: Opinion (lovely) → Size/Length (long) → Material (silk) + scarf.'
      },
      {
        id: 'q3-11', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'That department store is _____ shop in our whole district.',
        options: ['bigger', 'the bigger', 'biggest', 'the biggest'],
        answer: 3,
        explanationVi: 'So sánh nhất trong phạm vi "in our whole district" phải có "the" → "the biggest".'
      },
      {
        id: 'q3-12', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'This shopping mall is much _____ at the weekend than on weekdays.',
        options: ['busy', 'busier', 'more busy', 'the busiest'],
        answer: 1,
        explanationVi: 'Tính từ 2 âm tiết tận cùng bằng -y ("busy") đổi thành -ier khi so sánh hơn ("busier").'
      },
      {
        id: 'q3-13', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'In my opinion, buying clothes without trying them on is the _____ mistake.',
        options: ['bad', 'worse', 'worst', 'most bad'],
        answer: 2,
        explanationVi: 'So sánh nhất bất quy tắc của "bad" là "the worst".'
      },
      {
        id: 'q3-14', unit: 3, category: 'grammar', topicRef: 'G09',
        prompt: 'The backpack _____ I ordered online arrived two days early.',
        options: ['who', 'which', 'where', 'when'],
        answer: 1,
        explanationVi: '"The backpack" chỉ đồ vật → dùng đại từ quan hệ "which".'
      },
      {
        id: 'q3-15', unit: 3, category: 'grammar', topicRef: 'G09',
        prompt: 'This is the designer _____ winter collection sold out in one hour.',
        options: ['who', 'which', 'where', 'whose'],
        answer: 3,
        explanationVi: 'Diễn tả quan hệ sở hữu (bộ sưu tập CỦA nhà thiết kế) → dùng "whose".'
      },
      {
        id: 'q3-16', unit: 3, category: 'grammar', topicRef: 'G09',
        prompt: 'That is the café _____ we usually compare shopping prices after class.',
        options: ['which', 'who', 'where', 'whose'],
        answer: 2,
        explanationVi: 'Chỉ nơi chốn với mệnh đề đầy đủ phía sau ("we usually compare...") → dùng "where".'
      },
      {
        id: 'q3-17', unit: 3, category: 'vocab', topicRef: 'V05',
        prompt: 'She prefers wearing _____ T-shirts in summer because they are soft and cool.',
        options: ['cotton', 'metal', 'glass', 'wooden'],
        answer: 0,
        explanationVi: '"cotton" là chất liệu vải bông thoáng mát, phù hợp mùa hè.'
      },
      {
        id: 'q3-18', unit: 3, category: 'vocab', topicRef: 'V05',
        prompt: 'That dark green colour really _____ your eyes and skin tone.',
        options: ['fits', 'suits', 'wears', 'takes'],
        answer: 1,
        explanationVi: '"suit" dùng khi màu sắc hoặc kiểu dáng hợp với dáng người / nước da.'
      },
      {
        id: 'q3-19', unit: 3, category: 'vocab', topicRef: 'V05',
        prompt: 'Do these brown boots _____ my leather belt?',
        options: ['fit', 'suit', 'match', 'cost'],
        answer: 2,
        explanationVi: '"match" dùng khi hai món đồ phối hợp hài hòa về màu sắc hoặc phong cách.'
      },
      {
        id: 'q3-20', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'Excuse me, where is the _____ room? I want to try this coat on.',
        options: ['waiting', 'dining', 'changing', 'sitting'],
        answer: 2,
        explanationVi: '"changing room" (hoặc fitting room) là phòng thử đồ trong cửa hàng.'
      },
      {
        id: 'q3-21', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'The jeans were half price during the end-of-season sale — a real _____!',
        options: ['bargain', 'receipt', 'refund', 'debt'],
        answer: 0,
        explanationVi: '"bargain" là món hời (mua được đồ tốt với giá rẻ bất ngờ).'
      },
      {
        id: 'q3-22', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'The laptop is too expensive; I simply cannot _____ it this semester.',
        options: ['spend', 'afford', 'pay', 'charge'],
        answer: 1,
        explanationVi: '"cannot afford sth" nghĩa là không đủ khả năng tài chính để mua món đó.'
      },
      {
        id: 'q3-23', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'If the jumper is faulty, the store will give you a full _____.',
        options: ['discount', 'refund', 'queue', 'label'],
        answer: 1,
        explanationVi: '"full refund" nghĩa là hoàn lại toàn bộ số tiền đã thanh toán.'
      },
      {
        id: 'q3-24', unit: 3, category: 'grammar', topicRef: 'G08',
        prompt: 'No other bookstore in town is as _____ as the one near the library.',
        options: ['larger', 'largest', 'large', 'more large'],
        answer: 2,
        explanationVi: 'Giữa hai từ "as ... as" luôn giữ tính từ nguyên mẫu "large".'
      },
      {
        id: 'q3-25', unit: 3, category: 'vocab', topicRef: 'V06',
        prompt: 'Can I _____ these sunglasses on before deciding to buy them?',
        options: ['put', 'try', 'wear', 'take'],
        answer: 1,
        explanationVi: 'Cụm động từ "try something on" nghĩa là mặc/đeo thử đồ.'
      },

      /* ===== Unit 4 mở rộng (q4-09..q4-25) ===== */
      {
        id: 'q4-09', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'Have you _____ watched a live jazz concert outdoors?',
        options: ['never', 'yet', 'ever', 'ago'],
        answer: 2,
        explanationVi: 'Trong câu hỏi trải nghiệm ở thì Hiện tại hoàn thành dùng "ever" (đã từng ... chưa?).'
      },
      {
        id: 'q4-10', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'We have _____ finished booking our cinema tickets online.',
        options: ['just', 'yet', 'since', 'last'],
        answer: 0,
        explanationVi: '"just" đứng giữa "have/has" và V3 diễn tả việc vừa mới xảy ra.'
      },
      {
        id: 'q4-11', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'Tom is not at home right now; he has _____ to the bowling alley.',
        options: ['been', 'gone', 'went', 'go'],
        answer: 1,
        explanationVi: '"has gone to" = đã đi và HIỆN VẪN CHƯA VỀ (khác với "has been to" = đã đi và quay về rồi).'
      },
      {
        id: 'q4-12', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'I have _____ been to Da Nang twice, and I love the beaches there.',
        options: ['gone', 'been', 'went', 'going'],
        answer: 1,
        explanationVi: 'Kể về trải nghiệm đã từng tới nơi đó và đã quay về → dùng "have been to".'
      },
      {
        id: 'q4-13', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'How long _____ you owned that electric guitar?',
        options: ['did', 'do', 'have', 'are'],
        answer: 2,
        explanationVi: 'Hỏi khoảng thời gian kéo dài tới hiện tại ("How long ... owned") → dùng Hiện tại hoàn thành "have".'
      },
      {
        id: 'q4-14', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'Our music club _____ its first charity show in 2023.',
        options: ['has organised', 'organised', 'organises', 'has been'],
        answer: 1,
        explanationVi: 'Có mốc thời gian cụ thể đã kết thúc "in 2023" → bắt buộc dùng Quá khứ đơn "organised".'
      },
      {
        id: 'q4-15', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'This is the first time I _____ such a relaxing yoga class.',
        options: ['try', 'tried', 'have tried', 'am trying'],
        answer: 2,
        explanationVi: 'Cấu trúc cố định: "This is the first time + S + have/has + V3".'
      },
      {
        id: 'q4-16', unit: 4, category: 'vocab', topicRef: 'V07',
        prompt: 'A quiet walk by the lake gives me a wonderful sense of _____.',
        options: ['relax', 'relaxed', 'relaxing', 'relaxation'],
        answer: 3,
        explanationVi: 'Sau giới từ "of" trong "sense of ..." cần một danh từ → "relaxation".'
      },
      {
        id: 'q4-17', unit: 4, category: 'vocab', topicRef: 'V07',
        prompt: 'The young _____ played the piano beautifully for the whole theatre.',
        options: ['music', 'musical', 'musician', 'musically'],
        answer: 2,
        explanationVi: 'Sau tính từ "young" cần danh từ chỉ NGƯỜI biểu diễn âm nhạc → "musician".'
      },
      {
        id: 'q4-18', unit: 4, category: 'vocab', topicRef: 'V07',
        prompt: 'Everyone could feel the _____ in the stadium before the festival started.',
        options: ['excite', 'excited', 'exciting', 'excitement'],
        answer: 3,
        explanationVi: 'Sau mạo từ "the" cần một danh từ → "excitement" (sự hào hứng).'
      },
      {
        id: 'q4-19', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'That sci-fi movie was so _____ that I almost fell asleep halfway through.',
        options: ['bored', 'boring', 'bore', 'boredom'],
        answer: 1,
        explanationVi: 'Miêu tả bản chất GÂY chán của bộ phim → dùng tính từ đuôi -ing: "boring".'
      },
      {
        id: 'q4-20', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'His parents are very proud _____ his violin performance.',
        options: ['about', 'with', 'of', 'in'],
        answer: 2,
        explanationVi: 'Cụm tính từ giới từ chuẩn: "proud of someone/something" (tự hào về).'
      },
      {
        id: 'q4-21', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'The kids are really excited _____ going to the amusement park tomorrow.',
        options: ['of', 'about', 'at', 'with'],
        answer: 1,
        explanationVi: 'Cụm cố định: "excited about + N/V-ing" (hào hứng về việc gì).'
      },
      {
        id: 'q4-22', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'After cycling for two hours, I felt completely _____.',
        options: ['exhausting', 'exhausted', 'exhaust', 'exhaustion'],
        answer: 1,
        explanationVi: 'Miêu tả cảm giác kiệt sức của người nói ("I felt...") → dùng tính từ đuôi -ed: "exhausted".'
      },
      {
        id: 'q4-23', unit: 4, category: 'vocab', topicRef: 'V08',
        prompt: 'Minh is getting bored _____ playing the same video game every weekend.',
        options: ['of', 'on', 'with', 'to'],
        answer: 2,
        explanationVi: 'Cụm thường gặp chuẩn B1: "bored with + N/V-ing" (chán ngán với).'
      },
      {
        id: 'q4-24', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'She hasn’t visited the art gallery _____ last autumn.',
        options: ['for', 'since', 'ago', 'during'],
        answer: 1,
        explanationVi: '"last autumn" là mốc thời gian cụ thể trong quá khứ → dùng "since".'
      },
      {
        id: 'q4-25', unit: 4, category: 'grammar', topicRef: 'G10',
        prompt: 'The last time I went to a theatre was six months _____.',
        options: ['since', 'for', 'yet', 'ago'],
        answer: 3,
        explanationVi: 'Cấu trúc Quá khứ đơn "The last time S + V2 was + khoảng thời gian + ago".'
      }
    ],

    quizSets: [
      {
        id: 'set-base',
        code: 'GỐC',
        group: 'base',
        unit: 'all',
        title: 'Bộ đề nền ban đầu (32 câu · U1–U4)',
        desc: 'Nguyên vẹn 32 câu gốc Đợt 1 (8 câu/Unit), không trộn câu tạo thêm',
        questionIds: [
          'q1-01', 'q1-02', 'q1-03', 'q1-04', 'q1-05', 'q1-06', 'q1-07', 'q1-08',
          'q2-01', 'q2-02', 'q2-03', 'q2-04', 'q2-05', 'q2-06', 'q2-07', 'q2-08',
          'q3-01', 'q3-02', 'q3-03', 'q3-04', 'q3-05', 'q3-06', 'q3-07', 'q3-08',
          'q4-01', 'q4-02', 'q4-03', 'q4-04', 'q4-05', 'q4-06', 'q4-07', 'q4-08'
        ]
      },
      {
        id: 'set-u1',
        code: 'Đ1',
        group: 'extra',
        unit: 1,
        title: 'Đề Unit 1 · All about me',
        desc: '20 câu trọng tâm Thì HT, V-ing, Liên từ & Trường học',
        questionIds: [
          'q1-01', 'q1-02', 'q1-03', 'q1-04', 'q1-05', 'q1-06', 'q1-07', 'q1-08', 'q1-09', 'q1-10',
          'q1-11', 'q1-12', 'q1-13', 'q1-14', 'q1-15', 'q1-16', 'q1-17', 'q1-18', 'q1-19', 'q1-20'
        ]
      },
      {
        id: 'set-u2',
        code: 'Đ2',
        group: 'extra',
        unit: 2,
        title: 'Đề Unit 2 · Winning & losing',
        desc: '20 câu Quá khứ đơn/TD, Phrasal verbs in & Thể thao',
        questionIds: [
          'q2-01', 'q2-02', 'q2-03', 'q2-04', 'q2-05', 'q2-06', 'q2-07', 'q2-08', 'q2-09', 'q2-10',
          'q2-11', 'q2-12', 'q2-13', 'q2-14', 'q2-15', 'q2-16', 'q2-17', 'q2-18', 'q2-19', 'q2-20'
        ]
      },
      {
        id: 'set-u3',
        code: 'Đ3',
        group: 'extra',
        unit: 3,
        title: "Đề Unit 3 · Let's shop!",
        desc: '20 câu Trật tự tính từ, So sánh, MĐQH & Mua sắm',
        questionIds: [
          'q3-01', 'q3-02', 'q3-03', 'q3-04', 'q3-05', 'q3-06', 'q3-07', 'q3-08', 'q3-09', 'q3-10',
          'q3-11', 'q3-12', 'q3-13', 'q3-14', 'q3-15', 'q3-16', 'q3-17', 'q3-18', 'q3-19', 'q3-20'
        ]
      },
      {
        id: 'set-u4',
        code: 'Đ4',
        group: 'extra',
        unit: 4,
        title: 'Đề Unit 4 · Relax!',
        desc: '20 câu HTHT vs QKĐ, Cấu tạo từ & Cảm xúc -ed/-ing',
        questionIds: [
          'q4-01', 'q4-02', 'q4-03', 'q4-04', 'q4-05', 'q4-06', 'q4-07', 'q4-08', 'q4-09', 'q4-10',
          'q4-11', 'q4-12', 'q4-13', 'q4-14', 'q4-15', 'q4-16', 'q4-17', 'q4-18', 'q4-19', 'q4-20'
        ]
      },
      {
        id: 'set-mix-1',
        code: 'T1',
        group: 'extra',
        unit: 'all',
        title: 'Đề trộn Tổng hợp 1 (U1–U4)',
        desc: '20 câu phân bổ đều 4 Unit chuẩn đề thi ENGL112',
        questionIds: [
          'q1-01', 'q1-02', 'q1-03', 'q1-04', 'q1-05',
          'q2-01', 'q2-02', 'q2-03', 'q2-04', 'q2-05',
          'q3-01', 'q3-02', 'q3-03', 'q3-04', 'q3-05',
          'q4-01', 'q4-02', 'q4-03', 'q4-04', 'q4-05'
        ]
      },
      {
        id: 'set-mix-2',
        code: 'T2',
        group: 'extra',
        unit: 'all',
        title: 'Đề trộn Tổng hợp 2 (Bẫy hay sai U1–U4)',
        desc: '20 câu tập trung các bẫy dễ mất điểm ở cả 4 Unit',
        questionIds: [
          'q1-21', 'q1-22', 'q1-23', 'q1-24', 'q1-25',
          'q2-21', 'q2-22', 'q2-23', 'q2-24', 'q2-25',
          'q3-21', 'q3-22', 'q3-23', 'q3-24', 'q3-25',
          'q4-21', 'q4-22', 'q4-23', 'q4-24', 'q4-25'
        ]
      }
    ]
  };

  /* Gắn cờ nguồn gốc: 32 câu gốc Đợt 1 (q*-01..08) vs 68 câu tạo thêm Đợt 2 (q*-09..25) */
  DATA.quizzes.forEach(function (q) {
    var num = parseInt(String(q.id).split('-')[1], 10);
    q.origin = num <= 8 ? 'base' : 'extra';
  });

  var root = typeof window !== 'undefined' ? window : globalThis;
  root.TA1_VOCAB_GRAMMAR_DATA = DATA;
})();
