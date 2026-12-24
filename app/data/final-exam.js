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

    exams: [
      {
        id: 'exam-1',
        code: 'DE01',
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
      }
    ]
  };

  var root = typeof window !== 'undefined' ? window : globalThis;
  root.TA1_FINAL_EXAM_DATA = DATA;
})();
