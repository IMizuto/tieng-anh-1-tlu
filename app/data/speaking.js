/* Dữ liệu Speaking TA1 (ENGL112 — ĐH Thủy Lợi)
 * Nguồn: 2. Các chủ đề luyện NÓI (TA1-K63-Speaking Cards).pdf & Cấu trúc đề thi (For SS).pdf
 * Zero-PII: bài mẫu dùng tên giả định "Minh", không chứa thông tin cá nhân thật.
 */
window.TA1_SPEAKING_DATA = {
  part1: {
    id: 'part1',
    code: 'P1',
    title: 'Your personal information',
    titleVi: 'Giới thiệu bản thân (Part 1)',
    durationSec: 120,
    points: '3 điểm · ≤ 2 phút',
    questions: [
      { text: "What's your name?" },
      { text: 'How old are you? (Date of birth)' },
      { text: 'Where are you from? (Place of birth)' },
      { text: 'Where do you live? (Address)' },
      { text: 'What do you like doing in your free time? (Hobbies)' },
      { text: 'What sort of person are you? (Study & Personality)' }
    ],
    skeleton:
      'Good morning/afternoon, teacher. My full name is [Họ và tên].\n' +
      'I am [tuổi] years old, and I was born on [ngày tháng năm sinh].\n' +
      'I come from [quê quán], and now I live in [địa chỉ/quận tại Hà Nội] with [my family / my friends / in a dormitory].\n' +
      'Currently, I am a first-year student at Thuyloi University, majoring in [ngành học].\n' +
      'In my free time, I really enjoy [sở thích 1] and [sở thích 2] because they help me relax after class.\n' +
      'As for my personality, I think I am a [tính cách 1] and [tính cách 2] person. Thank you for listening!',
    phrases: [
      { en: 'My full name is...', vi: 'Tên đầy đủ của em là...' },
      { en: 'I was born on... in...', vi: 'Em sinh ngày... tại...' },
      { en: 'I am currently a freshman at Thuyloi University', vi: 'Hiện em là sinh viên năm nhất ĐH Thủy Lợi' },
      { en: 'majoring in...', vi: 'chuyên ngành...' },
      { en: 'In my free time, I am keen on...', vi: 'Vào thời gian rảnh, em thích...' },
      { en: 'It helps me unwind after long classes', vi: 'Nó giúp em thư giãn sau giờ học dài' },
      { en: 'I would describe myself as...', vi: 'Em miêu tả bản thân mình là người...' }
    ],
    sample:
      'Good morning, teacher. My full name is Minh. I am nineteen years old, and my birthday is on the twelfth of May. ' +
      'I come from Hai Duong Province, and now I am living in a small rented room in Dong Da District, Hanoi. ' +
      'At the moment, I am a first-year student at Thuyloi University, majoring in Information Technology. ' +
      'In my free time, I enjoy listening to music, jogging in the park, and watching English videos because they help me relax and improve my skills. ' +
      'As for my personality, I think I am a friendly, hard-working, and responsible person. I always try to finish my homework on time and help my classmates whenever I can. Thank you for listening.',
    sampleVi:
      'Chào thầy/cô. Em tên là Minh, 19 tuổi, quê Hải Dương, hiện đang thuê phòng ở quận Đống Đa (Hà Nội). Em là sinh viên năm nhất ngành CNTT tại ĐH Thủy Lợi. Lúc rảnh em thích nghe nhạc, chạy bộ và xem video tiếng Anh. Em là người thân thiện, chăm chỉ và có trách nhiệm.'
  },

  cards: [
    {
      id: 'u1-1',
      unit: 1,
      code: '1.1',
      title: 'Your university',
      titleVi: 'Trường đại học của bạn',
      durationSec: 180,
      questions: [
        { text: 'Which university do you go to?' },
        { text: 'Where is it? / Where is your university?' },
        { text: "What's your university like? (Describe it with 3 different adjectives.)" },
        { text: 'What facilities does your university have?' },
        { text: 'What do you like most about your university?' }
      ],
      skeleton:
        'I am currently studying at [tên trường: Thuyloi University].\n' +
        'It is located on [tên đường: Tay Son Street] in [quận/thành phố: Dong Da District, Hanoi].\n' +
        'If I had to describe my university with three adjectives, I would say it is [tính từ 1: modern], [tính từ 2: spacious], and [tính từ 3: friendly].\n' +
        'It has great facilities such as [cơ sở vật chất 1: a large library], [cơ sở vật chất 2: computer labs], and [cơ sở vật chất 3: sports fields / a canteen].\n' +
        'What I like most about my university is [điều thích nhất] because [lý do ngắn gọn].',
      phrases: [
        { en: 'is located on / in...', vi: 'tọa lạc trên đường / tại...' },
        { en: 'spacious and modern campus', vi: 'khuôn viên rộng rãi và hiện đại' },
        { en: 'well-equipped laboratories', vi: 'phòng thí nghiệm trang bị đầy đủ' },
        { en: 'a quiet library for self-study', vi: 'thư viện yên tĩnh để tự học' },
        { en: 'supportive lecturers', vi: 'giảng viên tận tình hỗ trợ' },
        { en: 'What I like most about... is...', vi: 'Điều em thích nhất ở... là...' }
      ],
      sample:
        'I go to Thuyloi University, which is one of the most famous engineering universities in Vietnam. ' +
        'The main campus is located at 175 Tay Son Street in Dong Da District, right in the centre of Hanoi, so it is very convenient to get there by bus or motorbike. ' +
        'To describe my university with three adjectives, I would say it is spacious, modern, and welcoming. ' +
        'The school offers many useful facilities, including a large library, well-equipped computer labs, air-conditioned classrooms, a clean canteen, and several sports fields for football and badminton. ' +
        'What I like most about Thuyloi University is the active learning environment and our supportive lecturers. They always encourage us to ask questions and work well in teams.',
      sampleVi:
        'Em học ĐH Thủy Lợi ở 175 Tây Sơn, Đống Đa, Hà Nội. Ba tính từ miêu tả trường là rộng rãi, hiện đại và thân thiện. Trường có thư viện lớn, phòng máy tính, phòng học điều hòa, căng tin và sân thể thao. Em thích nhất môi trường năng động và thầy cô tận tình.'
    },
    {
      id: 'u1-2',
      unit: 1,
      code: '1.2',
      title: 'Your study',
      titleVi: 'Việc học của bạn',
      durationSec: 180,
      questions: [
        { text: 'Do you enjoy studying at TLU university? Why (not)?' },
        { text: "What's your major? Name some subjects you have to study for your major." },
        { text: "What's your favourite subject? How do you learn it?" },
        { text: 'Do you have to wear uniforms to school?' },
        { text: 'Can you join / Would you like to join clubs at your university? What clubs?' }
      ],
      skeleton:
        'Yes, I really enjoy studying at TLU because [lý do: friendly classmates / useful lessons / good environment].\n' +
        'My major is [tên ngành], and I have to study several subjects such as [môn 1], [môn 2], and [môn 3].\n' +
        'My favourite subject is [môn yêu thích]. To learn it well, I usually [cách học: take notes / practise exercises / watch tutorials].\n' +
        'No, we do not have to wear uniforms on normal days, only [ngoại lệ: during PE classes / special events].\n' +
        'Yes, I would love to join [tên câu lạc bộ] because it helps me [lợi ích: make new friends / improve soft skills].',
      phrases: [
        { en: 'major in...', vi: 'theo học chuyên ngành...' },
        { en: 'compulsory subjects', vi: 'các môn học bắt buộc' },
        { en: 'practise regularly every evening', vi: 'luyện tập đều đặn mỗi tối' },
        { en: 'take clear notes in class', vi: 'ghi chép rõ ràng trên lớp' },
        { en: 'wear casual clothes to class', vi: 'mặc trang phục thoải mái đi học' },
        { en: 'develop teamwork and communication skills', vi: 'phát triển kỹ năng làm việc nhóm và giao tiếp' }
      ],
      sample:
        'Yes, I really enjoy studying at TLU university because the teachers are approachable and my classmates are very friendly. ' +
        'My major is Civil Engineering, so I have to study compulsory subjects such as Advanced Mathematics, Physics, Technical Drawing, and English. ' +
        'Among them, my favourite subject is English. I learn it by reviewing vocabulary for twenty minutes every evening, listening to short KET recordings, and practising speaking with my friends. ' +
        'Unlike high school, we do not have to wear uniforms every day; we only wear sports clothes for PE lessons. ' +
        'Also, there are many exciting clubs on campus. I would like to join the English Club and the Badminton Club to make new friends and build my confidence.',
      sampleVi:
        'Em rất thích học tại TLU vì thầy cô dễ gần, bạn bè thân thiện. Ngành của em là Kỹ thuật xây dựng (Toán cao cấp, Vật lý, Vẽ kỹ thuật, Tiếng Anh). Môn yêu thích là Tiếng Anh, học bằng cách ôn từ và luyện nghe/nói mỗi tối. Không bắt buộc đồng phục trừ giờ thể dục, và em muốn tham gia CLB Tiếng Anh & Cầu lông.'
    },
    {
      id: 'u2-1',
      unit: 2,
      code: '2.1',
      title: 'Hobbies & Leisure Activities',
      titleVi: 'Sở thích & hoạt động giải trí',
      durationSec: 180,
      questions: [
        { text: 'What is your hobby?' },
        { text: 'When did you start (doing) it?' },
        { text: 'Is it an expensive hobby? Explain.' },
        { text: 'How much time do you spend doing it?' },
        { text: 'Why do you like it?' }
      ],
      skeleton:
        'In my free time, my favourite hobby is [tên sở thích].\n' +
        'I started doing it [thời gian: about two years ago / when I was in high school].\n' +
        'I do not think it is an expensive hobby because [giải thích chi phí].\n' +
        'I usually spend about [số phút/giờ] a [day / week] doing it, especially [thời điểm: in the evening / at weekends].\n' +
        'I really like this hobby because it helps me [lợi ích 1] and [lợi ích 2].',
      phrases: [
        { en: 'take up a hobby', vi: 'bắt đầu một sở thích mới' },
        { en: 'budget-friendly / affordable', vi: 'tiết kiệm / vừa túi tiền' },
        { en: 'spend around an hour a day on...', vi: 'dành khoảng 1 tiếng mỗi ngày cho...' },
        { en: 'relieve stress after studying', vi: 'giải tỏa căng thẳng sau giờ học' },
        { en: 'broaden my knowledge', vi: 'mở rộng kiến thức' },
        { en: 'cost almost nothing', vi: 'gần như không tốn kém' }
      ],
      sample:
        'My favourite hobby is reading comic books and short English stories. ' +
        'I started this hobby about five years ago when I was in secondary school. My older brother gave me a set of adventure books for my birthday, and I fell in love with reading immediately. ' +
        'It is definitely not an expensive hobby for me because I often borrow books from the university library or read free e-books on my phone. ' +
        'I usually spend around forty-five minutes every night before bed reading, and a bit longer at weekends. ' +
        'I enjoy it so much because reading helps me relieve stress after long lectures, sparks my imagination, and teaches me lots of useful new vocabulary.',
      sampleVi:
        'Sở thích của em là đọc truyện và sách ngắn tiếng Anh, bắt đầu từ 5 năm trước. Không tốn kém vì em mượn thư viện hoặc đọc e-book miễn phí. Em dành khoảng 45 phút mỗi tối trước khi ngủ. Em thích vì giúp giảm căng thẳng, tăng trí tưởng tượng và học thêm từ vựng.'
    },
    {
      id: 'u2-2',
      unit: 2,
      code: '2.2',
      title: 'Sports',
      titleVi: 'Thể thao',
      durationSec: 180,
      questions: [
        { text: 'What is your favourite sport?' },
        { text: 'When did you start doing it?' },
        { text: 'Who taught you how to play? Or did you learn it yourself?' },
        { text: 'How often do you do it? Where? With whom?' },
        { text: 'Why do you like it?' }
      ],
      skeleton:
        'My favourite sport is [tên môn thể thao].\n' +
        'I first started playing it [thời gian: three years ago / when I was a child].\n' +
        '[Ai dạy: My father / My PE teacher / I learned it myself by watching videos] taught me how to play.\n' +
        'I usually play it [tần suất: twice or three times a week] at [địa điểm] with [người chơi cùng].\n' +
        'I love this sport because it helps me [lợi ích sức khỏe] and [lợi ích tinh thần/xã hội].',
      phrases: [
        { en: 'keep fit and stay healthy', vi: 'giữ dáng và khỏe mạnh' },
        { en: 'play badminton / football', vi: 'chơi cầu lông / bóng đá' },
        { en: 'learn the basic rules', vi: 'học các luật chơi cơ bản' },
        { en: 'twice / three times a week', vi: 'hai / ba lần một tuần' },
        { en: 'recharge my batteries', vi: 'nạp lại năng lượng' },
        { en: 'build strong teamwork', vi: 'xây dựng tinh thần đồng đội' }
      ],
      sample:
        'My favourite sport is badminton. It is very popular among students in Vietnam because it is easy to start and super fun to play. ' +
        'I began playing badminton when I was in grade eight. At first, my father taught me how to hold the racket and serve properly, and then I practised more during PE lessons at school. ' +
        'Nowadays, I play it three times a week in the late afternoon at a court near my university with my roommates. ' +
        'I love badminton because it keeps me fit, improves my reflexes, and helps me recharge my energy after staring at a laptop screen all day. It is also a great way to hang out with friends.',
      sampleVi:
        'Môn thể thao yêu thích là cầu lông, bắt đầu từ lớp 8 do bố dạy cầm vợt và giao cầu. Hiện em chơi 3 lần/tuần vào cuối chiều ở sân gần trường cùng bạn cùng phòng. Môn này giúp khỏe mạnh, phản xạ tốt và giải tỏa sau giờ nhìn máy tính.'
    },
    {
      id: 'u3-1',
      unit: 3,
      code: '3.1',
      title: 'Shopping',
      titleVi: 'Mua sắm',
      durationSec: 180,
      questions: [
        { text: 'Do you like shopping? Why (not)?' },
        { text: 'How often do you go shopping?' },
        { text: 'What do you often buy?' },
        { text: 'Where do you usually shop? What is your favourite shop / place to shop?' },
        { text: 'What is the most popular place to shop in your city/town?' }
      ],
      skeleton:
        '[Yes, I enjoy shopping / Actually, I am not a big fan of shopping] because [lý do].\n' +
        'I usually go shopping [tần suất: once a week / twice a month].\n' +
        'When I go shopping, I often buy [đồ thường mua: food, stationery, or simple clothes].\n' +
        'My favourite place to shop is [nơi/cửa hàng yêu thích] because [giá cả / chất lượng / gần nhà].\n' +
        'In my city, the most popular place to shop is [trung tâm thương mại / khu chợ nổi tiếng].',
      phrases: [
        { en: 'window-shopping', vi: 'đi dạo xem đồ mà chưa mua' },
        { en: 'compare prices before buying', vi: 'so sánh giá trước khi mua' },
        { en: 'daily necessities', vi: 'nhu yếu phẩm hằng ngày' },
        { en: 'reasonable prices / good discounts', vi: 'giá cả hợp lý / giảm giá tốt' },
        { en: 'a wide variety of products', vi: 'nhiều mặt hàng đa dạng' },
        { en: 'shopping mall / local market', vi: 'trung tâm thương mại / chợ địa phương' }
      ],
      sample:
        'Yes, I quite like shopping, especially when there are big discounts or when I need a break from studying. However, I try to spend carefully and always compare prices first. ' +
        'I usually go grocery shopping once a week and buy clothes about once every two months. ' +
        'The things I buy most often are daily necessities like snacks, milk, notebooks, and basic T-shirts. ' +
        'My favourite place to shop is a supermarket near my room because everything is clearly priced and clean. For clothes, I also use shopping apps to save time. ' +
        'In Hanoi, large shopping malls such as Aeon Mall and Vincom Center are probably the most popular places because people can shop, eat, and watch films all in one place.',
      sampleVi:
        'Em khá thích mua sắm nhất là khi giảm giá, nhưng luôn so sánh giá kỹ. Em đi siêu thị 1 lần/tuần và mua quần áo khoảng 2 tháng/lần. Hay mua đồ thiết yếu, vở và áo phông đơn giản. Ở Hà Nội, Aeon Mall và Vincom Center rất được ưa chuộng vì vừa mua sắm vừa ăn uống, xem phim.'
    },
    {
      id: 'u3-2',
      unit: 3,
      code: '3.2',
      title: 'Clothes',
      titleVi: 'Trang phục & quần áo',
      durationSec: 180,
      questions: [
        { text: 'What clothes do you like wearing? Why?' },
        { text: 'Can you name some popular patterns of clothes?' },
        { text: 'What patterns of clothes do you like best?' },
        { text: 'Do you prefer shopping for clothes alone or with others? Why?' },
        { text: 'Where do you often get your clothes from?' }
      ],
      skeleton:
        'I usually like wearing [loại trang phục: casual and comfortable clothes like T-shirts and jeans] because [lý do].\n' +
        'Some popular patterns of clothes are [họa tiết: plain, striped, checked, spotted/polka-dot, and floral].\n' +
        'Personally, I like [họa tiết thích nhất] best because it is [easy to match / neat / stylish].\n' +
        'I prefer shopping for clothes [alone / with my friends or family] because [lý do].\n' +
        'I often buy my clothes from [cửa hàng / online shops] as they are [affordable / convenient].',
      phrases: [
        { en: 'casual and comfortable', vi: 'thoải mái và giản dị' },
        { en: 'plain / striped / checked / floral / spotted', vi: 'trơn / kẻ sọc / caro / hoa / chấm bi' },
        { en: 'easy to mix and match', vi: 'dễ phối đồ' },
        { en: 'give honest advice', vi: 'đưa ra lời khuyên thật lòng' },
        { en: 'try clothes on in the fitting room', vi: 'thử đồ trong phòng thay đồ' },
        { en: 'cotton T-shirt and sneakers', vi: 'áo phông cotton và giày thể thao' }
      ],
      sample:
        'Most of the time, I like wearing casual and comfortable clothes such as a cotton T-shirt, dark jeans, and sneakers. They are practical for riding to university and sitting in class for hours. ' +
        'In fashion, some popular patterns include plain, striped, checked, spotted, and floral designs. ' +
        'Personally, I like plain and simple striped clothes best because they never go out of style and are very easy to mix and match. ' +
        'When buying clothes, I prefer going with my close friend because they can give me honest advice on whether a shirt really suits me. ' +
        'I usually buy clothes from local fashion shops on Cau Giay Street or order basic items online when I know my exact size.',
      sampleVi:
        'Em thích mặc đồ thoải mái như áo phông cotton, quần jeans tối màu và giày thể thao. Các họa tiết phổ biến: trơn, kẻ sọc, caro, chấm bi, hoa. Em thích nhất đồ trơn và kẻ sọc vì dễ phối. Em thích đi mua cùng bạn thân để được góp ý và hay mua ở phố Cầu Giấy hoặc online.'
    },
    {
      id: 'u4-1',
      unit: 4,
      code: '4.1',
      title: 'Entertainment — Watching films on TV',
      titleVi: 'Giải trí — Xem phim trên TV',
      durationSec: 180,
      questions: [
        { text: 'Can you tell me / name some kinds of films?' },
        {
          text: 'Do you prefer watching films on TV or at the cinema?',
          sub: [
            'Why do you like watching films on TV?',
            'On what TV channel do you usually watch films?',
            'How long have you watched films on that channel?',
            'How often do you watch films on TV?',
            'Who do you usually watch films on TV with?',
            'What kinds of films do you usually watch on TV?'
          ]
        }
      ],
      skeleton:
        'There are many kinds of films, such as [kể 4–5 thể loại: action films, comedies, cartoons, horror films, and romantic dramas].\n' +
        'Personally, I prefer watching films on TV rather than at the cinema because [lý do: free / comfortable / can pause anytime].\n' +
        'I usually watch films on [tên kênh: HBO / VTV3 / Star Movies], and I have watched that channel for [khoảng thời gian].\n' +
        'I watch films on TV about [tần suất] with [người xem cùng: my family / roommates].\n' +
        'The kinds of films I enjoy most on TV are [thể loại yêu thích] because they make me feel [cảm xúc].',
      phrases: [
        { en: 'action, comedy, sci-fi, horror, animation', vi: 'hành động, hài, khoa học viễn tưởng, kinh dị, hoạt hình' },
        { en: 'in the comfort of my own home', vi: 'ngay tại sự thoải mái ở nhà mình' },
        { en: 'save money on tickets and snacks', vi: 'tiết kiệm tiền vé và đồ ăn vặt' },
        { en: 'pause or replay a scene', vi: 'tạm dừng hoặc xem lại cảnh phim' },
        { en: 'have watched it for... years', vi: 'đã xem kênh đó được... năm (thì HTHT)' },
        { en: 'quality time with family', vi: 'khoảng thời gian gắn kết cùng gia đình' }
      ],
      sample:
        'There are many popular kinds of films, including action films, comedies, cartoons, documentaries, romantic films, and science fiction movies. ' +
        'Between TV and the cinema, I prefer watching films on TV because it is free, convenient, and I can relax on the sofa in comfortable clothes. I can also pause the film whenever I want to grab a snack. ' +
        'I usually watch movies on VTV3 and HBO. In fact, I have watched films on those channels for nearly six years since I was in secondary school. ' +
        'I watch TV films about twice a week, mostly on weekend evenings with my parents and younger sister. ' +
        'We usually choose comedies or adventure movies because they are funny, relaxing, and suitable for everyone in the family.',
      sampleVi:
        'Các thể loại phim: hành động, hài, hoạt hình, tài liệu, tình cảm, khoa học viễn tưởng. Em thích xem trên TV hơn vì miễn phí, thoải mái và tạm dừng được. Em hay xem VTV3 và HBO được gần 6 năm, mỗi tuần khoảng 2 lần cùng gia đình, chủ yếu phim hài hoặc phiêu lưu.'
    },
    {
      id: 'u4-2',
      unit: 4,
      code: '4.2',
      title: 'Entertainment — Watching films at the cinema',
      titleVi: 'Giải trí — Xem phim tại rạp',
      durationSec: 180,
      questions: [
        { text: 'Can you tell me / name some kinds of films?' },
        {
          text: 'Do you prefer watching films on TV or at the cinema?',
          sub: [
            'Why do you like watching movies at the cinema?',
            'At which cinema do you usually watch movies?',
            'How often do you go to the cinema?',
            'What kinds of films do you usually watch at the cinema?',
            'Who do you usually go to the cinema with?'
          ]
        }
      ],
      skeleton:
        'There are lots of different kinds of films, for example [kể thể loại: action, comedy, adventure, thriller, and animated films].\n' +
        'I prefer watching films at the cinema because of [lý do: the huge screen, powerful sound system, and exciting atmosphere].\n' +
        'I usually go to [tên rạp: CGV / Lotte Cinema / National Cinema Centre] near [vị trí].\n' +
        'I go there about [tần suất: once or twice a month], usually with [người đi cùng].\n' +
        'At the cinema, I love watching [thể loại phim] because they look much more impressive on the big screen.',
      phrases: [
        { en: 'giant screen and surround sound', vi: 'màn hình lớn và âm thanh vòm' },
        { en: 'an immersive atmosphere', vi: 'bầu không khí cuốn hút' },
        { en: 'no distractions from phones or chores', vi: 'không bị phân tâm bởi điện thoại hay việc nhà' },
        { en: 'special visual effects', vi: 'hiệu ứng hình ảnh đặc sắc' },
        { en: 'latest blockbusters', vi: 'những bộ phim bom tấn mới nhất' },
        { en: 'grab some popcorn and a drink', vi: 'mua bỏng ngô và nước uống' }
      ],
      sample:
        'There are many types of films such as action, comedy, horror, animation, drama, and science fiction. ' +
        'Personally, I prefer watching movies at the cinema rather than on TV. The biggest reasons are the giant screen, powerful surround sound, and the lively atmosphere, which make every scene feel much more exciting and realistic. ' +
        'I usually go to the National Cinema Centre or CGV near my area because they offer student discounts on weekdays. ' +
        'I go to the cinema about once or twice a month whenever a great new film comes out. ' +
        'I love watching action and sci-fi blockbusters there because the special effects look amazing. I normally go with my close friends from university, and we always talk about the ending afterwards.',
      sampleVi:
        'Em thích xem phim tại rạp hơn vì màn hình lớn, âm thanh vòm sống động và không khí hào hứng. Em hay đi Trung tâm Chiếu phim Quốc gia hoặc CGV (có giảm giá sinh viên), khoảng 1–2 lần/tháng cùng bạn đại học, ưu tiên phim hành động và khoa học viễn tưởng.'
    },
    {
      id: 'u4-3',
      unit: 4,
      code: '4.3',
      title: 'Your favourite film',
      titleVi: 'Bộ phim yêu thích của bạn',
      durationSec: 180,
      questions: [
        { text: 'What is your favourite film?' },
        { text: 'What kind of film is it?' },
        { text: 'Who are the main actor and actress?' },
        { text: 'What is it about?' },
        { text: 'When and where did you watch it?' },
        { text: 'Who did you watch it with?' },
        { text: 'How did you feel about it?' },
        { text: 'Why do you like it?' }
      ],
      skeleton:
        'My favourite film of all time is [tên phim].\n' +
        'It is a/an [thể loại: animated / action / romantic / sci-fi] film.\n' +
        'The main characters are played by [tên diễn viên nam/nữ hoặc nhân vật chính].\n' +
        'The story is about [tóm tắt nội dung 1–2 câu đơn giản].\n' +
        'I first watched it [thời gian] at [rạp / nhà] with [người xem cùng].\n' +
        'After watching it, I felt [cảm xúc: excited / touched / inspired].\n' +
        'I really love this film because [lý do: meaningful message / great acting / beautiful music].',
      phrases: [
        { en: 'is set in...', vi: 'lấy bối cảnh ở...' },
        { en: 'The plot revolves around...', vi: 'Cốt truyện xoay quanh...' },
        { en: 'brilliant acting / unforgettable soundtrack', vi: 'diễn xuất xuất sắc / nhạc phim khó quên' },
        { en: 'feel moved / inspired / thrilled', vi: 'cảm thấy xúc động / được truyền cảm hứng / hào hứng' },
        { en: 'carry a meaningful message', vi: 'mang thông điệp ý nghĩa' },
        { en: 'worth watching again and again', vi: 'đáng xem đi xem lại nhiều lần' }
      ],
      sample:
        'My favourite film is Coco, a wonderful animated movie made by Pixar. ' +
        'It is a family and musical animation, and the main characters are Miguel, a young boy who loves music, and Hector, a friendly skeleton he meets in the Land of the Dead. ' +
        'The film is about Miguel chasing his dream of becoming a musician while uncovering an important secret about his family history. ' +
        'I first watched it at the cinema with my sister three years ago, and I have rewatched it at home twice since then. ' +
        'At the end of the movie, I felt deeply touched and even cried a little. ' +
        'I love Coco because the colours and soundtrack are unforgettable, and it reminds us to treasure and remember our family.',
      sampleVi:
        'Bộ phim yêu thích của em là Coco (hoạt hình gia đình & âm nhạc của Pixar). Nhân vật chính là cậu bé Miguel mê âm nhạc và Hector. Em xem lần đầu ở rạp cùng chị gái 3 năm trước, xem lại ở nhà thêm 2 lần. Phim rất xúc động, màu sắc & nhạc đẹp và nhắc chúng ta trân trọng gia đình.'
    }
  ]
};
