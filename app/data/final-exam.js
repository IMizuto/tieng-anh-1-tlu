/* Dữ liệu Reading & Writing + 2 Bộ Đề Thi Thử Cuối Kỳ (ENGL112 · ĐH Thủy Lợi)
 * Bám sát "Cấu trúc đề thi (For SS).pdf" trang 3–4 (50–55 phút):
 *   A. Grammar & Vocabulary (15 MCQ)
 *   B. Reading PET (Part 1 Notices: 5, Part 4 Article: 5, Part 5 Cloze: 5)
 *   C. Writing (5 Sentence Transformation + Note/Email/Postcard 35–45 từ)
 * Zero-PII: Không chứa thông tin cá nhân giảng viên hay sinh viên thật.
 */
(function () {
  'use strict';

  var DATA = {
    transformTemplates: [
      {
        code: 'T01',
        title: 'Comparison',
        titleVi: 'Chuyển đổi câu so sánh (hơn ⟺ bằng ⟺ nhất)',
        formulas: [
          'A is not as/so + adj + as + B   ⟺   B is + adj-er / more adj + than + A',
          'A is + adj-er / more adj + than + B   ⟺   B is not as + adj + as + A',
          'No other + N + in/of ... is as + adj + as + A   ⟺   A is the + adj-est / most adj + N'
        ],
        examples: [
          { from: 'This cotton shirt is cheaper than the wool jumper.', to: 'The wool jumper is not as cheap as this cotton shirt.', noteVi: 'Đổi vị trí 2 chủ ngữ, đổi so sánh hơn sang "not as + adj nguyên mẫu + as".' },
          { from: 'No shop in this street is bigger than Central Mall.', to: 'Central Mall is the biggest shop in this street.', noteVi: 'Cấu trúc "No other / No + N" chuyển thẳng sang so sánh nhất "the + adj-est".' }
        ]
      },
      {
        code: 'T02',
        title: 'Past Simple ⟺ Present Perfect',
        titleVi: 'Chuyển đổi Quá khứ đơn ⟺ Hiện tại hoàn thành',
        formulas: [
          'S + started/began + V-ing + X ago   ⟺   S + have/has + V3/ed + for X',
          'S + started/began + V-ing + in/on [mốc]   ⟺   S + have/has + V3/ed + since [mốc]',
          'The last time S + V2 was X ago   ⟺   S + haven\'t/hasn\'t + V3/ed + for X',
          'S + haven\'t/hasn\'t + V3/ed + before   ⟺   This is the first time S + have/has + V3/ed'
        ],
        examples: [
          { from: 'She started learning English five years ago.', to: 'She has learned English for five years.', noteVi: '"started ... ago" đổi thành "have/has + V3 + for + khoảng thời gian" (chấp nhận cả "learnt" / "learned").' },
          { from: 'The last time I went to the cinema was two months ago.', to: "I haven't been to the cinema for two months.", noteVi: '"The last time ... was X ago" → phủ định HTHT "haven\'t/hasn\'t + V3 + for X".' }
        ]
      },
      {
        code: 'T03',
        title: 'Relative Clauses (who / which / where)',
        titleVi: 'Nối câu bằng đại từ quan hệ',
        formulas: [
          'NGƯỜI + who (thay cho he/she/they)',
          'VẬT / SỰ VIỆC + which (thay cho it/they)',
          'NƠI CHỐN + where (thay cho there / in that place — KHÔNG giữ lại "there")'
        ],
        examples: [
          { from: 'I met a coach. He trained our school team.', to: 'I met a coach who trained our school team.', noteVi: 'Bỏ "He", nối bằng "who" ngay sau "a coach".' },
          { from: 'This is the library. I revise for exams there.', to: 'This is the library where I revise for exams.', noteVi: 'Bỏ "there", thay bằng "where" ngay sau danh từ chỉ nơi chốn.' }
        ]
      }
    ],

    writingTemplates: [
      {
        id: 'tpl-note',
        label: 'Mẫu Note (35–45 từ)',
        skeleton: 'Hi [Tên bạn],\nI am writing to [mục đích chính]. [Trả lời ý 1]. Also, [trả lời ý 2]. Can we [gợi ý/câu hỏi cho ý 3]? See you soon!\n[Tên bạn]',
        tipsVi: 'Ghi chú ngắn, thân mật, đi thẳng vào đủ 3 ý yêu cầu của đề.'
      },
      {
        id: 'tpl-email',
        label: 'Mẫu Email (35–45 từ)',
        skeleton: 'Hi [Tên bạn],\nHow are you? [Trả lời ý 1]. I usually [trả lời ý 2] because [lý do ngắn]. Would you like to [lời mời/ý 3]?\nBest,\n[Tên bạn]',
        tipsVi: 'Mở đầu hỏi thăm 1 câu ngắn, giữ 3–4 câu chính và chốt câu mời rõ ràng.'
      },
      {
        id: 'tpl-postcard',
        label: 'Mẫu Postcard (35–45 từ)',
        skeleton: 'Dear [Tên bạn],\nI am having a great time in [nơi chốn]. Yesterday we [hoạt động quá khứ]. Tomorrow we are [kế hoạch]. Wish you were here!\nLove,\n[Tên bạn]',
        tipsVi: 'Phối hợp đúng thì: Hiện tại tiếp diễn (đang ở đâu), Quá khứ đơn (đã làm gì), Tương lai gần (sắp làm gì).'
      }
    ],

    writingChecklist: [
      { id: 'c1', text: 'Độ dài đúng chuẩn 35–45 từ (đã kiểm tra bộ đếm từ).', tag: 'Độ dài' },
      { id: 'c2', text: 'Trả lời đầy đủ cả 3 ý gạch đầu dòng của đề bài.', tag: 'Nội dung' },
      { id: 'c3', text: 'Có lời chào mở đầu và ký tên kết thúc phù hợp.', tag: 'Bố cục' },
      { id: 'c4', text: 'Dùng đúng thì động từ và ít nhất 1 từ nối (and/but/so/because).', tag: 'Ngữ pháp' },
      { id: 'c5', text: 'Đã rà soát chính tả, dấu chấm, dấu phẩy và viết hoa.', tag: 'Chính tả' }
    ],

    readingOutlines: {
      notices: {
        title: 'Dàn ý làm nhanh Reading Part 1 · Notices (5 câu)',
        steps: [
          { num: '01', label: 'Xác định loại văn bản & người gửi/nhận', detail: 'Nhìn tiêu đề trước (biển báo nội quy, tin nhắn bạn bè, khuyến mãi cửa hàng, ghi chú gia đình) để biết mục đích chính.' },
          { num: '02', label: 'Gạch chân thông tin chốt', detail: 'Chú ý thời gian (until, before, by, instead of), con số (maximum, 40% off, 14 days), và điều kiện (must, only, with valid ID).' },
          { num: '03', label: 'Quy đổi cụm đồng nghĩa hay gặp', detail: 'free = no charge · instead of = change · maximum = up to · before = deadline · keep receipt = for exchanges.' },
          { num: '04', label: 'Loại đáp án quá tuyệt đối', detail: 'Cảnh giác các phương án chứa all / every / only / always / never nếu thông báo gốc không khẳng định 100%.' }
        ],
        pitfallVi: 'Bẫy phổ biến là ghép đúng từ vựng xuất hiện trong thông báo nhưng đảo ngược điều kiện hoặc thời điểm.',
        checklistVi: 'Mỗi câu chỉ nên tốn ~1 phút; đọc lại cả câu gốc sau khi chọn.'
      },
      article: {
        title: 'Dàn ý đọc hiểu Reading Part 4 · Article (5 câu)',
        steps: [
          { num: '01', label: 'Quét khung bài viết trong 45 giây', detail: 'Đọc tiêu đề và câu đầu của 4 mục để nắm trục chính (vấn đề → bước ngoặt → cách làm → kết quả / lời khuyên).' },
          { num: '02', label: 'Làm câu chi tiết (2–4) theo thứ tự đoạn', detail: 'Trong PET Part 4, câu hỏi chi tiết thường đi tuần tự từ đoạn 1 đến đoạn 4; khoanh vùng câu chứa ý tương đương.' },
          { num: '03', label: 'Quay lại câu 1 (mục đích) & câu 5 (tiêu đề / thái độ)', detail: 'Sau khi hiểu hết bài mới chốt mục đích tác giả (encourage, explain, compare...) và tiêu đề bao quát toàn bài.' },
          { num: '04', label: 'Đối chiếu nguyên văn, không suy diễn', detail: 'Đáp án đúng luôn diễn đạt lại (paraphrase) ý có thật trong bài; bỏ qua phương án nghe hợp lý nhưng bài không nhắc.' }
        ],
        pitfallVi: 'Đừng dừng lại tra từng từ mới; dựa vào ngữ cảnh trước–sau và giữ nhịp đọc ~10 phút cho cả Part 4.',
        checklistVi: 'Kiểm tra lại câu 1 & câu 5 có khớp mạch chính của cả 4 đoạn hay không.'
      },
      cloze: {
        title: 'Dàn ý chọn từ Reading Part 5 · Cloze (5 câu)',
        steps: [
          { num: '01', label: 'Xác định từ loại cần điền', detail: 'Đọc trọn câu chứa chỗ trống (không chỉ 2 từ cạnh nó) để biết thiếu danh từ, động từ, tính từ, giới từ hay đại từ.' },
          { num: '02', label: 'Soi collocation & giới từ cố định', detail: 'Kiểm tra từ liền trước/liền sau: on sale, interested in, excited about, good at, proud of, hand in, try on.' },
          { num: '03', label: 'Xét quan hệ nghĩa giữa hai vế', detail: 'Tương phản → but / although · Nguyên nhân → because · Kết quả → so · Điều kiện → if / unless.' },
          { num: '04', label: 'Phân biệt cặp từ dễ nhầm B1', detail: 'which (chủ ngữ/tân ngữ vật) vs where (nơi chốn + mệnh đề đủ) · fit (cỡ) vs suit (hợp dáng) vs match (phối đồ) · win vs beat · -ed vs -ing.' }
        ],
        pitfallVi: 'Tránh chọn theo cảm tính dịch sát tiếng Việt đối với giới từ và collocation.',
        checklistVi: 'Đọc trơn cả đoạn văn 1 lượt sau khi điền đủ 5 chỗ trống.'
      }
    },

    mockTimePlan: [
      { stage: 'Chặng 1', time: '10 phút', focus: 'Part A · 15 MCQ Grammar & Vocab', guideVi: 'Bắt nhanh dấu hiệu thì/giới từ/từ loại; câu phân vân chọn tạm rồi chuyển ngay, không kẹt quá 45 giây/câu.' },
      { stage: 'Chặng 2', time: '20 phút', focus: 'Part B · 15 Reading (Notices → Article → Cloze)', guideVi: 'Phân bổ gợi ý: 5 phút Notices, 10 phút Article (làm câu chi tiết trước), 5 phút Cloze.' },
      { stage: 'Chặng 3', time: '15 phút', focus: 'Part C · 5 Transformation + Writing 35–45 từ', guideVi: '6 phút viết lại câu (kiểm tra thì, so sánh, từ nối); 9 phút lập dàn ý 3 gạch đầu dòng rồi viết Note/Email/Postcard.' },
      { stage: 'Chặng 4', time: '5–10 phút', focus: 'Rà soát toàn bài & kiểm đếm từ', guideVi: 'Đảm bảo Writing nằm đúng 35–45 từ, đủ 3 ý + lời chào/ký tên; bỏ từ lặp (there/it) ở câu quan hệ trước khi nộp.' }
    ],

    exams: [
      {
        id: 'exam-1',
        code: 'DE01',
        group: 'base',
        title: 'Đề Thi Thử Cuối Kỳ 01',
        subtitle: 'Unit 1–4 tổng hợp · PET Reading + Email 35–45 từ',
        defaultMinutes: 50,
        partA: [
          { id: 'e1-a1', prompt: 'Every weekday, Minh _____ classes at 7:00 a.m. and finishes at 11:30.', options: ['attend', 'attends', 'is attending', 'attended'], answer: 1, explanationVi: '"Every weekday" là thói quen → Hiện tại đơn ngôi thứ 3 số ít: "attends".' },
          { id: 'e1-a2', prompt: 'Look! Two students _____ posters for the English club in the hall.', options: ['make', 'makes', 'are making', 'made'], answer: 2, explanationVi: 'Dấu hiệu "Look!" → hành động đang diễn ra ngay lúc nói: "are making".' },
          { id: 'e1-a3', prompt: 'My cousin enjoys _____ historical books during the weekend.', options: ['read', 'reading', 'to read', 'reads'], answer: 1, explanationVi: 'Động từ "enjoy + V-ing" → "reading".' },
          { id: 'e1-a4', prompt: 'Students should hand their homework _____ before Friday afternoon.', options: ['on', 'at', 'in', 'up'], answer: 2, explanationVi: 'Cụm động từ chuẩn "hand something in" (nộp bài).' },
          { id: 'e1-a5', prompt: 'The weather was cold, _____ we still went cycling around the lake.', options: ['because', 'so', 'but', 'or'], answer: 2, explanationVi: 'Hai vế tương phản nghĩa (trời lạnh — vẫn đạp xe) → dùng "but".' },
          { id: 'e1-a6', prompt: 'Where _____ you go during the Tet holiday last year?', options: ['do', 'did', 'were', 'have'], answer: 1, explanationVi: 'Có "last year" và động từ thường "go" → mượn trợ động từ "did".' },
          { id: 'e1-a7', prompt: 'While Lan _____ lunch, her phone suddenly rang twice.', options: ['cooked', 'cooks', 'was cooking', 'has cooked'], answer: 2, explanationVi: 'Hành động dài làm nền sau "While" → Quá khứ tiếp diễn "was cooking".' },
          { id: 'e1-a8', prompt: 'Our team tried very hard and finally _____ the visiting champion 3–2.', options: ['won', 'beat', 'broke', 'scored'], answer: 1, explanationVi: 'Tân ngữ là đối thủ ("the visiting champion") → dùng "beat".' },
          { id: 'e1-a9', prompt: 'Nam _____ athletics on the stadium track every Thursday afternoon.', options: ['does', 'plays', 'goes', 'runs'], answer: 0, explanationVi: 'Môn "athletics" đi với động từ "do" → "does athletics".' },
          { id: 'e1-a10', prompt: 'He bought a _____ jacket before the winter trip to Sa Pa.', options: ['warm leather black', 'black warm leather', 'warm black leather', 'leather black warm'], answer: 2, explanationVi: 'OSASCOMP: Opinion (warm) → Colour (black) → Material (leather).' },
          { id: 'e1-a11', prompt: 'These sneakers look cool, but they do not _____ me — I need size 42.', options: ['match', 'suit', 'afford', 'fit'], answer: 3, explanationVi: 'Nói về vừa kích cỡ/số đo dùng "fit".' },
          { id: 'e1-a12', prompt: 'That is the department store _____ I bought my graduation suit.', options: ['who', 'which', 'where', 'when'], answer: 2, explanationVi: 'Danh từ nơi chốn "department store" + mệnh đề đầy đủ → "where".' },
          { id: 'e1-a13', prompt: 'Have you finished revising Unit 4 _____? The test starts tomorrow!', options: ['already', 'yet', 'just', 'since'], answer: 1, explanationVi: 'Câu nghi vấn HTHT đặt cuối câu → "yet".' },
          { id: 'e1-a14', prompt: 'We have practised for the speaking exam _____ two weeks.', options: ['since', 'ago', 'for', 'during'], answer: 2, explanationVi: 'Khoảng thời gian "two weeks" → dùng "for".' },
          { id: 'e1-a15', prompt: 'Everyone was _____ with the comedy because the ending was brilliant.', options: ['amusing', 'amusement', 'amused', 'amuse'], answer: 2, explanationVi: 'Mô tả cảm xúc của người ("Everyone was...") → tính từ đuôi -ed: "amused".' }
        ],
        partB: {
          notices: [
            {
              id: 'e1-b1-1',
              header: 'SCIENCE LAB NOTICE',
              body: 'All students must wear lab coats during experiments. No food or drinks are allowed inside.',
              options: [
                'Students can eat lunch in the lab if they wear a coat.',
                'Only water is allowed while doing science experiments.',
                'Students cannot bring snacks or beverages into the lab.'
              ],
              answer: 2,
              explanationVi: '"No food or drinks are allowed inside" đồng nghĩa không được mang đồ ăn/thức uống vào phòng thí nghiệm.'
            },
            {
              id: 'e1-b1-2',
              header: 'MESSAGE TO ANNA',
              body: 'Hi Anna, badminton starts at 5:30 instead of 5:00 today because the gym floor is wet. Bring your trainers! — Tom',
              options: [
                'Badminton practice is cancelled because of the wet floor.',
                'The badminton session will begin half an hour later today.',
                'Tom forgot to bring his trainers to the gym.'
              ],
              answer: 1,
              explanationVi: 'Từ 5:00 chuyển thành 5:30 → bắt đầu muộn hơn 30 phút (half an hour later).'
            },
            {
              id: 'e1-b1-3',
              header: 'CITY FASHION SHOP',
              body: 'Winter sale: 40% off wool jumpers and coats. Keep your receipt for exchanges within 14 days.',
              options: [
                'You need the receipt if you want to exchange an item.',
                'Every product in the shop is 40% cheaper.',
                'Customers can get a refund after one month.'
              ],
              answer: 0,
              explanationVi: '"Keep your receipt for exchanges within 14 days" → cần giữ hóa đơn để đổi đồ.'
            },
            {
              id: 'e1-b1-4',
              header: 'UNIVERSITY LIBRARY',
              body: 'Please return borrowed textbooks before 15 June to avoid a late fee.',
              options: [
                'Students can borrow textbooks for free after 15 June.',
                'Returning books after 15 June will cost extra money.',
                'The library closes on 15 June for cleaning.'
              ],
              answer: 1,
              explanationVi: '"avoid a late fee" nghĩa là nếu trả muộn sau 15/6 sẽ bị phạt tiền.'
            },
            {
              id: 'e1-b1-5',
              header: 'GALAXY CINEMA',
              body: 'Student tickets: half price on Tuesdays with a valid university ID card.',
              options: [
                'Students pay 50% less on Tuesdays if they show their ID.',
                'University students watch films for free every Tuesday.',
                'Half-price tickets are only available at weekends.'
              ],
              answer: 0,
              explanationVi: '"half price on Tuesdays with a valid ID" → giảm 50% vào thứ Ba khi xuất trình thẻ sinh viên.'
            }
          ],
          article: {
            title: 'How a Weekend Sports Club Changed My First Year',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'Starting at University',
                chip: 'Bắt đầu',
                paragraphs: [
                  'When I started my first year at university, I spent most evenings alone in my room studying grammar and vocabulary. Although my test scores were good, I often felt tired and missed my old school friends.',
                  'One Friday morning, a classmate invited me to join a weekend badminton club at the campus gym. At first, I hesitated because I had never played properly before.'
                ]
              },
              {
                heading: 'First Practice Session',
                chip: 'Buổi tập',
                paragraphs: [
                  'When I arrived at the court on Saturday, I was surprised to see players of every level — from beginners like me to experienced competitors. Nobody laughed when I missed the shuttlecock.',
                  'A senior student patiently taught me how to hold the racket and move my feet. By the end of the two-hour session, my T-shirt was wet, but I felt happier than I had all month.'
                ]
              },
              {
                heading: 'New Habits and Balance',
                chip: 'Thói quen',
                paragraphs: [
                  'Since that weekend, I have attended the club every Tuesday and Saturday. Playing sport twice a week has forced me to plan my homework earlier so that I never hand assignments in late.',
                  'Surprisingly, my English scores also improved. When I am relaxed and sleep well after exercise, I can remember new words much more easily during morning lectures.'
                ]
              },
              {
                heading: 'Advice for Freshmen',
                chip: 'Lời khuyên',
                paragraphs: [
                  'Last month, our club organised a friendly tournament with two nearby colleges. Our pair did not win the trophy, yet we enjoyed every rally and made new friends across the city.',
                  'If you feel stressed by exams, try stepping outside the library for a few hours. A simple hobby will give you energy and turn student life into an unforgettable experience.'
                ]
              }
            ],
            questions: [
              { id: 'e1-b4-1', prompt: 'What is the writer trying to do in this article?', options: ['Explain the strict rules of badminton.', 'Show how a hobby improved university life.', 'Advertise expensive sports equipment.', 'Complain about difficult English lectures.'], answer: 1, explanationVi: 'Cả bài chia sẻ việc tham gia CLB cầu lông giúp cải thiện tinh thần, kết bạn và học tập.' },
              { id: 'e1-b4-2', prompt: 'Why did the writer hesitate before joining the club?', options: ['The gym was too far from campus.', 'The club fee was very high.', 'The writer had no real experience with badminton.', 'The practice was on Sunday night.'], answer: 2, explanationVi: 'Đoạn 1: "I hesitated because I had never played properly before."' },
              { id: 'e1-b4-3', prompt: 'How did the writer feel at the end of the first session?', options: ['Disappointed and annoyed.', 'Tired but noticeably happier.', 'Nervous about the senior student.', 'Bored with the simple drills.'], answer: 1, explanationVi: 'Đoạn 2: "my T-shirt was wet, but I felt happier than I had all month."' },
              { id: 'e1-b4-4', prompt: 'According to the article, what happened to the writer’s studies?', options: ['Homework was handed in earlier and memory improved.', 'Test scores dropped because of late evenings.', 'The writer stopped studying English grammar.', 'The writer missed morning lectures twice a week.'], answer: 0, explanationVi: 'Đoạn 3: làm bài sớm hơn và nhớ từ vựng dễ hơn khi ngủ ngon sau khi tập.' },
              { id: 'e1-b4-5', prompt: 'Which title best fits this article?', options: ['How to Win Every Tournament', 'Why Studying Alone Works Best', 'Finding Balance Through Campus Sport', 'The Cheapest Gym Near Campus'], answer: 2, explanationVi: 'Ý chính là cân bằng cuộc sống sinh viên nhờ thể thao ở trường.' }
            ]
          },
          cloze: {
            title: 'Shopping Smart on a Student Budget',
            textWithGaps: 'Most university students enjoy wearing nice clothes, (1) _____ they usually do not have a lot of money to spend. One easy way to save cash is to wait until items are (2) _____ sale at the end of the season. Last month, I found a dark blue cotton jacket in a small boutique (3) _____ sells quality second-hand fashion. It looked almost new and only cost £12 — a real (4) _____! Before paying, I always check the clothes carefully and keep the (5) _____ in case I need to return anything later.',
            questions: [
              { id: 'e1-b5-1', prompt: 'Gap (1)', options: ['because', 'so', 'but', 'if'], answer: 2, explanationVi: 'Hai vế tương phản (thích mặc đẹp — nhưng không nhiều tiền) → "but".' },
              { id: 'e1-b5-2', prompt: 'Gap (2)', options: ['in', 'on', 'at', 'by'], answer: 1, explanationVi: 'Cụm cố định "on sale" (đang giảm giá).' },
              { id: 'e1-b5-3', prompt: 'Gap (3)', options: ['who', 'where', 'which', 'whose'], answer: 2, explanationVi: 'Thay cho danh từ vật/cửa hàng đóng vai trò CHỦ NGỮ của động từ "sells" → dùng "which".' },
              { id: 'e1-b5-4', prompt: 'Gap (4)', options: ['refund', 'bargain', 'receipt', 'discount'], answer: 1, explanationVi: '"a real bargain" = một món hời thực sự giá tốt.' },
              { id: 'e1-b5-5', prompt: 'Gap (5)', options: ['ticket', 'bill', 'menu', 'receipt'], answer: 3, explanationVi: 'Hóa đơn mua quần áo để đổi/trả hàng dùng "receipt".' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e1-c1-1',
              type: 'Comparison',
              original: 'This leather jacket is more expensive than the denim jacket.',
              leadIn: 'The denim jacket is not',
              tail: 'this leather jacket.',
              accepted: ['as expensive as', 'so expensive as'],
              sampleAnswer: 'The denim jacket is not as expensive as this leather jacket.',
              explanationVi: 'So sánh hơn "more expensive than" đổi sang so sánh bằng phủ định: "not as expensive as".'
            },
            {
              id: 'e1-c1-2',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'She started playing volleyball three years ago.',
              leadIn: 'She has',
              tail: 'for three years.',
              accepted: ['played volleyball'],
              sampleAnswer: 'She has played volleyball for three years.',
              explanationVi: '"started + V-ing + X ago" → "have/has + V3 + for X".'
            },
            {
              id: 'e1-c1-3',
              type: 'Relative Clauses',
              original: 'I visited a museum. It had amazing old paintings.',
              leadIn: 'I visited a museum',
              tail: 'old paintings.',
              accepted: ['which had amazing', 'that had amazing'],
              sampleAnswer: 'I visited a museum which had amazing old paintings.',
              explanationVi: 'Bỏ "It" chỉ vật, nối bằng đại từ quan hệ "which" (hoặc "that").'
            },
            {
              id: 'e1-c1-4',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'The last time Nam went to the cinema was in January.',
              leadIn: "Nam hasn't",
              tail: 'since January.',
              accepted: ['been to the cinema', 'gone to the cinema'],
              sampleAnswer: "Nam hasn't been to the cinema since January.",
              explanationVi: '"The last time ... was in [mốc]" → "hasn\'t been to ... since [mốc]".'
            },
            {
              id: 'e1-c1-5',
              type: 'Relative Clauses',
              original: 'That is the gym. Our class plays basketball there.',
              leadIn: 'That is the gym',
              tail: 'basketball.',
              accepted: ['where our class plays'],
              sampleAnswer: 'That is the gym where our class plays basketball.',
              explanationVi: 'Thay "there" chỉ nơi chốn bằng "where" (KHÔNG giữ lại từ "there").'
            }
          ],
          writing: {
            id: 'e1-c2',
            kind: 'Email',
            title: 'Write an email to your friend about a new club',
            situationVi: 'Bạn vừa tham gia một câu lạc bộ thể thao/sở thích mới ở trường.',
            promptEn: 'Write an email (35–45 words) to your friend Nam. In your email, you should:',
            bullets: [
              'tell him which club you have joined',
              'say when and where you practise',
              'invite him to come with you next week'
            ],
            outline: [
              { step: '1. Mở đầu & hỏi thăm', words: '5–6 từ', tense: 'Hiện tại đơn', guideVi: 'Chào Nam ngắn gọn + câu hỏi thăm tự nhiên ("Hi Nam, How are you?").' },
              { step: '2. Ý 1 — Tên CLB vừa tham gia', words: '9–10 từ', tense: 'Hiện tại hoàn thành', guideVi: 'Dùng "I have joined the ... club this term." để nêu trải nghiệm gần đây.' },
              { step: '3. Ý 2 — Lịch tập & lợi ích', words: '14–16 từ', tense: 'Hiện tại đơn', guideVi: 'Nêu thứ/địa điểm ("We practise every ... at ...") và 1 câu lợi ích ngắn.' },
              { step: '4. Ý 3 — Lời mời & ký tên', words: '9–11 từ', tense: 'Câu hỏi mời', guideVi: 'Mời đi cùng ("Would you like to come next week?") + "Best, [Tên bạn]".' }
            ],
            skeleton: 'Hi Nam,\nHow are you? I have joined the [tên CLB] this term. We practise every [ngày/giờ] at the [địa điểm]. It helps me [lợi ích]. Would you like to come next week?\nBest,\n[Tên bạn]',
            sampleEn: 'Hi Nam, How are you? I have joined the university badminton club this term. We practise every Tuesday and Thursday at the indoor gym. It helps me stay fit and meet great friends. Would you like to come next week? Best, Linh',
            sampleVi: 'Chào Nam, bạn khỏe không? Kỳ này mình đã tham gia CLB cầu lông của trường. Bọn mình tập thứ Ba và thứ Năm hàng tuần ở nhà tập. Nó giúp mình khỏe và quen nhiều bạn tốt. Tuần sau bạn đi cùng nhé? Thân mến, Linh.',
            phrases: [
              { en: 'I have joined the ... club', vi: 'mình đã tham gia câu lạc bộ ...' },
              { en: 'We practise every ... at ...', vi: 'bọn mình tập vào mỗi ... tại ...' },
              { en: 'Would you like to come next week?', vi: 'tuần sau bạn muốn đi cùng không?' }
            ]
          }
        }
      },
      {
        id: 'exam-2',
        code: 'DE02',
        group: 'base',
        title: 'Đề Thi Thử Cuối Kỳ 02',
        subtitle: 'Unit 1–4 nâng cao · PET Reading + Postcard 35–45 từ',
        defaultMinutes: 55,
        partA: [
          { id: 'e2-a1', prompt: 'My sister rarely _____ fast food because she prefers home-cooked meals.', options: ['eat', 'eats', 'is eating', 'ate'], answer: 1, explanationVi: '"rarely" chỉ thói quen → Hiện tại đơn ngôi thứ 3 số ít: "eats".' },
          { id: 'e2-a2', prompt: 'At the moment, our class _____ a project about healthy lifestyles.', options: ['does', 'did', 'is doing', 'has done'], answer: 2, explanationVi: '"At the moment" → Hiện tại tiếp diễn "is doing".' },
          { id: 'e2-a3', prompt: 'Are you interested in _____ a new foreign language this summer?', options: ['learn', 'learning', 'to learn', 'learned'], answer: 1, explanationVi: 'Sau giới từ "in" luôn dùng V-ing → "learning".' },
          { id: 'e2-a4', prompt: 'We took a taxi _____ we were already late for the speaking exam.', options: ['although', 'but', 'so', 'because'], answer: 3, explanationVi: 'Vế sau nêu nguyên nhân → dùng "because".' },
          { id: 'e2-a5', prompt: 'Students eat lunch together in the school _____ between classes.', options: ['canteen', 'library', 'office', 'pitch'], answer: 0, explanationVi: 'Ăn trưa ở căng tin ("canteen").' },
          { id: 'e2-a6', prompt: 'The young athlete trained hard and _____ a national swimming record.', options: ['won', 'beat', 'broke', 'failed'], answer: 2, explanationVi: 'Cụm collocation chuẩn: "break a record" (phá kỷ lục).' },
          { id: 'e2-a7', prompt: 'It rained heavily outside, so we decided to stay _____ and watch a film.', options: ['out', 'in', 'up', 'off'], answer: 1, explanationVi: '"stay in" = ở nhà, không ra ngoài.' },
          { id: 'e2-a8', prompt: 'What _____ you doing at 8 p.m. last night when I knocked on your door?', options: ['did', 'was', 'were', 'are'], answer: 2, explanationVi: 'Thì Quá khứ tiếp diễn với chủ ngữ "you" dùng "were".' },
          { id: 'e2-a9', prompt: 'Yesterday I _____ to the market, bought some fruit and went home.', options: ['walk', 'walked', 'was walking', 'have walked'], answer: 1, explanationVi: 'Chuỗi hành động đã hoàn tất trong quá khứ ("Yesterday") → "walked".' },
          { id: 'e2-a10', prompt: 'That blue shirt really _____ you — it makes you look very smart!', options: ['fits', 'matches', 'suits', 'costs'], answer: 2, explanationVi: 'Hợp màu/phong cách với người dùng "suit".' },
          { id: 'e2-a11', prompt: 'Online courses are often _____ than traditional weekend workshops.', options: ['convenient', 'more convenient', 'most convenient', 'as convenient'], answer: 1, explanationVi: 'So sánh hơn tính từ dài có "than" → "more convenient".' },
          { id: 'e2-a12', prompt: 'The actor _____ won the best prize is only nineteen years old.', options: ['which', 'where', 'who', 'whose'], answer: 2, explanationVi: '"The actor" chỉ người → "who".' },
          { id: 'e2-a13', prompt: 'I have lived in Hanoi _____ I started university in 2023.', options: ['for', 'since', 'ago', 'last'], answer: 1, explanationVi: 'Theo sau là mốc thời gian bắt đầu (mệnh đề quá khứ) → "since".' },
          { id: 'e2-a14', prompt: 'The thriller was so _____ that I could not stop watching until midnight.', options: ['gripped', 'gripping', 'grip', 'grips'], answer: 1, explanationVi: 'Mô tả tính chất bộ phim → tính từ đuôi -ing: "gripping" (cuốn hút).' },
          { id: 'e2-a15', prompt: 'Our class had an _____ evening at the outdoor music festival.', options: ['enjoy', 'enjoyment', 'enjoyable', 'enjoyed'], answer: 2, explanationVi: 'Trước danh từ "evening" cần tính từ mô tả sự việc → "enjoyable".' }
        ],
        partB: {
          notices: [
            {
              id: 'e2-b1-1',
              header: 'SPORTS CENTRE OFFER',
              body: 'Join our gym before Friday and pay no membership fee for your first month.',
              options: [
                'Members who join before Friday get one month free.',
                'The sports centre is free for everyone all year.',
                'You must pay double after Friday.'
              ],
              answer: 0,
              explanationVi: '"pay no membership fee for your first month" = miễn phí tháng đầu.'
            },
            {
              id: 'e2-b1-2',
              header: 'TEXT MESSAGE — FROM MAI',
              body: 'Sorry, I missed the bus. Please wait for me outside the bookshop instead of the café. I will arrive in 10 minutes.',
              options: [
                'Mai wants to meet inside the café in 10 minutes.',
                'Mai has changed the meeting place to the bookshop.',
                'Mai is going home because she missed the bus.'
              ],
              answer: 1,
              explanationVi: '"outside the bookshop instead of the café" → đổi điểm hẹn sang trước hiệu sách.'
            },
            {
              id: 'e2-b1-3',
              header: 'CHANGING ROOMS',
              body: 'Maximum of 4 items per customer. Please leave unwanted clothes on the rack outside.',
              options: [
                'Customers can try on as many clothes as they like.',
                'Only four people may enter the shop at once.',
                'You may take up to four pieces into the changing room.'
              ],
              answer: 2,
              explanationVi: '"Maximum of 4 items per customer" = tối đa 4 món đồ mỗi lần thử.'
            },
            {
              id: 'e2-b1-4',
              header: 'PHOTO COMPETITION',
              body: 'Send your entries by email before 30 May. Winners will be announced on the school website.',
              options: [
                'Photos should be printed and handed in at the office.',
                'Results will appear online after the competition closes.',
                'The deadline for emailing photos is in June.'
              ],
              answer: 1,
              explanationVi: '"announced on the school website" → kết quả được công bố trên mạng.'
            },
            {
              id: 'e2-b1-5',
              header: 'NOTE ON KITCHEN DOOR',
              body: 'David — dinner is in the fridge. Just heat it up for 3 minutes. I am at my yoga class until 8 p.m. — Mum',
              options: [
                'David needs to cook dinner from fresh food tonight.',
                'Mum is coming home before 8 p.m. to eat with David.',
                'David should warm up the meal that Mum prepared.'
              ],
              answer: 2,
              explanationVi: '"heat it up for 3 minutes" → hâm nóng bữa tối đã chuẩn bị sẵn.'
            }
          ],
          article: {
            title: 'Why I Stopped Buying Clothes Every Weekend',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'My Old Shopping Habit',
                chip: 'Thói quen cũ',
                paragraphs: [
                  'Two years ago, shopping was my favourite leisure activity. Whenever I felt bored after classes, I visited the nearest department store and looked for cheap T-shirts or trendy jackets on sale.',
                  'Soon, my wardrobe was completely full. Yet every morning before university, I still complained that I had nothing good to wear.'
                ]
              },
              {
                heading: 'The Turning Point',
                chip: 'Bước ngoặt',
                paragraphs: [
                  'One day, while I was cleaning my room, I found five striped tops with the price tags still on them. I realised I had spent half of my monthly allowance on clothes I never actually wore.',
                  'That evening, I watched a short documentary about fast fashion and the environment. It left a strong impression on me, so I decided to change my habit for one whole semester.'
                ]
              },
              {
                heading: 'Simple Rules That Worked',
                chip: 'Quy tắc',
                paragraphs: [
                  'I made three easy rules: never buy an item without trying it on, wait 24 hours before ordering online, and choose simple cotton or denim pieces that match what I already own.',
                  'Because I bought fewer items, I could afford slightly better quality. My grey wool jumper has survived two winters and still looks smart.'
                ]
              },
              {
                heading: 'What I Gained',
                chip: 'Kết quả',
                paragraphs: [
                  'After six months, I saved enough money to buy train tickets for a weekend trip to Da Lat with my best friends. Looking back, experiences made me far happier than extra bags of clothes.',
                  'I still enjoy browsing shop windows sometimes, but now I only spend money on things that truly fit my style and my life.'
                ]
              }
            ],
            questions: [
              { id: 'e2-b4-1', prompt: 'What was the writer’s problem two years ago?', options: ['There were no shops near the university.', 'Buying lots of cheap clothes still left nothing good to wear.', 'The writer worked all weekend at a department store.', 'Every item the writer bought was too large.'], answer: 1, explanationVi: 'Đoạn 1: tủ đầy đồ nhưng sáng nào vẫn than không có gì đẹp để mặc.' },
              { id: 'e2-b4-2', prompt: 'What made the writer decide to change?', options: ['A friend stole some striped tops.', 'Finding unworn clothes and watching a documentary.', 'Moving to a smaller dormitory room.', 'Losing a wallet inside a shopping mall.'], answer: 1, explanationVi: 'Đoạn 2: thấy 5 áo chưa cắt mác và xem phim tài liệu về thời trang nhanh.' },
              { id: 'e2-b4-3', prompt: 'Which of these is one of the writer’s new shopping rules?', options: ['Only shop during winter sales.', 'Borrow all clothes from roommates.', 'Wait a full day before buying things online.', 'Never buy cotton or denim clothes.'], answer: 2, explanationVi: 'Đoạn 3: "wait 24 hours before ordering online".' },
              { id: 'e2-b4-4', prompt: 'How did the writer use the saved money?', options: ['To pay for a new smartphone.', 'To take a weekend train trip with friends.', 'To buy five more jumpers.', 'To join a film school.'], answer: 1, explanationVi: 'Đoạn 4: mua vé tàu đi Đà Lạt cuối tuần cùng bạn thân.' },
              { id: 'e2-b4-5', prompt: 'How does the writer feel about shopping now?', options: ['More thoughtful and focused on quality.', 'Completely afraid of entering shops.', 'Sad about missing weekend sales.', 'Proud of buying the cheapest clothes possible.'], answer: 0, explanationVi: 'Câu cuối: chỉ mua những món thực sự phù hợp và chất lượng.' }
            ]
          },
          cloze: {
            title: 'A Relaxing Evening at the Open-Air Cinema',
            textWithGaps: 'Last Friday, my friends and I went to an outdoor cinema in the city park. It was my first time watching a movie under the stars, and I was really excited (1) _____ it! We arrived early (2) _____ we wanted to get good seats near the screen. The film was an amusing comedy (3) _____ made everyone laugh out loud. I have never seen a (4) _____ enjoyable movie night this year. If the weather stays nice next week, we will definitely go (5) _____ again.',
            questions: [
              { id: 'e2-b5-1', prompt: 'Gap (1)', options: ['of', 'with', 'about', 'at'], answer: 2, explanationVi: 'Tính từ cảm xúc "excited about something".' },
              { id: 'e2-b5-2', prompt: 'Gap (2)', options: ['because', 'but', 'although', 'unless'], answer: 0, explanationVi: 'Nêu lý do đến sớm → dùng "because".' },
              { id: 'e2-b5-3', prompt: 'Gap (3)', options: ['who', 'where', 'which', 'when'], answer: 2, explanationVi: 'Thay cho "an amusing comedy" (vật/bộ phim) → "which".' },
              { id: 'e2-b5-4', prompt: 'Gap (4)', options: ['more', 'most', 'much', 'very'], answer: 0, explanationVi: 'So sánh hơn với "enjoyable" sau "never seen a ...": "more enjoyable".' },
              { id: 'e2-b5-5', prompt: 'Gap (5)', options: ['back', 'away', 'over', 'in'], answer: 0, explanationVi: '"go back again" = quay lại thêm lần nữa.' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e2-c1-1',
              type: 'Comparison',
              original: 'No student in my class runs faster than Tuan.',
              leadIn: 'Tuan is',
              tail: 'runner in my class.',
              accepted: ['the fastest'],
              sampleAnswer: 'Tuan is the fastest runner in my class.',
              explanationVi: '"No student ... runs faster than X" → so sánh nhất "the fastest".'
            },
            {
              id: 'e2-c1-2',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'I have never visited a theme park before.',
              leadIn: 'This is the first time I',
              tail: 'a theme park.',
              accepted: ['have visited', 'have ever visited', "ve visited", "'ve visited", "ve ever visited", "'ve ever visited"],
              sampleAnswer: 'This is the first time I have visited a theme park.',
              explanationVi: '"have never V3 before" ⟺ "This is the first time S + have/has (ever) V3".'
            },
            {
              id: 'e2-c1-3',
              type: 'Relative Clauses',
              original: 'I met a friendly guide. She spoke three languages.',
              leadIn: 'I met a friendly guide',
              tail: 'three languages.',
              accepted: ['who spoke', 'that spoke'],
              sampleAnswer: 'I met a friendly guide who spoke three languages.',
              explanationVi: 'Danh từ chỉ người "a friendly guide" → thay "She" bằng "who" (hoặc "that").'
            },
            {
              id: 'e2-c1-4',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'We began studying at this university in 2024.',
              leadIn: 'We have',
              tail: 'since 2024.',
              accepted: ['studied at this university'],
              sampleAnswer: 'We have studied at this university since 2024.',
              explanationVi: '"began + V-ing + in [năm]" → "have/has + V3 + since [năm]".'
            },
            {
              id: 'e2-c1-5',
              type: 'Comparison',
              original: 'Going to the cinema is more expensive than watching at home.',
              leadIn: 'Watching at home is not',
              tail: 'going to the cinema.',
              accepted: ['as expensive as', 'so expensive as'],
              sampleAnswer: 'Watching at home is not as expensive as going to the cinema.',
              explanationVi: 'Đảo chủ ngữ, đổi sang so sánh bằng phủ định "not as expensive as".'
            }
          ],
          writing: {
            id: 'e2-c2',
            kind: 'Postcard',
            title: 'Write a postcard from a weekend trip',
            situationVi: 'Bạn đang đi chơi cuối tuần ở Đà Lạt cùng các bạn cùng lớp.',
            promptEn: 'Write a postcard (35–45 words) to your friend Hoa. In your postcard, you should:',
            bullets: [
              'say where you are and who you are with',
              'tell her what you did yesterday (shopping / sightseeing)',
              'say what you plan to do tomorrow'
            ],
            outline: [
              { step: '1. Lời chào & Ý 1 (Nơi chốn + đi cùng ai)', words: '12–14 từ', tense: 'Hiện tại tiếp diễn', guideVi: 'Mở bằng "Dear Hoa, I am having an amazing weekend in ... with ...".' },
              { step: '2. Ý 2 — Hoạt động hôm qua', words: '12–14 từ', tense: 'Quá khứ đơn', guideVi: 'Kể 2 hành động ngắn nối bằng "and" ("Yesterday we visited ... and bought ...").' },
              { step: '3. Ý 3 — Kế hoạch ngày mai', words: '8–9 từ', tense: 'Hiện tại tiếp diễn (tương lai gần)', guideVi: 'Nói dự định rõ ràng ("Tomorrow we are watching/visiting ...").' },
              { step: '4. Câu kết & ký tên', words: '6–7 từ', tense: 'Cụm cố định', guideVi: 'Dùng câu quen thuộc "Wish you were here! Love, [Tên bạn]".' }
            ],
            skeleton: 'Dear Hoa,\nI am having a great weekend in [nơi chốn] with [ai]. Yesterday we [hoạt động quá khứ]. Tomorrow we are [kế hoạch]. Wish you were here!\nLove,\n[Tên bạn]',
            sampleEn: 'Dear Hoa, I am having an amazing weekend in Da Lat with my classmates. Yesterday we visited the night market and bought warm wool jumpers on sale. Tomorrow we are watching a comedy film together. Wish you were here! Love, Minh',
            sampleVi: 'Hoa thân mến, mình đang có cuối tuần tuyệt vời ở Đà Lạt với các bạn cùng lớp. Hôm qua bọn mình đi chợ đêm và mua áo len ấm đang giảm giá. Ngày mai bọn mình sẽ cùng xem phim hài. Ước gì bạn ở đây! Thân, Minh.',
            phrases: [
              { en: 'I am having an amazing weekend in ...', vi: 'mình đang có cuối tuần tuyệt vời ở ...' },
              { en: 'Yesterday we visited ... and bought ...', vi: 'hôm qua bọn mình đã ghé ... và mua ...' },
              { en: 'Wish you were here!', vi: 'ước gì bạn có mặt ở đây!' }
            ]
          }
        }
      },

      /* ===== ĐỀ 03: Unit 1–2 (Trường học & Thể thao) · Note 35–45 từ ===== */
      {
        id: 'exam-3',
        code: 'DE03',
        group: 'extra',
        title: 'Đề Thi Thử Cuối Kỳ 03',
        subtitle: 'Unit 1–2 trọng tâm · Trường học & Thể thao + Note 35–45 từ',
        defaultMinutes: 50,
        partA: [
          { id: 'e3-a1', prompt: 'My roommate _____ early every morning to revise vocabulary before class.', options: ['get up', 'gets up', 'is getting up', 'got up'], answer: 1, explanationVi: '"every morning" là thói quen → Hiện tại đơn ngôi thứ 3 số ít: "gets up".' },
          { id: 'e3-a2', prompt: 'Listen! The school choir _____ in the main hall right now.', options: ['practises', 'is practising', 'practised', 'practise'], answer: 1, explanationVi: 'Dấu hiệu "Listen!" + "right now" → Hiện tại tiếp diễn "is practising".' },
          { id: 'e3-a3', prompt: 'Tuan avoids _____ sugary drinks during the football season.', options: ['drink', 'to drink', 'drinking', 'drank'], answer: 2, explanationVi: 'Sau động từ "avoid" luôn dùng danh động từ V-ing → "drinking".' },
          { id: 'e3-a4', prompt: 'Please turn _____ your mobile phone before entering the science lab.', options: ['on', 'in', 'off', 'up'], answer: 2, explanationVi: '"turn off" = tắt điện thoại.' },
          { id: 'e3-a5', prompt: 'I checked the timetable carefully, _____ I still missed the morning bus.', options: ['so', 'because', 'but', 'and'], answer: 2, explanationVi: 'Hai vế tương phản nghĩa (kiểm tra kỹ — vẫn lỡ xe) → dùng "but".' },
          { id: 'e3-a6', prompt: '_____ the maths assignment was hard, we finished it together before dinner.', options: ['Because', 'Although', 'Despite', 'So'], answer: 1, explanationVi: 'Phía sau là mệnh đề đầy đủ mang nghĩa nhượng bộ → dùng "Although".' },
          { id: 'e3-a7', prompt: 'Where can new students ask for their campus ID cards? At the _____.', options: ['canteen', 'reception', 'playground', 'track'], answer: 1, explanationVi: 'Quầy tiếp đón & hướng dẫn sinh viên là "reception".' },
          { id: 'e3-a8', prompt: 'Did your sister _____ in the charity marathon last Sunday?', options: ['join', 'stay', 'hand', 'give'], answer: 0, explanationVi: 'Cụm động từ "join in" = tham gia vào hoạt động/cuộc thi.' },
          { id: 'e3-a9', prompt: 'We _____ gymnastics on Mondays and go swimming on Fridays.', options: ['play', 'go', 'do', 'make'], answer: 2, explanationVi: '"gymnastics" đi với động từ "do".' },
          { id: 'e3-a10', prompt: 'The referee blew the whistle while the players _____ for the corner kick.', options: ['prepare', 'prepared', 'were preparing', 'are preparing'], answer: 2, explanationVi: 'Hành động nền kéo dài sau "while" trong quá khứ → "were preparing".' },
          { id: 'e3-a11', prompt: 'Last Friday, Hoa _____ her first tennis tournament at the city court.', options: ['beat', 'won', 'defeated', 'broke'], answer: 1, explanationVi: 'Tân ngữ là giải đấu ("tournament") → dùng "won".' },
          { id: 'e3-a12', prompt: 'He trained every evening because he wanted to get _____ the basketball team.', options: ['in', 'on', 'at', 'by'], answer: 0, explanationVi: '"get in" = được nhận vào đội tuyển.' },
          { id: 'e3-a13', prompt: 'The two boxers walked into the _____ after their names were called.', options: ['pitch', 'court', 'track', 'ring'], answer: 3, explanationVi: 'Sàn đấu quyền anh (boxing) gọi là "ring".' },
          { id: 'e3-a14', prompt: 'Lan _____ her biology report yet because her laptop stopped working.', options: ['didn’t finish', 'hasn’t finished', 'doesn’t finish', 'wasn’t finishing'], answer: 1, explanationVi: 'Có "yet" ở cuối câu phủ định → thì Hiện tại hoàn thành "hasn’t finished".' },
          { id: 'e3-a15', prompt: 'Good athletes always show _____ for both their teammates and opponents.', options: ['respect', 'record', 'defeat', 'luck'], answer: 0, explanationVi: '"show respect for" = bày tỏ sự tôn trọng.' }
        ],
        partB: {
          notices: [
            {
              id: 'e3-b1-1',
              header: 'SWIMMING POOL RULE',
              body: 'All swimmers must take a shower before entering the pool. Swim caps are required in deep lanes.',
              options: [
                'Only beginners have to shower before swimming.',
                'You need to wash first and wear a cap in deep lanes.',
                'Swim caps are forbidden in the deep section.'
              ],
              answer: 1,
              explanationVi: 'Thông báo yêu cầu tắm trước khi xuống bể và đội mũ bơi ở làn sâu.'
            },
            {
              id: 'e3-b1-2',
              header: 'HOMEWORK NOTICE — ROOM 204',
              body: 'Students must hand in their Unit 2 essays by 5 p.m. Thursday. Late work will lose two marks.',
              options: [
                'Essays handed in after Thursday lose two marks.',
                'No essays are accepted after Tuesday.',
                'Students may email essays on Friday with no penalty.'
              ],
              answer: 0,
              explanationVi: '"Late work will lose two marks" = nộp muộn sau hạn thứ Năm bị trừ 2 điểm.'
            },
            {
              id: 'e3-b1-3',
              header: 'MESSAGE FROM KHOA',
              body: 'Hey Bao, I left my blue racket in your locker after class. Could you bring it to the gym at 4:30? Thanks!',
              options: [
                'Khoa wants Bao to leave the racket inside the locker.',
                'Khoa asks Bao to bring his racket to the gym later.',
                'Bao forgot his racket in Khoa’s classroom.'
              ],
              answer: 1,
              explanationVi: 'Khoa nhờ Bảo mang cây vợt xanh tới nhà tập lúc 4h30.'
            },
            {
              id: 'e3-b1-4',
              header: 'SPORTS DAY VOLUNTEERS',
              body: 'Sign up at reception before Monday if you want to help guide visiting teams. Free T-shirt and lunch included.',
              options: [
                'Volunteers must pay for their lunch and T-shirt.',
                'You should register at reception by the start of the week.',
                'Visiting teams need to sign up at reception.'
              ],
              answer: 1,
              explanationVi: '"before Monday" = đăng ký trước thứ Hai (đầu tuần) tại quầy lễ tân.'
            },
            {
              id: 'e3-b1-5',
              header: 'RUNNING TRACK UPDATE',
              body: 'Track lanes 1–3 are closed today for painting. Runners may use lanes 4–6 until 7 p.m.',
              options: [
                'The entire running track is closed all day.',
                'Part of the track is still open for runners until evening.',
                'You can only run on lanes 1–3 after 7 p.m.'
              ],
              answer: 1,
              explanationVi: 'Làn 1–3 đóng nhưng làn 4–6 vẫn mở đến 7h tối.'
            }
          ],
          article: {
            title: 'From Nervous Beginner to Campus Swimming Captain',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'Afraid of Deep Water',
                chip: 'Khởi đầu',
                paragraphs: [
                  'When Duc arrived at university, he could barely swim across the shallow end of a pool. In high school, he had always chosen table tennis because deep water made him feel anxious.',
                  'Everything changed when his doctor recommended swimming to fix back pain caused by sitting at a desk for long hours.'
                ]
              },
              {
                heading: 'Learning Step by Step',
                chip: 'Rèn luyện',
                paragraphs: [
                  'He signed up for a morning beginner course at the university pool. During the first month, he practised breathing exercises and simple kicks while holding a foam board.',
                  'Instead of comparing himself with faster swimmers, Duc set one small goal each week: first twenty metres without stopping, then fifty, and finally a full hundred.'
                ]
              },
              {
                heading: 'Joining the Team',
                chip: 'Đội tuyển',
                paragraphs: [
                  'By his second year, he had become confident enough to join the university relay squad. Early 6 a.m. sessions were tough in winter, yet his teammates always cheered loudly and pushed him to finish every lap.',
                  'He also discovered that regular exercise improved his concentration in morning physics lectures.'
                ]
              },
              {
                heading: 'Passing It On',
                chip: 'Lan tỏa',
                paragraphs: [
                  'Last semester, the coach invited Duc to lead the club as team captain. Now he spends every Saturday afternoon helping nervous freshmen take their first strokes.',
                  'Whenever someone says they are too old to learn a sport, Duc laughs and points to the shallow lane where his own journey began.'
                ]
              }
            ],
            questions: [
              { id: 'e3-b4-1', prompt: 'Why did Duc decide to start swimming at university?', options: ['His friends forced him to join a contest.', 'His doctor advised it to help with back pain.', 'The table tennis club had closed down.', 'He wanted to win a scholarship immediately.'], answer: 1, explanationVi: 'Đoạn 1: bác sĩ khuyên đi bơi để cải thiện đau lưng.' },
              { id: 'e3-b4-2', prompt: 'How did Duc make progress during his beginner course?', options: ['By racing against the fastest students.', 'By training only once a month.', 'By setting small weekly distance goals.', 'By reading swimming books instead of practising.'], answer: 2, explanationVi: 'Đoạn 2: đặt từng mục tiêu khoảng cách nhỏ mỗi tuần (20m → 50m → 100m).' },
              { id: 'e3-b4-3', prompt: 'What helped Duc survive the cold 6 a.m. practices?', options: ['Support and encouragement from his teammates.', 'He received free gear after every lap.', 'The water was always heated to 40 degrees.', 'The coach cancelled winter training.'], answer: 0, explanationVi: 'Đoạn 3: đồng đội luôn cổ vũ nhiệt tình.' },
              { id: 'e3-b4-4', prompt: 'What does Duc do on Saturday afternoons now?', options: ['He teaches nervous new students how to start swimming.', 'He plays table tennis in the main hall.', 'He repairs broken swim boards.', 'He watches sports documentaries at home.'], answer: 0, explanationVi: 'Đoạn 4: hướng dẫn các tân sinh viên còn rụt rè tập bơi.' },
              { id: 'e3-b4-5', prompt: 'What is the main message of this article?', options: ['Only teenagers should learn water sports.', 'Steady effort can turn a weakness into a strength.', 'Team captains never feel tired in the morning.', 'Table tennis is better than swimming for health.'], answer: 1, explanationVi: 'Cả bài nhấn mạnh sự kiên trì từng bước giúp biến điểm yếu thành thế mạnh.' }
            ]
          },
          cloze: {
            title: 'Tips for Staying Focused Before Midterms',
            textWithGaps: 'Many students start revising with great energy, (1) _____ they quickly lose focus after ten minutes. First, put your phone in another room so that constant messages do not stop you (2) _____ working. Second, keep a glass of water on your desk (3) _____ you do not have to walk to the kitchen every half hour. Taking a short five-minute break after forty minutes of study also makes your brain far (4) _____ active. Remember to sleep well the night before the test instead of staying (5) _____ all night.',
            questions: [
              { id: 'e3-b5-1', prompt: 'Gap (1)', options: ['so', 'because', 'but', 'and'], answer: 2, explanationVi: 'Tương phản giữa bắt đầu hăng hái và nhanh mất tập trung → "but".' },
              { id: 'e3-b5-2', prompt: 'Gap (2)', options: ['from', 'in', 'to', 'at'], answer: 0, explanationVi: 'Cấu trúc "stop someone from + V-ing" (ngăn ai làm gì).' },
              { id: 'e3-b5-3', prompt: 'Gap (3)', options: ['although', 'so', 'unless', 'but'], answer: 1, explanationVi: 'Vế sau nêu mục đích/kết quả → dùng "so".' },
              { id: 'e3-b5-4', prompt: 'Gap (4)', options: ['more', 'most', 'much', 'very'], answer: 0, explanationVi: 'So sánh hơn sau từ nhấn mạnh "far": "far more active".' },
              { id: 'e3-b5-5', prompt: 'Gap (5)', options: ['in', 'up', 'off', 'down'], answer: 1, explanationVi: '"stay up all night" = thức trắng cả đêm.' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e3-c1-1',
              type: 'Comparison',
              original: 'Running outdoors is healthier than running on a machine.',
              leadIn: 'Running on a machine is not',
              tail: 'running outdoors.',
              accepted: ['as healthy as', 'so healthy as'],
              sampleAnswer: 'Running on a machine is not as healthy as running outdoors.',
              explanationVi: 'So sánh hơn đổi sang so sánh bằng phủ định: "not as healthy as".'
            },
            {
              id: 'e3-c1-2',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'Duc started swimming two years ago.',
              leadIn: 'Duc has',
              tail: 'for two years.',
              accepted: ['swum', 'been swimming'],
              sampleAnswer: 'Duc has swum for two years.',
              explanationVi: '"started + V-ing + X ago" → "has + V3 (swum) + for X".'
            },
            {
              id: 'e3-c1-3',
              type: 'Relative Clauses',
              original: 'I know a coach. He trained our college relay team.',
              leadIn: 'I know a coach',
              tail: 'our college relay team.',
              accepted: ['who trained', 'that trained'],
              sampleAnswer: 'I know a coach who trained our college relay team.',
              explanationVi: 'Bỏ "He" chỉ người, nối bằng "who" (hoặc "that").'
            },
            {
              id: 'e3-c1-4',
              type: 'Comparison',
              original: 'No hall in our campus is larger than Hall B.',
              leadIn: 'Hall B is',
              tail: 'hall in our campus.',
              accepted: ['the largest'],
              sampleAnswer: 'Hall B is the largest hall in our campus.',
              explanationVi: '"No + N ... is larger than A" → so sánh nhất "the largest".'
            },
            {
              id: 'e3-c1-5',
              type: 'Relative Clauses',
              original: 'This is the science lab. We practise experiments there.',
              leadIn: 'This is the science lab',
              tail: 'experiments.',
              accepted: ['where we practise', 'where we practice'],
              sampleAnswer: 'This is the science lab where we practise experiments.',
              explanationVi: 'Thay "there" chỉ nơi chốn bằng "where" và bỏ hẳn từ "there".'
            }
          ],
          writing: {
            id: 'e3-c2',
            kind: 'Note',
            title: 'Write a note to your roommate about badminton practice',
            situationVi: 'Chiều nay bạn có buổi tập cầu lông nhưng quên mất cây vợt ở phòng.',
            promptEn: 'Write a note (35–45 words) to your roommate Huy. In your note, you should:',
            bullets: [
              'tell him what you need to borrow',
              'say when and where you will meet him',
              'thank him and promise to return it tonight'
            ],
            outline: [
              { step: '1. Mở đầu nhanh', words: '3–5 từ', tense: 'Hiện tại', guideVi: 'Ghi chú thân mật cho bạn cùng phòng ("Hi Huy,").' },
              { step: '2. Ý 1 — Đồ cần mượn & lý do', words: '14–16 từ', tense: 'Hiện tại / HTHT', guideVi: 'Nêu rõ "I forgot my racket" và hỏi mượn ("Can I borrow yours today?").' },
              { step: '3. Ý 2 — Giờ & điểm gặp', words: '10–12 từ', tense: 'Tương lai đơn', guideVi: 'Chốt giờ/nơi rõ ("I will meet you outside the gym at 5 p.m.").' },
              { step: '4. Ý 3 — Hứa trả & cảm ơn', words: '10–12 từ', tense: 'Tương lai đơn', guideVi: 'Hứa trả tối nay + "Thanks so much! [Tên bạn]".' }
            ],
            skeleton: 'Hi Huy,\nI have a [môn] session today, but I forgot my [đồ vật]. Can I borrow yours? I will meet you [nơi chốn] at [giờ]. I promise to return it [thời điểm]. Thanks!\n[Tên bạn]',
            sampleEn: 'Hi Huy, I have a badminton session today, but I forgot my racket at home. Can I borrow yours for two hours? I will meet you outside the gym at 5 p.m. I promise to return it tonight. Thanks! Phong',
            sampleVi: 'Chào Huy, hôm nay mình có buổi tập cầu lông nhưng quên vợt ở nhà. Mình mượn vợt của bạn hai tiếng nhé? Mình sẽ gặp bạn trước nhà tập lúc 5 giờ chiều. Mình hứa tối nay sẽ trả lại. Cảm ơn nhiều! Phong.',
            phrases: [
              { en: 'Can I borrow yours for ...?', vi: 'mình mượn cái của bạn trong ... được không?' },
              { en: 'I will meet you outside the gym at ...', vi: 'mình sẽ gặp bạn trước nhà tập lúc ...' },
              { en: 'I promise to return it tonight.', vi: 'mình hứa sẽ trả lại tối nay.' }
            ]
          }
        }
      },

      /* ===== ĐỀ 04: Unit 3 (Thời trang & Mua sắm) · Email 35–45 từ ===== */
      {
        id: 'exam-4',
        code: 'DE04',
        group: 'extra',
        title: 'Đề Thi Thử Cuối Kỳ 04',
        subtitle: 'Unit 3 trọng tâm · Thời trang & Mua sắm + Email 35–45 từ',
        defaultMinutes: 50,
        partA: [
          { id: 'e4-a1', prompt: 'My cousin bought a _____ backpack for her trip to Hoi An.', options: ['canvas small blue', 'blue small canvas', 'small blue canvas', 'small canvas blue'], answer: 2, explanationVi: 'OSASCOMP: Size (small) → Colour (blue) → Material (canvas).' },
          { id: 'e4-a2', prompt: 'Online prices are sometimes _____ than prices in central boutiques.', options: ['lower', 'lowest', 'more low', 'low'], answer: 0, explanationVi: 'So sánh hơn tính từ ngắn có "than" → "lower".' },
          { id: 'e4-a3', prompt: 'This grey scarf is not as _____ as the red wool one.', options: ['warmer', 'warm', 'warmest', 'more warm'], answer: 1, explanationVi: 'Sau "not as ... as" giữ nguyên tính từ gốc "warm".' },
          { id: 'e4-a4', prompt: 'That is the shopping mall _____ sells affordable student laptops.', options: ['who', 'where', 'which', 'whose'], answer: 2, explanationVi: 'Thay cho danh từ vật làm chủ ngữ cho động từ "sells" → "which".' },
          { id: 'e4-a5', prompt: 'The tailor _____ fixed my trousers did an amazing job.', options: ['who', 'which', 'where', 'whose'], answer: 0, explanationVi: '"The tailor" chỉ người → dùng "who".' },
          { id: 'e4-a6', prompt: 'We visited the vintage shop _____ my sister found her favourite denim coat.', options: ['which', 'who', 'where', 'when'], answer: 2, explanationVi: 'Nơi chốn + mệnh đề đủ nghĩa phía sau → "where".' },
          { id: 'e4-a7', prompt: 'I really like these boots, but they don’t _____ me — they are too tight.', options: ['suit', 'match', 'fit', 'afford'], answer: 2, explanationVi: 'Vừa/chật về kích cỡ dùng "fit".' },
          { id: 'e4-a8', prompt: 'Do you think this striped shirt _____ my dark blue jeans?', options: ['matches', 'fits', 'costs', 'tries'], answer: 0, explanationVi: 'Hai món đồ phối hợp hài hòa với nhau → "match".' },
          { id: 'e4-a9', prompt: 'Excuse me, could I _____ this leather jacket on in size M?', options: ['put', 'try', 'take', 'turn'], answer: 1, explanationVi: '"try ... on" = mặc thử đồ.' },
          { id: 'e4-a10', prompt: 'Keep your _____ carefully if you want to exchange the shoes later.', options: ['bargain', 'discount', 'receipt', 'queue'], answer: 2, explanationVi: 'Hóa đơn mua hàng là "receipt".' },
          { id: 'e4-a11', prompt: 'Everything in that corner rack is half price today — what a _____!', options: ['refund', 'bargain', 'debt', 'label'], answer: 1, explanationVi: '"what a bargain!" = thật là một món hời!' },
          { id: 'e4-a12', prompt: 'That smart blazer is lovely, but I cannot _____ it right now.', options: ['afford', 'spend', 'pay', 'charge'], answer: 0, explanationVi: '"cannot afford" = không đủ tiền mua.' },
          { id: 'e4-a13', prompt: 'The store gave me a full _____ when the zip broke after one day.', options: ['discount', 'price', 'refund', 'sale'], answer: 2, explanationVi: '"full refund" = hoàn lại 100% tiền.' },
          { id: 'e4-a14', prompt: 'Buying clothes without checking the material is the _____ shopping habit.', options: ['bad', 'worse', 'worst', 'most bad'], answer: 2, explanationVi: 'So sánh nhất bất quy tắc của "bad" là "the worst".' },
          { id: 'e4-a15', prompt: 'Yesterday we waited in a long _____ outside the changing rooms.', options: ['queue', 'label', 'bill', 'size'], answer: 0, explanationVi: '"wait in a queue" = xếp hàng chờ.' }
        ],
        partB: {
          notices: [
            {
              id: 'e4-b1-1',
              header: 'SUMMER CLEARANCE',
              body: 'Buy two cotton T-shirts and get the third one free. Offer ends Sunday evening.',
              options: [
                'Three T-shirts cost the same as two until Sunday.',
                'All shirts in the shop are 50% off next week.',
                'You must buy four T-shirts to receive a discount.'
              ],
              answer: 0,
              explanationVi: 'Mua 2 tặng 1 → trả tiền 2 áo nhưng nhận 3 áo cho tới tối Chủ nhật.'
            },
            {
              id: 'e4-b1-2',
              header: 'RETURN POLICY',
              body: 'Unworn items with original price tags can be refunded within 7 days. Sale items are exchange only.',
              options: [
                'You can get your money back on discounted jackets.',
                'Sale items cannot be refunded, only exchanged.',
                'Tags can be removed before returning clothes.'
              ],
              answer: 1,
              explanationVi: '"Sale items are exchange only" = đồ giảm giá chỉ được đổi, không hoàn tiền.'
            },
            {
              id: 'e4-b1-3',
              header: 'ONLINE ORDER UPDATE',
              body: 'Your blue hoodie has left our warehouse and will arrive on Thursday between 1 p.m. and 4 p.m.',
              options: [
                'The hoodie is still waiting inside the warehouse.',
                'Delivery is scheduled for Thursday afternoon.',
                'You must pick up the parcel at 4 p.m. today.'
              ],
              answer: 1,
              explanationVi: 'Từ 1 p.m. đến 4 p.m. thứ Năm = chiều thứ Năm.'
            },
            {
              id: 'e4-b1-4',
              header: 'MESSAGE TO VY',
              body: 'Vy, those white trainers we saw online are cheaper at Central Mall right now! Wait for me before ordering. — Nga',
              options: [
                'Nga wants Vy to buy the trainers online immediately.',
                'The trainers cost less inside the mall at the moment.',
                'Central Mall has run out of white trainers.'
              ],
              answer: 1,
              explanationVi: '"cheaper at Central Mall right now" → giá tại trung tâm thương mại đang rẻ hơn.'
            },
            {
              id: 'e4-b1-5',
              header: 'FITTING ROOM SIGN',
              body: 'Need a different size? Press the red button beside the mirror and an assistant will help you.',
              options: [
                'Shoppers must leave the room to ask for another size.',
                'Pressing the red button calls staff to assist you.',
                'Only red shirts can be tried on inside this room.'
              ],
              answer: 1,
              explanationVi: 'Bấm nút đỏ cạnh gương sẽ có nhân viên mang cỡ khác tới.'
            }
          ],
          article: {
            title: 'A Day Behind the Counter at a Vintage Clothes Shop',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'My First Part-Time Job',
                chip: 'Công việc',
                paragraphs: [
                  'Last summer, I spent two months working weekends at a tiny vintage clothes shop near Hanoi’s Old Quarter. I had always loved fashion, so I expected the job to be purely relaxing and fun.',
                  'On my very first morning, I quickly learned there was much more to running a store than chatting about colourful jackets.'
                ]
              },
              {
                heading: 'Sorting and Checking Quality',
                chip: 'Kiểm hàng',
                paragraphs: [
                  'Before opening at ten, my manager and I steamed shirts, checked every zip and button, and organised racks by size and material. Cotton items went on the left, while denim and leather stayed near the back wall.',
                  'We never put damaged items out for sale unless they could be repaired neatly.'
                ]
              },
              {
                heading: 'Meeting All Kinds of Shoppers',
                chip: 'Khách hàng',
                paragraphs: [
                  'The best part of the afternoon was helping nervous customers find something that truly suited them. One student spent an hour searching for a smart shirt for a job interview and left smiling after finding a £8 bargain.',
                  'I learned to give honest advice instead of simply telling everyone that every coat looked great.'
                ]
              },
              {
                heading: 'Lessons I Took Back to School',
                chip: 'Bài học',
                paragraphs: [
                  'By September, I had saved enough money for my textbooks and improved my spoken English thanks to foreign tourists who visited the shop.',
                  'Most importantly, I now treat every shop assistant with greater patience because I know how hard they work behind the counter.'
                ]
              }
            ],
            questions: [
              { id: 'e4-b4-1', prompt: 'What did the writer realise on the first morning?', options: ['Running a shop involved harder work than expected.', 'No tourists visited the Old Quarter in summer.', 'The manager wanted to sell only new clothes.', 'Working at weekends was boring.'], answer: 0, explanationVi: 'Đoạn 1: nhận ra việc vận hành cửa hàng nhiều việc hơn chỉ trò chuyện về quần áo.' },
              { id: 'e4-b4-2', prompt: 'How were clothes arranged before opening?', options: ['By price from lowest to highest.', 'By size and material type.', 'Only by the colour of the buttons.', 'All mixed together on one large table.'], answer: 1, explanationVi: 'Đoạn 2: "organised racks by size and material".' },
              { id: 'e4-b4-3', prompt: 'What did the writer learn about giving advice to shoppers?', options: ['Always push the most expensive coat.', 'Tell customers honestly what suits them.', 'Ignore students looking for cheap items.', 'Never let shoppers use the fitting room.'], answer: 1, explanationVi: 'Đoạn 3: đưa ra lời khuyên chân thành thay vì khen bừa mọi món.' },
              { id: 'e4-b4-4', prompt: 'What bonus benefit did the writer gain from tourists?', options: ['Free plane tickets to London.', 'Better spoken English skills.', 'A collection of designer handbags.', 'A job at an airport boutique.'], answer: 1, explanationVi: 'Đoạn 4: cải thiện kỹ năng nói tiếng Anh nhờ khách du lịch nước ngoài.' },
              { id: 'e4-b4-5', prompt: 'How did the job change the writer’s attitude as a customer?', options: ['She now refuses to shop at small stores.', 'She shows more patience towards shop staff.', 'She only buys clothes during winter.', 'She always asks for a full refund.'], answer: 1, explanationVi: 'Câu cuối: đối xử kiên nhẫn hơn với nhân viên bán hàng.' }
            ]
          },
          cloze: {
            title: 'How to Choose Clothes That Really Suit You',
            textWithGaps: 'Shopping can be exciting, yet many people waste money on clothes (1) _____ stay at the back of the wardrobe forever. Before you buy a jacket, think about the shoes and trousers you already own to see if they (2) _____. Always step into the (3) _____ room and check whether you can move comfortably. Natural fabrics like cotton or wool usually feel much (4) _____ than cheap plastic materials in hot weather. Finally, ask yourself honestly if you will still wear it (5) _____ six months.',
            questions: [
              { id: 'e4-b5-1', prompt: 'Gap (1)', options: ['who', 'where', 'which', 'whose'], answer: 2, explanationVi: 'Thay cho danh từ vật "clothes" → "which".' },
              { id: 'e4-b5-2', prompt: 'Gap (2)', options: ['fit', 'match', 'suit', 'afford'], answer: 1, explanationVi: 'Các món đồ phối hợp với nhau → "match".' },
              { id: 'e4-b5-3', prompt: 'Gap (3)', options: ['changing', 'waiting', 'living', 'dining'], answer: 0, explanationVi: '"changing room" = phòng thử đồ.' },
              { id: 'e4-b5-4', prompt: 'Gap (4)', options: ['better', 'best', 'good', 'well'], answer: 0, explanationVi: 'So sánh hơn trước "than" → "better".' },
              { id: 'e4-b5-5', prompt: 'Gap (5)', options: ['for', 'since', 'in', 'ago'], answer: 2, explanationVi: '"in six months" = trong 6 tháng nữa.' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e4-c1-1',
              type: 'Comparison',
              original: 'This silk scarf is more expensive than the cotton scarf.',
              leadIn: 'The cotton scarf is not',
              tail: 'this silk scarf.',
              accepted: ['as expensive as', 'so expensive as'],
              sampleAnswer: 'The cotton scarf is not as expensive as this silk scarf.',
              explanationVi: 'So sánh hơn → so sánh bằng phủ định "not as expensive as".'
            },
            {
              id: 'e4-c1-2',
              type: 'Relative Clauses',
              original: 'That is the vintage shop. I bought my brown boots there.',
              leadIn: 'That is the vintage shop',
              tail: 'my brown boots.',
              accepted: ['where I bought'],
              sampleAnswer: 'That is the vintage shop where I bought my brown boots.',
              explanationVi: 'Thay "there" chỉ nơi chốn bằng "where".'
            },
            {
              id: 'e4-c1-3',
              type: 'Relative Clauses',
              original: 'I spoke to an assistant. She showed me the winter sale rack.',
              leadIn: 'I spoke to an assistant',
              tail: 'the winter sale rack.',
              accepted: ['who showed me', 'that showed me'],
              sampleAnswer: 'I spoke to an assistant who showed me the winter sale rack.',
              explanationVi: 'Bỏ "She" chỉ người, nối bằng "who" (hoặc "that").'
            },
            {
              id: 'e4-c1-4',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'The last time Vy shopped at Central Mall was three months ago.',
              leadIn: "Vy hasn't",
              tail: 'for three months.',
              accepted: ['shopped at Central Mall'],
              sampleAnswer: "Vy hasn't shopped at Central Mall for three months.",
              explanationVi: '"The last time ... was X ago" → "hasn\'t + V3 + for X".'
            },
            {
              id: 'e4-c1-5',
              type: 'Comparison',
              original: 'No boutique on this street is cheaper than Green Style.',
              leadIn: 'Green Style is',
              tail: 'boutique on this street.',
              accepted: ['the cheapest'],
              sampleAnswer: 'Green Style is the cheapest boutique on this street.',
              explanationVi: '"No + N ... is cheaper than A" → so sánh nhất "the cheapest".'
            }
          ],
          writing: {
            id: 'e4-c2',
            kind: 'Email',
            title: 'Write an email to a friend about something you bought on sale',
            situationVi: 'Cuối tuần rồi bạn vừa mua được một món đồ ưng ý đang giảm giá.',
            promptEn: 'Write an email (35–45 words) to your friend Trang. In your email, you should:',
            bullets: [
              'tell her what you bought and where you got it',
              'say how much it cost and why you like it',
              'suggest going shopping together next Saturday'
            ],
            outline: [
              { step: '1. Lời chào mở đầu', words: '3–4 từ', tense: 'Hiện tại', guideVi: 'Mở ngắn gọn ("Hi Trang,").' },
              { step: '2. Ý 1 — Món đồ & nơi mua', words: '11–13 từ', tense: 'Quá khứ đơn', guideVi: 'Nêu rõ món đồ + cửa hàng ("Yesterday I bought a ... at ...").' },
              { step: '3. Ý 2 — Giá tiền & lý do thích', words: '13–15 từ', tense: 'Quá khứ / Hiện tại đơn', guideVi: 'Ghi giá ("It only cost ...") + 1 lý do ("because it is soft and warm").' },
              { step: '4. Ý 3 — Rủ đi chung & ký tên', words: '10–12 từ', tense: 'Lời mời', guideVi: 'Dùng "Shall we go shopping together next Saturday? Best, [Tên]".' }
            ],
            skeleton: 'Hi Trang,\nYesterday I bought a [món đồ] at [cửa hàng]. It only cost [giá] on sale, and I love it because [lý do]. Shall we go shopping together next Saturday?\nBest,\n[Tên bạn]',
            sampleEn: 'Hi Trang, Yesterday I bought a nice blue cotton jacket at Central Mall. It only cost £15 on sale, and I love it because it is soft and matches my jeans. Shall we go shopping together next Saturday? Best, Mai',
            sampleVi: 'Chào Trang, hôm qua mình mua được chiếc áo khoác cotton xanh đẹp ở Central Mall. Giá giảm chỉ còn £15 và mình thích vì nó mềm, hợp quần jeans. Thứ Bảy tới đi mua sắm cùng nhé? Thân, Mai.',
            phrases: [
              { en: 'I bought a ... on sale at ...', vi: 'mình đã mua một ... đang giảm giá ở ...' },
              { en: 'It matches my jeans / shoes.', vi: 'nó rất hợp với quần jeans / giày của mình.' },
              { en: 'Shall we go shopping together next Saturday?', vi: 'thứ Bảy tới mình đi mua sắm cùng nhau nhé?' }
            ]
          }
        }
      },

      /* ===== ĐỀ 05: Unit 4 (Giải trí & Thư giãn) · Note 35–45 từ ===== */
      {
        id: 'exam-5',
        code: 'DE05',
        group: 'extra',
        title: 'Đề Thi Thử Cuối Kỳ 05',
        subtitle: 'Unit 4 trọng tâm · Giải trí, Âm nhạc & Thư giãn + Note 35–45 từ',
        defaultMinutes: 55,
        partA: [
          { id: 'e5-a1', prompt: 'Have you _____ watched an outdoor symphony concert before?', options: ['yet', 'ever', 'ago', 'since'], answer: 1, explanationVi: 'Câu hỏi trải nghiệm HTHT dùng "ever".' },
          { id: 'e5-a2', prompt: 'We have _____ booked three front-row seats for Saturday’s play.', options: ['just', 'yet', 'ago', 'last'], answer: 0, explanationVi: '"just" đứng giữa "have" và V3 chỉ việc vừa mới làm.' },
          { id: 'e5-a3', prompt: 'Minh is not at the dormitory now; he has _____ to the cinema.', options: ['been', 'gone', 'went', 'go'], answer: 1, explanationVi: '"has gone to" = đã đi và hiện vẫn ở đó chưa về.' },
          { id: 'e5-a4', prompt: 'Our drama club has performed five shows _____ 2022.', options: ['for', 'since', 'during', 'ago'], answer: 1, explanationVi: 'Mốc thời gian bắt đầu "2022" → dùng "since".' },
          { id: 'e5-a5', prompt: 'They have practised that guitar song _____ over three weeks.', options: ['since', 'yet', 'for', 'ever'], answer: 2, explanationVi: 'Khoảng thời gian "over three weeks" → dùng "for".' },
          { id: 'e5-a6', prompt: 'Two weeks ago, my family _____ an amazing magic show downtown.', options: ['have seen', 'saw', 'has seen', 'see'], answer: 1, explanationVi: 'Mốc thời gian kết thúc "Two weeks ago" → Quá khứ đơn "saw".' },
          { id: 'e5-a7', prompt: 'This is the first time she _____ a live classical concert.', options: ['attends', 'attended', 'has attended', 'is attending'], answer: 2, explanationVi: '"This is the first time + S + have/has + V3".' },
          { id: 'e5-a8', prompt: 'The street festival offered great _____ for both children and adults.', options: ['entertain', 'entertaining', 'entertained', 'entertainment'], answer: 3, explanationVi: 'Sau tính từ "great" cần danh từ → "entertainment".' },
          { id: 'e5-a9', prompt: 'Every _____ in the band smiled when the crowd started clapping.', options: ['music', 'musical', 'musician', 'musically'], answer: 2, explanationVi: 'Sau "Every" cần danh từ chỉ người → "musician" (nhạc công).' },
          { id: 'e5-a10', prompt: 'After working ten hours straight, I felt totally _____.', options: ['exhausted', 'exhausting', 'exhaust', 'exhaustion'], answer: 0, explanationVi: 'Miêu tả cảm giác của người ("I felt") → tính từ đuôi -ed: "exhausted".' },
          { id: 'e5-a11', prompt: 'The documentary about ocean life was truly _____.', options: ['fascinated', 'fascinating', 'fascinate', 'fascination'], answer: 1, explanationVi: 'Bản chất của bộ phim tài liệu → tính từ đuôi -ing: "fascinating".' },
          { id: 'e5-a12', prompt: 'My little brother is frightened _____ loud thunder at night.', options: ['with', 'about', 'of', 'at'], answer: 2, explanationVi: 'Cụm cố định: "frightened of".' },
          { id: 'e5-a13', prompt: 'Lan was disappointed _____ the film because the ending felt rushed.', options: ['of', 'with', 'on', 'for'], answer: 1, explanationVi: '"disappointed with something" = thất vọng về điều gì.' },
          { id: 'e5-a14', prompt: 'We are really excited _____ the spring music night at campus.', options: ['about', 'of', 'in', 'with'], answer: 0, explanationVi: '"excited about + N/V-ing" = hào hứng về.' },
          { id: 'e5-a15', prompt: 'Listening to soft piano music brings me a deep sense of _____.', options: ['relax', 'relaxed', 'relaxing', 'relaxation'], answer: 3, explanationVi: 'Sau "sense of" cần danh từ → "relaxation".' }
        ],
        partB: {
          notices: [
            {
              id: 'e5-b1-1',
              header: 'CAMPUS MUSIC NIGHT',
              body: 'Doors open at 6:30 p.m. and the first band starts at 7:00. No flash photography during live sets.',
              options: [
                'Visitors may enter the hall from 6:30 p.m.',
                'You can take flash photos during every song.',
                'The concert finishes at 7:00 p.m.'
              ],
              answer: 0,
              explanationVi: '"Doors open at 6:30 p.m." → khán giả vào cửa từ 18h30.'
            },
            {
              id: 'e5-b1-2',
              header: 'CINEMA CLUB UPDATE',
              body: 'Friday’s movie has moved from Room 101 to the main auditorium due to high ticket demand.',
              options: [
                'The movie screening on Friday is cancelled.',
                'More people want to watch, so the room has changed.',
                'Tickets are now only sold inside Room 101.'
              ],
              answer: 1,
              explanationVi: 'Nhu cầu vé cao nên đổi từ phòng 101 sang hội trường lớn.'
            },
            {
              id: 'e5-b1-3',
              header: 'GUITAR WORKSHOP',
              body: 'Beginner workshop this Sunday is now full. Leave your email at the desk to join next month’s waiting list.',
              options: [
                'You can still buy a ticket for this Sunday’s class.',
                'There are no places left for Sunday, only next month.',
                'The workshop has moved to Monday night.'
              ],
              answer: 1,
              explanationVi: '"is now full" = lớp Chủ nhật này đã hết chỗ.'
            },
            {
              id: 'e5-b1-4',
              header: 'ART EXHIBITION NOTICE',
              body: 'Free entry for all visitors. Guided tours leave from the main desk every hour on the hour.',
              options: [
                'You have to pay for a ticket if you join a tour.',
                'Guided tours start at the beginning of every hour.',
                'The exhibition only opens once an hour.'
              ],
              answer: 1,
              explanationVi: '"every hour on the hour" = bắt đầu đúng đầu mỗi giờ (9:00, 10:00...).'
            },
            {
              id: 'e5-b1-5',
              header: 'MESSAGE FROM ANH',
              body: 'I picked up the two concert tickets! Meet me at the coffee stall near Gate B at 6:15. Don’t be late!',
              options: [
                'Anh already has both tickets for the concert.',
                'Anh asks her friend to buy tickets at Gate B.',
                'They will meet after the concert ends.'
              ],
              answer: 0,
              explanationVi: '"I picked up the two concert tickets" = Anh đã lấy sẵn cả hai vé.'
            }
          ],
          article: {
            title: 'Why Our University Music Night Sold Out',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'A Small Idea in October',
                chip: 'Ý tưởng',
                paragraphs: [
                  'When six friends from the guitar club planned an acoustic evening in October, we honestly hoped around fifty students would show up. Our budget was tiny, so we borrowed speakers from the student union.',
                  'We designed simple black-and-white posters and put them on noticeboards outside the library and canteen.'
                ]
              },
              {
                heading: 'Unexpected Popularity',
                chip: 'Bất ngờ',
                paragraphs: [
                  'Within three days, every free seat in the small music room had been reserved online. Students from other faculties even asked to perform folk songs, violin pieces and short comedy sketches.',
                  'Seeing that excitement, the union agreed to let us use the main hall with 300 seats for free.'
                ]
              },
              {
                heading: 'Showtime Behind the Scenes',
                chip: 'Hậu trường',
                paragraphs: [
                  'On the evening of the show, our team spent two hours testing microphones and hanging warm yellow lights. I was nervous right before walking onstage, yet the moment the audience sang along, all my fear disappeared.',
                  'Everyone cheered loudest for a freshman drummer who performed with her older brother.'
                ]
              },
              {
                heading: 'What Comes Next',
                chip: 'Tương lai',
                paragraphs: [
                  'The event collected enough voluntary donations to buy twenty new English novels for the dormitory library. Even better, thirty new students joined the music club the following week.',
                  'Next term we are planning an outdoor spring concert by the lake — and this time we will print more seats!'
                ]
              }
            ],
            questions: [
              { id: 'e5-b4-1', prompt: 'How many guests did the organisers originally expect?', options: ['About fifty students.', 'More than three hundred.', 'Only six club members.', 'A thousand people from town.'], answer: 0, explanationVi: 'Đoạn 1: "honestly hoped around fifty students would show up".' },
              { id: 'e5-b4-2', prompt: 'Why did the show move to the main hall?', options: ['The music room had broken windows.', 'Interest was much higher than expected.', 'The club needed a place to sell food.', 'A famous pop star asked for a larger stage.'], answer: 1, explanationVi: 'Đoạn 2: ghế đặt kín nhanh và nhiều khoa khác xin tham gia.' },
              { id: 'e5-b4-3', prompt: 'How did the writer stop feeling nervous onstage?', options: ['By reading notes from a notebook.', 'When the crowd began singing along.', 'By turning off all the lights.', 'After leaving the hall for ten minutes.'], answer: 1, explanationVi: 'Đoạn 3: "the moment the audience sang along, all my fear disappeared".' },
              { id: 'e5-b4-4', prompt: 'What were the donations from the night used for?', options: ['Buying expensive electric guitars.', 'Paying for a trip to the beach.', 'Purchasing twenty English books for the dorm.', 'Hiring a professional photographer.'], answer: 2, explanationVi: 'Đoạn 4: mua 20 cuốn tiểu thuyết tiếng Anh cho thư viện ký túc xá.' },
              { id: 'e5-b4-5', prompt: 'What is the club planning for next term?', options: ['Closing the guitar club for exams.', 'Holding an outdoor concert by the lake.', 'Stopping all live performances.', 'Selling tickets at double the price.'], answer: 1, explanationVi: 'Câu cuối: tổ chức buổi hòa nhạc mùa xuân ngoài trời cạnh hồ.' }
            ]
          },
          cloze: {
            title: 'Planning a Relaxing Weekend Without Screens',
            textWithGaps: 'After spending all week staring at laptops, a screen-free Sunday can feel wonderfully (1) _____. Start your morning with a slow walk in the park (2) _____ you listen to the birds instead of checking notifications. In the afternoon, invite a close friend (3) _____ enjoys board games or painting. You do not need expensive plans (4) _____ a calm mind costs nothing at all. By Sunday night, you will feel much less stressed and ready (5) _____ the new week.',
            questions: [
              { id: 'e5-b5-1', prompt: 'Gap (1)', options: ['refreshing', 'refreshed', 'refresh', 'refreshment'], answer: 0, explanationVi: 'Tính chất của một ngày Chủ nhật → tính từ đuôi -ing: "refreshing".' },
              { id: 'e5-b5-2', prompt: 'Gap (2)', options: ['where', 'who', 'which', 'whose'], answer: 0, explanationVi: 'Nơi chốn "the park" + mệnh đề đủ nghĩa phía sau → "where".' },
              { id: 'e5-b5-3', prompt: 'Gap (3)', options: ['which', 'where', 'who', 'when'], answer: 2, explanationVi: 'Danh từ chỉ người "a close friend" → "who".' },
              { id: 'e5-b5-4', prompt: 'Gap (4)', options: ['although', 'because', 'but', 'unless'], answer: 1, explanationVi: 'Vế sau nêu lý do → "because".' },
              { id: 'e5-b5-5', prompt: 'Gap (5)', options: ['for', 'at', 'with', 'of'], answer: 0, explanationVi: 'Cụm cố định: "ready for something".' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e5-c1-1',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'I have never attended a live jazz night before.',
              leadIn: 'This is the first time I',
              tail: 'a live jazz night.',
              accepted: ['have attended', 'have ever attended', "'ve attended", "'ve ever attended"],
              sampleAnswer: 'This is the first time I have attended a live jazz night.',
              explanationVi: '"have never V3 before" ⟺ "This is the first time S + have (ever) V3".'
            },
            {
              id: 'e5-c1-2',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'She began learning the piano when she was seven.',
              leadIn: 'She has',
              tail: 'she was seven.',
              accepted: ['learned the piano since', 'learnt the piano since', 'been learning the piano since'],
              sampleAnswer: 'She has learned the piano since she was seven.',
              explanationVi: '"began + V-ing + when..." → "has + V3 + since...".'
            },
            {
              id: 'e5-c1-3',
              type: 'Comparison',
              original: 'Watching a comedy is more relaxing than reading exam notes.',
              leadIn: 'Reading exam notes is not',
              tail: 'watching a comedy.',
              accepted: ['as relaxing as', 'so relaxing as'],
              sampleAnswer: 'Reading exam notes is not as relaxing as watching a comedy.',
              explanationVi: 'So sánh hơn → so sánh bằng phủ định "not as relaxing as".'
            },
            {
              id: 'e5-c1-4',
              type: 'Relative Clauses',
              original: 'We met a drummer. Her sister sings in the school choir.',
              leadIn: 'We met a drummer',
              tail: 'sings in the school choir.',
              accepted: ['whose sister'],
              sampleAnswer: 'We met a drummer whose sister sings in the school choir.',
              explanationVi: 'Thay tính từ sở hữu "Her" bằng "whose".'
            },
            {
              id: 'e5-c1-5',
              type: 'Relative Clauses',
              original: 'I watched a documentary. It explained how music reduces stress.',
              leadIn: 'I watched a documentary',
              tail: 'how music reduces stress.',
              accepted: ['which explained', 'that explained'],
              sampleAnswer: 'I watched a documentary which explained how music reduces stress.',
              explanationVi: 'Thay "It" chỉ bộ phim bằng "which" (hoặc "that").'
            }
          ],
          writing: {
            id: 'e5-c2',
            kind: 'Note',
            title: 'Write a note inviting a classmate to a movie tonight',
            situationVi: 'Tối nay bạn có hai vé xem phim hài ở rạp gần trường.',
            promptEn: 'Write a note (35–45 words) to your classmate Khanh. In your note, you should:',
            bullets: [
              'invite him to watch a film with you tonight',
              'say what kind of film it is and where it starts',
              'tell him what time to meet outside the cinema'
            ],
            outline: [
              { step: '1. Lời chào mở đầu', words: '3–4 từ', tense: 'Hiện tại', guideVi: 'Ghi ngắn gọn ("Hi Khanh,").' },
              { step: '2. Ý 1 — Lời mời tối nay', words: '11–13 từ', tense: 'Hiện tại đơn', guideVi: 'Nêu rõ có 2 vé & rủ đi ("I have two tickets... Would you like to come?").' },
              { step: '3. Ý 2 — Thể loại phim & rạp', words: '11–13 từ', tense: 'Hiện tại đơn', guideVi: 'Nói thể loại + tên rạp ("It is a funny comedy at Galaxy Cinema.").' },
              { step: '4. Ý 3 — Giờ hẹn & ký tên', words: '10–12 từ', tense: 'Câu mệnh lệnh/gợi ý', guideVi: 'Chốt giờ rõ ("Let’s meet outside at 7 p.m. See you! [Tên]").' }
            ],
            skeleton: 'Hi Khanh,\nI have two tickets for a movie tonight. Would you like to come? It is a [thể loại] at [tên rạp]. Let’s meet outside at [giờ] so we can buy snacks.\nSee you,\n[Tên bạn]',
            sampleEn: 'Hi Khanh, I have two free tickets for a movie tonight. Would you like to join me? It is a really funny comedy at Galaxy Cinema near campus. Let us meet outside at 7 p.m. to grab snacks. See you, Duc',
            sampleVi: 'Chào Khánh, tối nay mình có hai vé xem phim miễn phí. Bạn đi cùng nhé? Là một phim hài rất vui ở rạp Galaxy gần trường. Mình gặp nhau bên ngoài lúc 7 giờ tối mua đồ ăn nhẹ nhé. Hẹn gặp bạn, Đức.',
            phrases: [
              { en: 'I have two tickets for ... tonight.', vi: 'tối nay mình có hai vé xem ...' },
              { en: 'It is a really funny comedy at ...', vi: 'đó là phim hài rất vui chiếu ở ...' },
              { en: 'Let us meet outside at 7 p.m.', vi: 'mình gặp nhau bên ngoài lúc 7 giờ tối nhé.' }
            ]
          }
        }
      },

      /* ===== ĐỀ 06: Tổng ôn Unit 1–4 (Bẫy hay sai) · Postcard 35–45 từ ===== */
      {
        id: 'exam-6',
        code: 'DE06',
        group: 'extra',
        title: 'Đề Thi Thử Cuối Kỳ 06',
        subtitle: 'Tổng ôn bẫy hay sai U1–U4 · Đề chuẩn cuối kỳ + Postcard 35–45 từ',
        defaultMinutes: 55,
        partA: [
          { id: 'e6-a1', prompt: 'He is _____ on time for morning classes; he never arrives late.', options: ['always is', 'always', 'is always', 'does always'], answer: 1, explanationVi: 'Chỗ trống đã có "is" phía trước → đặt trạng từ tần suất "always" SAU "is".' },
          { id: 'e6-a2', prompt: 'I _____ the answer to question five, so I will ask my tutor.', options: ['am not knowing', 'don’t know', 'haven’t known', 'not know'], answer: 1, explanationVi: '"know" là động từ trạng thái (stative verb), không chia tiếp diễn.' },
          { id: 'e6-a3', prompt: 'You won’t pass the midterm _____ you revise every day this week.', options: ['if', 'unless', 'because', 'so'], answer: 1, explanationVi: '"unless" = "if ... not" (trừ khi bạn ôn tập mỗi ngày).' },
          { id: 'e6-a4', prompt: '_____ the heavy rain, hundreds of fans stayed until the final whistle.', options: ['Although', 'Despite', 'Because', 'However'], answer: 1, explanationVi: 'Sau chỗ trống là cụm danh từ "the heavy rain" → dùng "Despite".' },
          { id: 'e6-a5', prompt: 'Did you _____ your lab report before the Friday deadline?', options: ['hand in', 'give in', 'stay in', 'join in'], answer: 0, explanationVi: '"hand in" = nộp bài báo cáo/bài tập.' },
          { id: 'e6-a6', prompt: 'When I got home, my brother _____ dinner and listening to a podcast.', options: ['cooked', 'cooks', 'was cooking', 'has cooked'], answer: 2, explanationVi: 'Hành động đang diễn ra tại thời điểm quá khứ ("When I got home") → "was cooking".' },
          { id: 'e6-a7', prompt: 'Over three hundred _____ joined the annual city cycling race.', options: ['competitions', 'competitors', 'competitive', 'compete'], answer: 1, explanationVi: 'Sau số lượng cần danh từ chỉ người tham gia → "competitors".' },
          { id: 'e6-a8', prompt: 'She bought a _____ dress for her cousin’s wedding reception.', options: ['silk long green', 'green long silk', 'long green silk', 'long silk green'], answer: 2, explanationVi: 'OSASCOMP: Length/Size (long) → Colour (green) → Material (silk).' },
          { id: 'e6-a9', prompt: 'This backpack is much _____ to carry than my old leather bag.', options: ['light', 'lighter', 'more light', 'the lightest'], answer: 1, explanationVi: 'So sánh hơn tính từ ngắn có "than" → "lighter".' },
          { id: 'e6-a10', prompt: 'That is the lecturer _____ advice helped me score 9 on the speaking test.', options: ['who', 'which', 'where', 'whose'], answer: 3, explanationVi: 'Quan hệ sở hữu ("lời khuyên CỦA giảng viên") → "whose".' },
          { id: 'e6-a11', prompt: 'That bright yellow jacket really _____ you — it matches your energy!', options: ['fits', 'suits', 'costs', 'tries'], answer: 1, explanationVi: 'Hợp màu/phong cách với người → "suits".' },
          { id: 'e6-a12', prompt: 'My friend has _____ to Ha Long Bay three times this year.', options: ['gone', 'been', 'went', 'go'], answer: 1, explanationVi: 'Kể trải nghiệm đã đi và đã về → "has been to".' },
          { id: 'e6-a13', prompt: 'Our class _____ a big charity event in December last year.', options: ['has organised', 'organised', 'organises', 'has been'], answer: 1, explanationVi: 'Mốc quá khứ chấm dứt "in December last year" → Quá khứ đơn "organised".' },
          { id: 'e6-a14', prompt: 'They got really _____ with waiting an hour for the concert doors to open.', options: ['boring', 'bored', 'bore', 'boredom'], answer: 1, explanationVi: 'Cảm xúc của người ("They got...") → tính từ đuôi -ed: "bored".' },
          { id: 'e6-a15', prompt: 'Her parents felt very proud _____ her final exam results.', options: ['about', 'with', 'of', 'at'], answer: 2, explanationVi: 'Cụm cố định: "proud of someone/something".' }
        ],
        partB: {
          notices: [
            {
              id: 'e6-b1-1',
              header: 'EXAM HALL INSTRUCTIONS',
              body: 'Bags and switched-off phones must be left at the back wall before the test begins. Bring only pens and student ID.',
              options: [
                'Phones may stay on desks if they are switched off.',
                'Students leave bags and phones at the back of the hall.',
                'You are not allowed to bring pens or an ID card.'
              ],
              answer: 1,
              explanationVi: 'Thông báo yêu cầu để cặp và điện thoại đã tắt ở tường sau trước giờ thi.'
            },
            {
              id: 'e6-b1-2',
              header: 'BUS TIMETABLE CHANGE',
              body: 'Due to roadworks, Bus 12 will leave ten minutes earlier than usual on weekdays until the end of June.',
              options: [
                'Bus 12 is completely cancelled until July.',
                'On weekdays, catch Bus 12 ten minutes sooner.',
                'Weekend buses are also leaving ten minutes later.'
              ],
              answer: 1,
              explanationVi: '"leave ten minutes earlier than usual on weekdays" → đi sớm hơn 10 phút vào ngày thường.'
            },
            {
              id: 'e6-b1-3',
              header: 'BOOKSHOP PROMOTION',
              body: 'Show your student card to receive 15% off all English grammar books this week only.',
              options: [
                'Every book in the shop is 15% cheaper all year.',
                'Grammar books are cheaper for students this week.',
                'You can buy grammar books for free with an ID card.'
              ],
              answer: 1,
              explanationVi: 'Giảm 15% sách ngữ pháp tiếng Anh cho sinh viên trong tuần này.'
            },
            {
              id: 'e6-b1-4',
              header: 'EMAIL FROM TUTOR',
              body: 'Please check the draft answers before our review session on Wednesday. Bring any questions you still find difficult.',
              options: [
                'Students should read the draft answers before Wednesday.',
                'Wednesday’s review class is cancelled this week.',
                'Students must not ask questions during the session.'
              ],
              answer: 0,
              explanationVi: 'Giảng viên nhắc xem trước bản đáp án nháp trước buổi ôn thứ Tư.'
            },
            {
              id: 'e6-b1-5',
              header: 'CAFÉ LOYALTY CARD',
              body: 'Collect eight stamps and get your ninth coffee free. Cards cannot be shared between customers.',
              options: [
                'Friends can combine their stamps onto one card.',
                'Your ninth coffee costs nothing after eight stamps.',
                'Every coffee is free on Mondays.'
              ],
              answer: 1,
              explanationVi: 'Tích đủ 8 dấu sẽ được tặng ly cà phê thứ 9 miễn phí (không dùng chung thẻ).'
            }
          ],
          article: {
            title: 'Balancing Part-Time Work, Hobbies and University Exams',
            meta: 'PET Reading Part 4 · 4 mục · 5 câu hỏi',
            sections: [
              {
                heading: 'A Busy Second Semester',
                chip: 'Áp lực',
                paragraphs: [
                  'During my second semester, I worked twelve hours a week at a campus café while also preparing for five university exams. At first, I felt exhausted every evening and stopped attending my weekly football sessions.',
                  'Within a month, my mood dropped and I struggled to remember even simple English vocabulary.'
                ]
              },
              {
                heading: 'Making a Realistic Plan',
                chip: 'Kế hoạch',
                paragraphs: [
                  'A senior student advised me to draw a simple paper timetable every Sunday night. Instead of writing "study English" for four hours, I broke tasks into short 30-minute goals such as one reading text or twenty flashcards.',
                  'I also traded one Saturday café shift so I could return to football practice with my friends.'
                ]
              },
              {
                heading: 'Small Daily Wins',
                chip: 'Hiệu quả',
                paragraphs: [
                  'After three weeks, everything felt calmer. Reviewing vocabulary on the bus freed up my evenings, and playing sport once a week helped me sleep deeply without scrolling on my phone.',
                  'Because I started revising earlier, I never had to pull an all-nighter before an exam.'
                ]
              },
              {
                heading: 'Advice Worth Sharing',
                chip: 'Lời khuyên',
                paragraphs: [
                  'I passed all five subjects with higher marks than in my first term — and I still earned enough pocket money to buy a nice winter coat on sale.',
                  'You do not have to give up every hobby to succeed at university; you just need a clear, honest plan for your week.'
                ]
              }
            ],
            questions: [
              { id: 'e6-b4-1', prompt: 'What happened when the writer quit football?', options: ['Test scores doubled right away.', 'Energy dropped and remembering words became harder.', 'The café manager doubled her salary.', 'She slept ten hours every night.'], answer: 1, explanationVi: 'Đoạn 1: tâm trạng đi xuống và khó nhớ từ vựng tiếng Anh.' },
              { id: 'e6-b4-2', prompt: 'How did the writer change her study tasks?', options: ['She stopped studying on weekdays.', 'She studied four hours straight without breaks.', 'She split revision into small 30-minute goals.', 'She threw away all her paper notes.'], answer: 2, explanationVi: 'Đoạn 2: chia nhiệm vụ thành các mục tiêu ngắn 30 phút.' },
              { id: 'e6-b4-3', prompt: 'Where did the writer review vocabulary to save evening time?', options: ['On the bus.', 'Inside the café kitchen.', 'During football matches.', 'At the shopping mall.'], answer: 0, explanationVi: 'Đoạn 3: "Reviewing vocabulary on the bus freed up my evenings".' },
              { id: 'e6-b4-4', prompt: 'How did the writer perform in her final exams?', options: ['She failed one difficult subject.', 'She passed all five with higher grades than before.', 'She delayed the exams until autumn.', 'She scored the same as in term one.'], answer: 1, explanationVi: 'Đoạn 4: đỗ cả 5 môn với điểm cao hơn kỳ 1.' },
              { id: 'e6-b4-5', prompt: 'What is the writer’s main conclusion?', options: ['Part-time jobs are impossible for students.', 'Clear planning lets you keep both studies and hobbies.', 'Paper timetables do not work anymore.', 'Students should avoid buying clothes on sale.'], answer: 1, explanationVi: 'Câu cuối: không cần bỏ mọi sở thích, chỉ cần kế hoạch tuần rõ ràng.' }
            ]
          },
          cloze: {
            title: 'Preparing Calmly for Your Final English Test',
            textWithGaps: 'Exam week often feels stressful, (1) _____ good preparation makes a huge difference. Start reviewing one topic a day (2) _____ you have time to practise both grammar and writing. Remember to check tricky structures like relative clauses and sentences (3) _____ compare two items. The evening before the test, pack your pens and ID card (4) _____ sleep at least seven hours. Walking into the hall calm and rested is always (5) _____ than panicking at midnight.',
            questions: [
              { id: 'e6-b5-1', prompt: 'Gap (1)', options: ['because', 'so', 'but', 'if'], answer: 2, explanationVi: 'Tương phản (áp lực — nhưng chuẩn bị tốt tạo khác biệt) → "but".' },
              { id: 'e6-b5-2', prompt: 'Gap (2)', options: ['so', 'although', 'unless', 'but'], answer: 0, explanationVi: 'Vế sau nêu mục đích/kết quả → "so".' },
              { id: 'e6-b5-3', prompt: 'Gap (3)', options: ['who', 'where', 'which', 'whose'], answer: 2, explanationVi: 'Thay cho danh từ vật "sentences" làm chủ ngữ của "compare" → "which".' },
              { id: 'e6-b5-4', prompt: 'Gap (4)', options: ['and', 'but', 'or', 'unless'], answer: 0, explanationVi: 'Nối 2 việc nên làm liên tiếp → "and".' },
              { id: 'e6-b5-5', prompt: 'Gap (5)', options: ['good', 'better', 'best', 'well'], answer: 1, explanationVi: 'So sánh hơn trước "than" → "better".' }
            ]
          }
        },
        partC: {
          transformations: [
            {
              id: 'e6-c1-1',
              type: 'Comparison',
              original: 'No subject this semester is harder than English.',
              leadIn: 'English is',
              tail: 'subject this semester.',
              accepted: ['the hardest'],
              sampleAnswer: 'English is the hardest subject this semester.',
              explanationVi: '"No + N ... is harder than A" → so sánh nhất "the hardest".'
            },
            {
              id: 'e6-c1-2',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'We started revising for ENGL112 a month ago.',
              leadIn: 'We have',
              tail: 'for a month.',
              accepted: ['revised for ENGL112', 'been revising for ENGL112'],
              sampleAnswer: 'We have revised for ENGL112 for a month.',
              explanationVi: '"started + V-ing + X ago" → "have + V3 + for X".'
            },
            {
              id: 'e6-c1-3',
              type: 'Relative Clauses',
              original: 'This is the café. I review flashcards there every morning.',
              leadIn: 'This is the café',
              tail: 'flashcards every morning.',
              accepted: ['where I review'],
              sampleAnswer: 'This is the café where I review flashcards every morning.',
              explanationVi: 'Thay "there" chỉ nơi chốn bằng "where" (không giữ lại "there").'
            },
            {
              id: 'e6-c1-4',
              type: 'Past Simple ⟺ Present Perfect',
              original: 'The last time Tuan visited Ha Long Bay was in 2021.',
              leadIn: "Tuan hasn't",
              tail: 'since 2021.',
              accepted: ['visited Ha Long Bay', 'been to Ha Long Bay'],
              sampleAnswer: "Tuan hasn't visited Ha Long Bay since 2021.",
              explanationVi: '"The last time ... was in [năm]" → "hasn\'t + V3 + since [năm]".'
            },
            {
              id: 'e6-c1-5',
              type: 'Comparison',
              original: 'Staying up late is worse than waking up early.',
              leadIn: 'Waking up early is not',
              tail: 'staying up late.',
              accepted: ['as bad as', 'so bad as'],
              sampleAnswer: 'Waking up early is not as bad as staying up late.',
              explanationVi: 'Đổi "worse than" sang so sánh bằng phủ định với tính từ gốc "not as bad as".'
            }
          ],
          writing: {
            id: 'e6-c2',
            kind: 'Postcard',
            title: 'Write a postcard from a beach trip after exams',
            situationVi: 'Kỳ thi cuối kỳ vừa xong và bạn đang đi nghỉ ở Hạ Long cùng gia đình.',
            promptEn: 'Write a postcard (35–45 words) to your cousin Vy. In your postcard, you should:',
            bullets: [
              'say where you are staying and who is with you',
              'mention one activity you did yesterday',
              'say what you are going to do tomorrow'
            ],
            outline: [
              { step: '1. Lời chào & Ý 1 (Nơi ở + người đi cùng)', words: '12–14 từ', tense: 'Hiện tại tiếp diễn', guideVi: 'Dùng "Dear Vy, I am staying near the beach in ... with my family."' },
              { step: '2. Ý 2 — Hoạt động hôm qua', words: '11–13 từ', tense: 'Quá khứ đơn', guideVi: 'Kể 1–2 hoạt động đã làm ("Yesterday we took a boat trip and ate seafood.").' },
              { step: '3. Ý 3 — Kế hoạch ngày mai', words: '9–11 từ', tense: 'Tương lai gần', guideVi: 'Dùng "Tomorrow we are going to swim and buy souvenirs."' },
              { step: '4. Câu kết & ký tên', words: '6–7 từ', tense: 'Cụm cố định', guideVi: 'Chốt gọn "Wish you were here! Love, [Tên bạn]".' }
            ],
            skeleton: 'Dear Vy,\nI am staying in [địa điểm] with [ai] after my exams. Yesterday we [hoạt động quá khứ]. Tomorrow we are going to [kế hoạch]. Wish you were here!\nLove,\n[Tên bạn]',
            sampleEn: 'Dear Vy, I am staying in Ha Long Bay with my family after my exams. Yesterday we took a boat trip and ate fresh seafood. Tomorrow we are going to swim and buy souvenirs. Wish you were here! Love, Hung',
            sampleVi: 'Vy thân mến, sau kỳ thi mình đang nghỉ ở Vịnh Hạ Long cùng gia đình. Hôm qua bọn mình đi thuyền và ăn hải sản tươi. Ngày mai bọn mình định đi bơi và mua quà lưu niệm. Ước gì em ở đây! Thân, Hùng.',
            phrases: [
              { en: 'I am staying in ... with my family.', vi: 'mình đang nghỉ ở ... cùng gia đình.' },
              { en: 'Yesterday we took a boat trip.', vi: 'hôm qua bọn mình đã đi thuyền.' },
              { en: 'Tomorrow we are going to ...', vi: 'ngày mai bọn mình dự định sẽ ...' }
            ]
          }
        }
      }
    ]
  };

  var root = typeof window !== 'undefined' ? window : globalThis;
  root.TA1_FINAL_EXAM_DATA = DATA;
})();
