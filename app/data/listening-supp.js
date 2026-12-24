/* Dữ liệu Listening bổ trợ TA1 (ENGL112 — ĐH Thủy Lợi)
 * 17 bài nghe Supplementary Materials (Unit 1–4) + 4 audio Compact Workbook CD (Unit 1–4).
 * - Unit 1 (7 bài) & Unit 2 (2 bài): KEY + Tapescript gốc từ 2 file PDF trong "ĐÁP ÁN TÀI LIỆU BỔ TRỢ/".
 * - Unit 3 (5 bài), Unit 4 (3 bài, gồm 1 .mp4) & Workbook (4 bài): chế độ Nghe chủ động (chưa có KEY PDF gốc trên đĩa).
 * Zero-PII: Không chứa thông tin cá nhân giảng viên hay sinh viên.
 */
(function () {
  'use strict';

  var TS_U1_14 =
    'Host: Now it\'s time for my guest. It\'s Stella, the fashion designer. She has a really new collection and she\'s here with us today. Thanks for coming to the studio, Stella. We\'re very happy to see you.\n' +
    'Stella: Oh, it\'s my pleasure.\n' +
    'Host: OK, let me ask you some questions. First, we all know you as "Stella." W-w-what\'s your last name?\n' +
    'Stella: It\'s Kim. My name is Stella Kim.\n' +
    'Host: Hmm. I guess just "Stella" is easier to remember! Where are you from?\n' +
    'Stella: Oh...uh... I\'m originally from Toronto.\n' +
    'Host: Oh. Where do you live? Do you still live in Canada?\n' +
    'Stella: No, I live in Paris now. But my family still lives in Toronto.\n' +
    'Host: I see. Well, Stella, where do you work?\n' +
    'Stella: Uh...well, I guess I work mainly in France. My company is in Paris.\n' +
    'Host: And what do you do in your free time?\n' +
    'Stella: Hmm… Well, I love to travel. Oh, and I read a lot.\n' +
    'Host: Interesting. And what\'s your favourite kind of music?\n' +
    'Stella: I like all kinds of music, really. But, uh, well, I would say classical music is my favourite.\n' +
    'Host: Really, OK, Stella. Oh! Well, I\'m afraid we\'re just about out of time. Thanks again for being a guest on our programme.\n' +
    'Stella: You\'re welcome!\n' +
    'Host: And if you want to see Stella\'s designs, go to our website. That\'s www.radio23...';

  var TS_U1_15 =
    'One: Claudia\n' +
    'Interviewer: So, do you get much free time, Claudia?\n' +
    'Claudia: Ha! Free time? Not really! But when I do, I really like to read.\n' +
    'Interviewer: Oh, read?\n' +
    'Claudia: Yeah. I like all kinds of books. Um, I read in the evening after dinner and in bed. See, reading is good because it doesn\'t cost much, and I can borrow books for free - from friends or from the library. Or...buy paperbacks, which are, you know - pretty cheap. I love reading. But, uh, there\'s just one problem.\n' +
    'Interviewer: Uh...what\'s that?\n' +
    'Claudia: It makes me sleepy. I sometimes fall asleep while I\'m reading! Ha-ha!\n\n' +
    'Two: Brian\n' +
    'Interviewer: And...uh...how about you, Brian? Do you have any hobbies?\n' +
    'Brian: Well, ah...in my free time, I enjoy cooking.\n' +
    'Interviewer: Ooh, cooking?\n' +
    'Brian: Yeah. I love to spend time in the kitchen preparing meals.\n' +
    'Interviewer: Ah. You know, cooking is pretty creative, isn\'t it?\n' +
    'Brian: Creative? Oh, yes. I like to try new ideas when I\'m cooking. The only problem is...uh... time. I hardly ever have enough time.\n' +
    'Interviewer: Oh, does it take a lot of time to cook well?\n' +
    'Brian: Yes, it does. It takes a lot of time to cook a really good meal.\n\n' +
    'Three: Linda\n' +
    'Interviewer: OK, Linda. What\'s your hobby?\n' +
    'Linda: Oh, well, it\'s...uh...pretty unusual.\n' +
    'Interviewer: Oh, well, come on, tell me.\n' +
    'Linda: I like doing magic tricks.\n' +
    'Interviewer: Oh, wow! Really?\n' +
    'Linda: Yes. My grandfather did magic tricks, and I learned a lot of tricks from him. It\'s really fun, and it\'s a good way to meet people. On weekends, I often give shows at kids\' birthday parties.\n' +
    'Interviewer: Oh, that\'s fantastic. It sounds wonderful.\n' +
    'Linda: Yes. I love it. M-m-most of the time. But, uh...sometimes it\'s boring to do the same tricks over and over. Oh, that\'s why I\'m always trying to learn new tricks.\n' +
    'Interviewer: Well, I...I\'d love to see your show one of these days!\n\n' +
    'Four: Evan\n' +
    'Interviewer: So, Evan. Do you have a hobby?\n' +
    'Evan: Yes, actually, I do. And my hobby is extremely relaxing.\n' +
    'Interviewer: Really? Well, what do you do?\n' +
    'Evan: I like to fish.\n' +
    'Interviewer: Huh. You like fishing?\n' +
    'Evan: Oh, yeah. On weekends, I go to the river and, well, I try to catch some fish.\n' +
    'Interviewer: You try? Uh...do you catch many?\n' +
    'Evan: Ha-ha. Well, no, not really. But it\'s great to sit outdoors, in the fresh air, you know.\n' +
    'Interviewer: Yeah, sounds nice.\n' +
    'Evan: But...\n' +
    'Interviewer: But?\n' +
    'Evan: It\'s an expensive hobby. I mean, you know, you need good equipment, and good fishing equipment is, well, expensive.\n' +
    'Interviewer: I see. Well, you know, thanks, Evan.';

  var TS_U1_16 =
    'Polly: So – tell me about your interests. What do you like doing in your free time?\n' +
    'David: Well, I\'m really interested in history and politics. I like watching the news on TV and I really love reading history books.\n' +
    'Polly: Oh… That\'s nice.\n' +
    'David: Yes… Are you interested in politics?\n' +
    'Polly: Well, no, actually… I\'m not really into politics… I mean I watch the news, but… Actually, I really love music. How about you?\n' +
    'David: Oh, yes. I quite enjoy going to concerts, and the opera…\n' +
    'Polly: Right. Well, me – I really like listening to heavy metal. I like Dogface and the Broken Ankle Band.\n' +
    'David: Oh… really?\n' +
    'Polly: Yes, and I really love playing the drums.\n' +
    'David: Ah, I see… not too loud, I hope. I don\'t really like noise.\n' +
    'Polly: Noise?! It\'s music, man!';

  var TS_U1_17 =
    'Tom: I don\'t know what to do. I start off studying but I always end up doing something else.\n' +
    'Mum: I\'ll help you but please listen to me.\n' +
    'Tom: Of course! Go on!\n' +
    'Mum: Now first, you need to take away all of the things that stop you working.\n' +
    'Tom: What do you mean?\n' +
    'Mum: First, turn off your music. Music doesn\'t help you study.\n' +
    'Tom: OK. No music.\n' +
    'Mum: And put the dog outside!\n' +
    'Tom: What?\n' +
    'Mum: Well, every time the dog goes into your room, you stop studying to pat it. Spot stops you working!\n' +
    'Tom: OK. Bye, Spot!\n' +
    'Mum: Have an apple and a glass of water on your desk before you start. Here you are.\n' +
    'Tom: Why?\n' +
    'Mum: Because then you don\'t need to go to the kitchen for something to eat or drink.\n' +
    'Tom: OK.\n' +
    'Mum: Turn off your phone.\n' +
    'Tom: No way!\n' +
    'Mum: Yes. It stops you working. If you turn it off, it\'s easier to concentrate. You can read your messages later.\n' +
    'Tom: OK, but I can\'t turn off the internet on my computer. I need it to look up information.\n' +
    'Mum: OK, but you can turn off your instant messages.\n' +
    'Tom: I know! Mum?\n' +
    'Mum: Yes?\n' +
    'Tom: Thanks.';

  var TS_U1_18 =
    'Marcus: I feel awful. I\'ve got two lots of homework to do today, and all I want to do after school is relax. It\'s not fair.\n' +
    'Catherine: Of course you\'ve got a lot. You didn\'t do any yesterday, did you?\n' +
    'Marcus: No, I didn\'t. I had football practice, and after that I was just too tired for anything else.\n' +
    'Catherine: Well, maybe you could do more homework at the weekends, so you have time for football and other things during the week.\n' +
    'Marcus: But at the weekend I often go out with my family. On Sunday we went to the Science Museum. It was great. I wouldn\'t want to miss doing things like that just because I\'ve got homework!\n' +
    'Catherine: Actually, you\'re quite lucky. I never do anything like that. Homework isn\'t everything ... I\'m sure you learnt just as much there.\n' +
    'Marcus: Yes, but I don\'t suppose the teachers will be interested in that... I\'ve got today\'s maths to do, and I expect it\'ll take me hours.\n' +
    'Catherine: I tell you what... you can come round to my house this afternoon and we\'ll work on it together.\n' +
    'Marcus: I don\'t know ... You\'re really good at maths. You\'ll just finish it quickly and I can\'t do that.\n' +
    'Catherine: It\'s not a competition, is it? It\'s more important that we both finish it, and working together\'ll be much more fun.\n' +
    'Marcus: But if I don\'t do it by myself, I could be in trouble with the teacher.\n' +
    'Catherine: Well, we\'ll tell her you\'re finding it difficult and so I\'m going to try and help you understand it. I\'m sure she won\'t mind that.\n' +
    'Marcus: Alright then, thank you. Perhaps I\'ll feel better about maths if you help me. At the moment, I still don\'t know where to begin.\n' +
    'Catherine: Don\'t worry, we\'ll get there.';

  var TS_U2_14 =
    'Woman: Hello, everyone! Today, we\'re discussing adventure activities, and I\'m talking to Simon Benito, who recently went with his mum to an indoor climbing centre. Simon, what gave your mum the idea to take you there?\n' +
    'Simon: Well, last year my school had a trip to the centre, but I missed it because I was sick. Then, recently she went with a friend and tried it herself - and she loved it! So after that she wanted to take me, too.\n' +
    'Woman: And what did you think when your mum suggested going to the centre?\n' +
    'Simon: Well, I knew I was OK at climbing – we\'ve been climbing on holidays – and I thought we\'d do something similar at the centre. I was really looking forward to it. But then my mum explained that the wall was inside. I wasn\'t so interested when I heard that – I prefer being outside.\n' +
    'Woman: But did you meet lots of people there?\n' +
    'Simon: Well, yes - that was great! It was early morning when we arrived and the centre had just opened, so it was quiet, but lots of people came later in the morning - and for once I wasn\'t the youngest. I\'d expected it\'d be mainly young people there, but there were people of all ages – serious climbers, mums with five-year olds...and teenagers like me!\n' +
    'Woman: So what was the climbing wall like?\n' +
    'Simon: Well, luckily it had rocks of different sizes to help you climb. So there was little chance of falling off. And I\'d imagined it would look high before you started to climb, but actually it didn\'t seem that far to the top. There were lots of really useful holes all over it, too, to put your feet in – green ones for an easy climb, red for more difficult.\n' +
    'Woman: So what was your first climb like? Was it easy?\n' +
    'Simon: No! The instructor showed us what to do and I thought I\'d soon get to the top, but I was the last to get there, so I was annoyed with myself. The instructor warned us it can be painful for your arms, too, but I didn\'t notice. And I did improve.\n' +
    'Woman: So what did you learn from your visit?\n' +
    'Simon: Well, it was great to be with other people who all like doing the same thing! And when I was climbing I had to think carefully where to put my feet before I moved – so that\'s helped me to think first before I do things. It\'s shown me that I am fitter than my friends who spend too much time on their computers.\n' +
    'Woman: Well, thanks, Simon!';

  var TS_U2_15 =
    'Thomas: So Ruby, what about this poster for the school sports day. How shall we start?\n' +
    'Ruby: Well, Thomas, I think you should draw a rough copy on this paper first and then do a final copy when we\'ve got everything right.\n' +
    'Thomas: Good idea. Well, let\'s get a bigger piece of paper...that paper\'s too small.\n' +
    'Ruby: I think last year\'s poster was 40 centimetres by 60 centimetres.\n' +
    'Thomas: That was a good size, so there\'s no reason to change it and we\'ll make it black and white again. I think that looks best.\n' +
    'Ruby: But wouldn\'t it be a good idea to show our new sports colours are purple and yellow?\n' +
    'Thomas: That\'s a good point but think of the cost! We need to do at least 20 copies.\n' +
    'Ruby: Oh, I forgot about the money...of course. So what shall we put at the top of the poster? Do you think we should have our school name there?\n' +
    'Thomas: I\'d prefer it in the centre so that it\'s the first thing people notice.\n' +
    'Ruby: That\'s where the photograph should go, I think. And then we can put the date and the time underneath it.\n' +
    'Thomas: OK. Which picture are we going to use?\n' +
    'Ruby: Well, there are three here. This one of the football team isn\'t very good. And this one\'s too dark.\n' +
    'Thomas: I prefer this photo taken last week of the baseball game. It\'s a very popular new sport at our school.\n' +
    'Ruby: Fine. So that just leaves how to write the words. Do you think we should use all capital letters?\n' +
    'Thomas: Let\'s see. If we put the school name and address here. They should be in capitals but there isn\'t room for everything so big.\n' +
    'Ruby: But people need to see the date and time clearly. I know everybody knows the school address so that can be tiny.\n' +
    'Thomas: OK. Let\'s try it that way.\n' +
    'Ruby: I think it\'s going to be a really good poster.';

  var DATA = {
    activeTemplate:
      '[Lần nghe 1 — Ý chính & từ khóa]:\n' +
      '- Chủ đề / nhân vật:\n' +
      '- Con số / ngày giờ / địa điểm nghe được:\n\n' +
      '[Lần nghe 2 — Bẫy đổi ý & chi tiết cần kiểm lại]:\n' +
      '- Điểm dễ nhầm / phủ định:\n' +
      '- Đoạn khó (đã lặp A–B):',

    items: [
      /* ===== UNIT 1 (7 bài — KEY + Tapescript gốc) ===== */
      {
        id: 'supp-u1-14-1',
        code: 'U1.14a',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 14.1 — Phỏng vấn Stella Kim (Câu hỏi)',
        subtitle: 'Nghe và ghi lại 6 câu hỏi của người dẫn chương trình',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 14.1          (Supplementary Materials for COMPACT PET).mp3',
        note: 'Ghi lại đúng 6 câu hỏi phỏng vấn (không bắt buộc đúng từng dấu chấm hỏi).',
        sections: [
          {
            title: 'Exercise 14.1 — 6 câu hỏi phỏng vấn',
            questions: [
              { num: '1', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 1 (họ)', display: "What's your last name?", accepted: ["What's your last name?", 'What is your last name?'] },
              { num: '2', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 2 (quê quán)', display: 'Where are you from?', accepted: ['Where are you from?'] },
              { num: '3', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 3 (nơi ở)', display: 'Where do you live?', accepted: ['Where do you live?'] },
              { num: '4', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 4 (nơi làm việc)', display: 'Where do you work?', accepted: ['Where do you work?'] },
              { num: '5', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 5 (thời gian rảnh)', display: 'What do you do in your free time?', accepted: ['What do you do in your free time?'] },
              { num: '6', type: 'fill', kind: 'sentence', prompt: 'Câu hỏi 6 (thể loại nhạc yêu thích)', display: "What's your favourite kind of music?", accepted: ["What's your favourite kind of music?", 'What is your favourite kind of music?', "What's your favorite kind of music?", 'What is your favorite kind of music?'] }
            ]
          }
        ],
        tapescript: TS_U1_14
      },
      {
        id: 'supp-u1-14-2',
        code: 'U1.14b',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 14.2 — Phỏng vấn Stella Kim (Câu trả lời)',
        subtitle: 'Điền câu trả lời đầy đủ hoặc từ khóa chính của Stella',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 14.2          (Supplementary Materials for COMPACT PET).mp3',
        note: 'Chấp nhận cả câu đầy đủ theo KEY PDF lẫn từ khóa chính (ví dụ: Kim / Toronto).',
        sections: [
          {
            title: 'Exercise 14.2 — 6 câu trả lời',
            questions: [
              { num: '1', type: 'fill', kind: 'sentence', prompt: '1. Last name', display: 'My last name is Kim.', accepted: ['My last name is Kim', 'Kim', "It's Kim", 'Stella Kim'] },
              { num: '2', type: 'fill', kind: 'sentence', prompt: '2. Hometown (Where from)', display: "I'm from Toronto.", accepted: ["I'm from Toronto", 'I am from Toronto', 'Toronto'] },
              { num: '3', type: 'fill', kind: 'sentence', prompt: '3. Current city (Where live)', display: 'I live in Paris.', accepted: ['I live in Paris', 'Paris'] },
              { num: '4', type: 'fill', kind: 'sentence', prompt: '4. Workplace (Where work)', display: 'I work mainly in France.', accepted: ['I work mainly in France', 'mainly in France', 'France', 'in France', 'Paris'] },
              { num: '5', type: 'fill', kind: 'sentence', prompt: '5. Free-time activities', display: 'I love to travel and read.', accepted: ['I love to travel and read', 'travel and read', 'travelling and reading', 'traveling and reading', 'read and travel'] },
              { num: '6', type: 'fill', kind: 'sentence', prompt: '6. Favourite music', display: 'I like all kinds of music, but classical music is my favourite.', accepted: ['I like all kinds of music, but classical music is my favourite', 'I like all kinds of music, but classical music is my favorite', 'classical music', 'classical'] }
            ]
          }
        ],
        tapescript: TS_U1_14
      },
      {
        id: 'supp-u1-15-1',
        code: 'U1.15a',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 15.1 — Sở thích (Matching a–d)',
        subtitle: 'Ghép 4 nhân vật với sở thích tương ứng',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 15.1          (Supplementary Materials for COMPACT PET).mp3',
        note: 'Lựa chọn theo Tapescript: a. Fishing · b. Cooking · c. Reading · d. Doing magic tricks.',
        sections: [
          {
            title: 'Exercise 15.1 — Ghép nhân vật với a–d',
            questions: [
              { num: '1', type: 'choice', prompt: '1. Claudia', options: ['a', 'b', 'c', 'd'], answer: 'c' },
              { num: '2', type: 'choice', prompt: '2. Brian', options: ['a', 'b', 'c', 'd'], answer: 'b' },
              { num: '3', type: 'choice', prompt: '3. Linda', options: ['a', 'b', 'c', 'd'], answer: 'd' },
              { num: '4', type: 'choice', prompt: '4. Evan', options: ['a', 'b', 'c', 'd'], answer: 'a' }
            ]
          }
        ],
        tapescript: TS_U1_15
      },
      {
        id: 'supp-u1-15-2',
        code: 'U1.15b',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 15.2 — Sở thích: Ưu & nhược điểm',
        subtitle: 'Hoàn thành vế sau "but" cho từng sở thích',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 15.2          (Supplementary Materials for COMPACT PET).mp3',
        note: 'Có thể gõ vế sau "but" hoặc cả câu hoàn chỉnh theo KEY PDF.',
        sections: [
          {
            title: 'Exercise 15.2 — 4 câu ưu & nhược điểm',
            questions: [
              { num: '1', type: 'fill', kind: 'sentence', prompt: "1. Reading doesn't cost much, but ...", display: "Reading doesn't cost much, but it makes me sleepy.", accepted: ['it makes me sleepy', 'makes me sleepy', 'sleepy', "Reading doesn't cost much, but it makes me sleepy"] },
              { num: '2', type: 'fill', kind: 'sentence', prompt: '2. Cooking is creative, but ...', display: 'Cooking is creative, but it takes a lot of time.', accepted: ['it takes a lot of time', 'takes a lot of time', 'a lot of time', 'Cooking is creative, but it takes a lot of time'] },
              { num: '3', type: 'fill', kind: 'sentence', prompt: '3. Doing magic tricks is a good way to meet people, but ...', display: "Doing magic tricks is a good way to meet people, but sometimes, it's boring.", accepted: ["sometimes it's boring", "sometimes, it's boring", "it's boring", 'boring', "Doing magic tricks is a good way to meet people, but sometimes, it's boring"] },
              { num: '4', type: 'fill', kind: 'sentence', prompt: '4. Fishing is relaxing, but ...', display: "Fishing is relaxing, but it's expensive.", accepted: ["it's expensive", 'it is expensive', 'expensive', "Fishing is relaxing, but it's expensive"] }
            ]
          }
        ],
        tapescript: TS_U1_15
      },
      {
        id: 'supp-u1-16',
        code: 'U1.16',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 16 — Sở thích: David (D) hay Polly (P)',
        subtitle: '9 câu phân biệt ý thích giữa David và Polly',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 16             (Supplementary Materials for COMPACT PET).mp3',
        note: 'Chọn D (David) hoặc P (Polly) theo phiếu bài tập Unit 1 Ex 16; đối chiếu chi tiết trong Tapescript bên dưới.',
        sections: [
          {
            title: 'Exercise 16 — Chọn D hoặc P',
            questions: [
              { num: '1', type: 'choice', prompt: 'Câu 1', options: ['D', 'P'], answer: 'D' },
              { num: '2', type: 'choice', prompt: 'Câu 2', options: ['D', 'P'], answer: 'D' },
              { num: '3', type: 'choice', prompt: 'Câu 3', options: ['D', 'P'], answer: 'D' },
              { num: '4', type: 'choice', prompt: 'Câu 4', options: ['D', 'P'], answer: 'P' },
              { num: '5', type: 'choice', prompt: 'Câu 5', options: ['D', 'P'], answer: 'P' },
              { num: '6', type: 'choice', prompt: 'Câu 6', options: ['D', 'P'], answer: 'D' },
              { num: '7', type: 'choice', prompt: 'Câu 7', options: ['D', 'P'], answer: 'P' },
              { num: '8', type: 'choice', prompt: 'Câu 8', options: ['D', 'P'], answer: 'P' },
              { num: '9', type: 'choice', prompt: 'Câu 9', options: ['D', 'P'], answer: 'D' }
            ]
          }
        ],
        tapescript: TS_U1_16
      },
      {
        id: 'supp-u1-17',
        code: 'U1.17',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 17 — Mẹo tập trung học (Tom & Mum)',
        subtitle: 'Xếp thứ tự 6 lời khuyên + 8 câu True/False',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 17             (Supplementary Materials for COMPACT PET).mp3',
        note: 'Gồm 2 phần đúng như KEY PDF Unit 1 (Ex 17.1 & Ex 17.2).',
        sections: [
          {
            title: 'Ex 17.1 — Đánh số thứ tự 1–6 cho 6 lời khuyên',
            questions: [
              { num: '17.1-1', type: 'choice', prompt: 'Turn off your music.', options: ['1', '2', '3', '4', '5', '6'], answer: '2' },
              { num: '17.1-2', type: 'choice', prompt: 'Take away the things that stop you working.', options: ['1', '2', '3', '4', '5', '6'], answer: '1' },
              { num: '17.1-3', type: 'choice', prompt: 'Turn off your phone.', options: ['1', '2', '3', '4', '5', '6'], answer: '5' },
              { num: '17.1-4', type: 'choice', prompt: 'Have something to eat and drink on your desk.', options: ['1', '2', '3', '4', '5', '6'], answer: '4' },
              { num: '17.1-5', type: 'choice', prompt: 'Put your pet outside.', options: ['1', '2', '3', '4', '5', '6'], answer: '3' },
              { num: '17.1-6', type: 'choice', prompt: 'Turn off your instant messages.', options: ['1', '2', '3', '4', '5', '6'], answer: '6' }
            ]
          },
          {
            title: 'Ex 17.2 — Chọn True hoặc False (8 câu theo phiếu bài tập)',
            questions: [
              { num: '17.2-1', type: 'choice', prompt: 'Câu 1', options: ['True', 'False'], answer: 'False' },
              { num: '17.2-2', type: 'choice', prompt: 'Câu 2', options: ['True', 'False'], answer: 'False' },
              { num: '17.2-3', type: 'choice', prompt: 'Câu 3', options: ['True', 'False'], answer: 'True' },
              { num: '17.2-4', type: 'choice', prompt: 'Câu 4', options: ['True', 'False'], answer: 'False' },
              { num: '17.2-5', type: 'choice', prompt: 'Câu 5', options: ['True', 'False'], answer: 'True' },
              { num: '17.2-6', type: 'choice', prompt: 'Câu 6', options: ['True', 'False'], answer: 'True' },
              { num: '17.2-7', type: 'choice', prompt: 'Câu 7', options: ['True', 'False'], answer: 'True' },
              { num: '17.2-8', type: 'choice', prompt: 'Câu 8', options: ['True', 'False'], answer: 'True' }
            ]
          }
        ],
        tapescript: TS_U1_17
      },
      {
        id: 'supp-u1-18',
        code: 'U1.18',
        group: 'supp',
        unit: 1,
        hasKey: true,
        title: 'Unit 1 · Ex 18 — Bài tập về nhà (Marcus & Catherine)',
        subtitle: '6 câu xác định YES / NO theo hội thoại',
        audio: 'Listening File - Supplementary Materials/U1-Listening-Excercise 18             (Supplementary Materials for COMPACT PET).mp3',
        note: 'Đối chiếu 6 câu trên phiếu bài tập Unit 1 Ex 18; xem nguyên văn hội thoại trong Tapescript bên dưới.',
        sections: [
          {
            title: 'Exercise 18 — Chọn YES hoặc NO',
            questions: [
              { num: '1', type: 'choice', prompt: 'Câu 1', options: ['YES', 'NO'], answer: 'NO' },
              { num: '2', type: 'choice', prompt: 'Câu 2', options: ['YES', 'NO'], answer: 'NO' },
              { num: '3', type: 'choice', prompt: 'Câu 3', options: ['YES', 'NO'], answer: 'YES' },
              { num: '4', type: 'choice', prompt: 'Câu 4', options: ['YES', 'NO'], answer: 'YES' },
              { num: '5', type: 'choice', prompt: 'Câu 5', options: ['YES', 'NO'], answer: 'YES' },
              { num: '6', type: 'choice', prompt: 'Câu 6', options: ['YES', 'NO'], answer: 'NO' }
            ]
          }
        ],
        tapescript: TS_U1_18
      },

      /* ===== UNIT 2 (2 bài — KEY + Tapescript gốc) ===== */
      {
        id: 'supp-u2-14',
        code: 'U2.14',
        group: 'supp',
        unit: 2,
        hasKey: true,
        title: 'Unit 2 · Ex 14 — Indoor Climbing Centre (Simon Benito)',
        subtitle: '6 câu trắc nghiệm A / B / C theo bài phỏng vấn',
        audio: 'Listening File - Supplementary Materials/U2-Listening-Exercise 14 (Supplementary Materials for COMPACT PET).mp3',
        note: 'Chọn A, B hoặc C theo phiếu bài tập Unit 2 Ex 14; xem chi tiết trong Tapescript bên dưới.',
        sections: [
          {
            title: 'Exercise 14 — Trắc nghiệm A / B / C',
            questions: [
              { num: '1', type: 'choice', prompt: 'Câu 1', options: ['A', 'B', 'C'], answer: 'A' },
              { num: '2', type: 'choice', prompt: 'Câu 2', options: ['A', 'B', 'C'], answer: 'C' },
              { num: '3', type: 'choice', prompt: 'Câu 3', options: ['A', 'B', 'C'], answer: 'B' },
              { num: '4', type: 'choice', prompt: 'Câu 4', options: ['A', 'B', 'C'], answer: 'C' },
              { num: '5', type: 'choice', prompt: 'Câu 5', options: ['A', 'B', 'C'], answer: 'A' },
              { num: '6', type: 'choice', prompt: 'Câu 6', options: ['A', 'B', 'C'], answer: 'B' }
            ]
          }
        ],
        tapescript: TS_U2_14
      },
      {
        id: 'supp-u2-15',
        code: 'U2.15',
        group: 'supp',
        unit: 2,
        hasKey: true,
        title: 'Unit 2 · Ex 15 — School Sports Day Poster (Thomas & Ruby)',
        subtitle: '6 câu A (YES) / B (NO) theo cuộc thảo luận làm poster',
        audio: 'Listening File - Supplementary Materials/U2-Listening-Exercise 15 (Supplementary Materials for COMPACT PET).mp3',
        note: 'Quy ước theo đề: A = YES / B = NO.',
        sections: [
          {
            title: 'Exercise 15 — Chọn A (YES) hoặc B (NO)',
            questions: [
              { num: '1', type: 'choice', prompt: 'Câu 1', options: ['A', 'B'], answer: 'A' },
              { num: '2', type: 'choice', prompt: 'Câu 2', options: ['A', 'B'], answer: 'B' },
              { num: '3', type: 'choice', prompt: 'Câu 3', options: ['A', 'B'], answer: 'B' },
              { num: '4', type: 'choice', prompt: 'Câu 4', options: ['A', 'B'], answer: 'A' },
              { num: '5', type: 'choice', prompt: 'Câu 5', options: ['A', 'B'], answer: 'B' },
              { num: '6', type: 'choice', prompt: 'Câu 6', options: ['A', 'B'], answer: 'B' }
            ]
          }
        ],
        tapescript: TS_U2_15
      },

      /* ===== UNIT 3 (5 bài — Nghe chủ động, chưa có KEY PDF gốc) ===== */
      {
        id: 'supp-u3-10',
        code: 'U3.10',
        group: 'supp',
        unit: 3,
        hasKey: false,
        title: 'Unit 3 · Exercise 10 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U3-Listening-Exercise 10 (Supplementary Materials for COMPACT PET).mp3'
      },
      {
        id: 'supp-u3-11',
        code: 'U3.11',
        group: 'supp',
        unit: 3,
        hasKey: false,
        title: 'Unit 3 · Exercise 11 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U3-Listening-Exercise 11 (Supplementary Materials for COMPACT PET) (2).mp3'
      },
      {
        id: 'supp-u3-12',
        code: 'U3.12',
        group: 'supp',
        unit: 3,
        hasKey: false,
        title: 'Unit 3 · Exercise 12 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U3-Listening-Exercise 12 (Supplementary Materials for COMPACT PET).mp3'
      },
      {
        id: 'supp-u3-13',
        code: 'U3.13',
        group: 'supp',
        unit: 3,
        hasKey: false,
        title: 'Unit 3 · Exercise 13 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U3-Listening-Exercise 13 (Supplementary Materials for COMPACT PET).mp3'
      },
      {
        id: 'supp-u3-14',
        code: 'U3.14',
        group: 'supp',
        unit: 3,
        hasKey: false,
        title: 'Unit 3 · Exercise 14 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U3-Listening-Exercise 14 (Supplementary Materials for COMPACT PET)(1).mp3'
      },

      /* ===== UNIT 4 (3 bài — Nghe chủ động, gồm 1 .mp4) ===== */
      {
        id: 'supp-u4-11',
        code: 'U4.11',
        group: 'supp',
        unit: 4,
        hasKey: false,
        title: 'Unit 4 · Exercise 11 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U4-Listening-Exercise 11 ( Supplementary Materials for COMPACT PET).mp3'
      },
      {
        id: 'supp-u4-12-13',
        code: 'U4.12',
        group: 'supp',
        unit: 4,
        hasKey: false,
        title: 'Unit 4 · Exercise 12 & 13 (Supplementary)',
        subtitle: 'Nghe chủ động · lặp đoạn A–B · ghi chú tự kiểm tra',
        audio: 'Listening File - Supplementary Materials/U4-Listening-Exercise 12 & Exercise 13 (Supplementary for COMPACT PET).mp3'
      },
      {
        id: 'supp-u4-14-15',
        code: 'U4.14',
        group: 'supp',
        unit: 4,
        hasKey: false,
        title: 'Unit 4 · Exercise 14 & 15 (Supplementary · MP4)',
        subtitle: 'Định dạng MP4 AAC — phát trực tiếp bằng thanh nghe nổi',
        audio: 'Listening File - Supplementary Materials/U4-Listening-Exercise 14 & Exercise 15 (Supplementary for COMPACT PET).mp4',
        note: 'Định dạng MP4 AAC — phát trực tiếp bằng thanh nghe nổi.'
      },

      /* ===== WORKBOOK CD U1–U4 (4 bài — Nghe chủ động) ===== */
      {
        id: 'wb-u1',
        code: 'WB1',
        group: 'workbook',
        unit: 1,
        hasKey: false,
        title: 'Compact Workbook CD — Unit 1',
        subtitle: 'Audio sách bài tập Unit 1 · nghe chủ động & lặp A–B',
        audio: 'Compact workbook CD/unit 1 .mp3'
      },
      {
        id: 'wb-u2',
        code: 'WB2',
        group: 'workbook',
        unit: 2,
        hasKey: false,
        title: 'Compact Workbook CD — Unit 2',
        subtitle: 'Audio sách bài tập Unit 2 · nghe chủ động & lặp A–B',
        audio: 'Compact workbook CD/unit 2.mp3'
      },
      {
        id: 'wb-u3',
        code: 'WB3',
        group: 'workbook',
        unit: 3,
        hasKey: false,
        title: 'Compact Workbook CD — Unit 3',
        subtitle: 'Audio sách bài tập Unit 3 · nghe chủ động & lặp A–B',
        audio: 'Compact workbook CD/unit 3.mp3'
      },
      {
        id: 'wb-u4',
        code: 'WB4',
        group: 'workbook',
        unit: 4,
        hasKey: false,
        title: 'Compact Workbook CD — Unit 4',
        subtitle: 'Audio sách bài tập Unit 4 · nghe chủ động & lặp A–B',
        audio: 'Compact workbook CD/unit 4.mp3'
      }
    ]
  };

  if (typeof window !== 'undefined') {
    window.TA1_LISTENING_SUPP_DATA = DATA;
  } else if (typeof globalThis !== 'undefined') {
    globalThis.TA1_LISTENING_SUPP_DATA = DATA;
  }
})();
