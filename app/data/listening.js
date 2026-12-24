/* Dữ liệu Listening TA1 (ENGL112 — ĐH Thủy Lợi)
 * 10 đề KET gốc: KET 5 (Test 1–4) + KET for Schools Trainer (Test 1–6)
 * Mỗi đề giữ đủ 3 phần gốc: Part 1 (Q1–5), Part 4 (Q16–20), Part 5 (Q21–25).
 */
window.TA1_LISTENING_DATA = {
  templates: [
    {
      num: '01',
      title: 'Mẫu cách ghi đáp án Part 2 (KET Part 4 & 5 — Điền thông tin)',
      summary: 'Khung ghi nhanh tên riêng, ngày/tháng, giờ giấc, giá tiền và số điện thoại không mất điểm oan.',
      items: [
        {
          label: 'Đánh vần tên riêng / tên đường',
          text: 'Chú ý từ "double" (ví dụ J-A-double G-A-R-D → JAGGARD, A-R-G-Y-double L → ARGYLL). Phân biệt kỹ nguyên âm A / E / I và phụ âm G / J, B / V / P.'
        },
        {
          label: 'Ngày & tháng',
          text: 'Viết ngắn gọn nhất bằng số + tên tháng (ví dụ: 7 September, 20 August, 17 December). Lưu ý chính tả hay sai: Wednesday, February, Thursday.'
        },
        {
          label: 'Giờ giấc',
          text: 'Ưu tiên viết số (2.15, 7.45, 7.30). Quy đổi nhanh: a quarter past (:15), half past (:30), a quarter to (:45 giờ trước). Không cần lặp lại a.m./p.m. nếu form đã in sẵn.'
        },
        {
          label: 'Giá tiền & số điện thoại',
          text: 'Ghi gọn con số (4.25, 8.50, 19.99) khi form đã có sẵn £ / €. Trong số điện thoại, "oh" = 0, "double" = lặp 2 chữ số liền nhau.'
        }
      ],
      sample: 'Mẫu kiểm tra trước khi nộp: [Tên có viết hoa?] · [Ngày/tháng đúng chính tả?] · [Giờ dạng 7.30 thay vì viết dài?] · [Giá có bỏ ký hiệu lặp nếu form đã có £/€?]'
    },
    {
      num: '02',
      title: 'Chiến thuật làm Part 1 (5 câu tranh A / B / C)',
      summary: 'Tránh bẫy thông tin nhiễu và bắt đúng tín hiệu đổi ý trong hội thoại ngắn.',
      items: [
        {
          label: 'Nghe bẫy phủ định & đổi ý',
          text: 'Người nói thường nhắc tới cả 3 bức tranh nhưng chỉ 1 bức đúng. Chú ý dấu hiệu loại trừ: "Not now", "I used to...", "That\'s too expensive", "Actually...", "Instead...".'
        },
        {
          label: 'Đọc kỹ thì động từ trong câu hỏi',
          text: 'Gạch chân thời điểm (is doing now, will do tonight, did yesterday) trước khi nghe lần 1; dùng lần nghe 2 để xác nhận lại lựa chọn.'
        }
      ],
      sample: 'Khung nháp nhanh: Câu hỏi hỏi [ai / ở đâu / mấy giờ / giá bao nhiêu] → Loại tranh [bị phủ định/quá khứ] → Chốt tranh còn lại ở lần nghe 2.'
    },
    {
      num: '03',
      title: 'Cấu trúc thi Giữa kỳ Listening (ENGL112 — ĐH Thủy Lợi)',
      summary: 'Nắm rõ cách tính điểm khi đi thi thật so với luyện trọn bộ 15 câu trên web.',
      items: [
        {
          label: 'Part 1 (Câu 1–5 — 5 điểm)',
          text: 'Lấy từ KET Part 1: 5 đoạn hội thoại ngắn, mỗi câu chọn 1 trong 3 bức tranh A, B hoặc C.'
        },
        {
          label: 'Part 2 (Câu 6–10 — 5 điểm)',
          text: 'Lấy từ KET Part 4 hoặc Part 5: điền thông tin vào form (gồm đánh vần tên, địa chỉ, số, giá tiền), nghe 2 lần.'
        },
        {
          label: 'Trên web luyện đủ 15 câu/đề',
          text: 'Mỗi đề giữ trọn bộ Part 1 + Part 4 + Part 5 (15 câu) để bạn làm quen cả 2 dạng form; điểm quy đổi thang 10 được hiển thị cạnh số câu đúng.'
        }
      ],
      sample: 'Công thức quy đổi: Điểm thang 10 = (Số câu đúng / 15) × 10.'
    }
  ],

  tests: [
    {
      id: 'ket5-t1',
      code: '01',
      group: 'ket5',
      title: 'KET 5 — Test 1',
      subtitle: 'Party for old school friends · Sea World',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/01 - Ket 5 - Test 1 - Part 1.mp3',
        images: ['assets/extracted/t01_p1a.webp', 'assets/extracted/t01_p1b.webp'],
        questions: [
          { num: 1, answer: 'A' },
          { num: 2, answer: 'C' },
          { num: 3, answer: 'C' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'Party for old school friends',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/04 - Ket 5 - Test 1 - Part 4.mp3',
        image: 'assets/extracted/t01_p4.webp',
        questions: [
          { num: 16, label: 'Date of party', prefix: '', suffix: 'September', kind: 'date', display: '7 / 7th', accepted: ['7', '7th', 'seventh', '7 september', '7th september', 'seventh september'] },
          { num: 17, label: 'Day of party', prefix: '', suffix: '', kind: 'text', display: 'Saturday', accepted: ['saturday'] },
          { num: 18, label: "Margaret's new surname", prefix: '', suffix: '', kind: 'spelling', display: 'JAGGARD', accepted: ['jaggard'] },
          { num: 19, label: "Margaret's address", prefix: '11', suffix: 'Road', kind: 'text', display: 'Park', accepted: ['park', '11 park', 'park road', '11 park road'] },
          { num: 20, label: 'Bring', prefix: '', suffix: '', kind: 'text', display: 'photos', accepted: ['photos', 'photo', 'photograph', 'photographs'] }
        ]
      },
      part5: {
        title: 'Sea World',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/05 - Ket 5 - Test 1 - Part 5.mp3',
        image: 'assets/extracted/t01_p5.webp',
        questions: [
          { num: 21, label: 'Closed during month of', prefix: '', suffix: '', kind: 'text', display: 'March', accepted: ['march'] },
          { num: 22, label: 'Watch a film about the sea in', prefix: 'The', suffix: 'Centre', kind: 'text', display: 'Visitor', accepted: ['visitor', 'visitors', "visitor's", "visitors'", 'the visitor centre', 'the visitors centre', "the visitor's centre", "the visitors' centre", 'visitor centre', 'visitors centre'] },
          { num: 23, label: 'Dolphin show starts at', prefix: '', suffix: 'p.m.', kind: 'time', display: '2.15', accepted: ['2.15', '14.15', 'two fifteen', 'quarter past two', 'a quarter past two', '2.15 in the afternoon'] },
          { num: 24, label: 'Shop sells', prefix: '', suffix: 'and books', kind: 'text', display: 'toys', accepted: ['toys', 'toy', 'many different toys', 'toys and books', 'many different toys and books'] },
          { num: 25, label: "Child's ticket costs", prefix: '£', suffix: '', kind: 'price', display: '4.25', accepted: ['4.25', 'four pounds twenty-five', 'four pounds and twenty-five', 'four pounds twenty five', 'four pounds and twenty five', 'four pounds twenty-five pence', 'four pounds and twenty-five pence', 'four pounds twenty-five p'] }
        ]
      }
    },
    {
      id: 'ket5-t2',
      code: '02',
      group: 'ket5',
      title: 'KET 5 — Test 2',
      subtitle: 'Theatre tickets · Holiday competition',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/06 - Ket 5 - Test 2 - Part 1.mp3',
        images: ['assets/extracted/t02_p1a.webp', 'assets/extracted/t02_p1b.webp'],
        questions: [
          { num: 1, answer: 'A' },
          { num: 2, answer: 'C' },
          { num: 3, answer: 'A' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'Theatre tickets',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/09 - Ket 5 - Test 2 - Part 4.mp3',
        image: 'assets/extracted/t02_p4.webp',
        questions: [
          { num: 16, label: 'Tickets for show on', prefix: '', suffix: 'evening', kind: 'text', display: 'Wednesday', accepted: ['wednesday', 'wednesdays', 'wed', 'weds', 'wednesday evening'] },
          { num: 17, label: 'Price for one ticket', prefix: '£', suffix: '', kind: 'price', display: '8.50', accepted: ['8.50', '8.5', '8.50 each'] },
          { num: 18, label: 'Ticket office in', prefix: '', suffix: 'Road', kind: 'spelling', display: 'FERRET', accepted: ['ferret', 'ferret road'] },
          { num: 19, label: 'Show starts at', prefix: '', suffix: 'p.m.', kind: 'time', display: '7.45', accepted: ['7.45', '19.45', 'quarter to eight', 'a quarter to eight', 'quarter to eight in the evening', 'a quarter to eight in the evening'] },
          { num: 20, label: 'Bus number', prefix: '', suffix: '', kind: 'text', display: '136', accepted: ['136', 'one three six', 'one hundred and thirty-six', 'one hundred and thirty six', 'one hundred thirty-six'] }
        ]
      },
      part5: {
        title: 'Holiday competition',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/10 - Ket 5 - Test 2 - Part 5.mp3',
        image: 'assets/extracted/t02_p5.webp',
        questions: [
          { num: 21, label: 'Number of nights', prefix: '', suffix: '', kind: 'text', display: '3', accepted: ['3', 'three', '3 nights', 'three nights'] },
          { num: 22, label: 'Name of hotel', prefix: '', suffix: 'Hotel', kind: 'spelling', display: 'FALKIRK', accepted: ['falkirk', 'falkirk hotel'] },
          { num: 23, label: 'At hotel, you can play', prefix: '', suffix: '', kind: 'text', display: 'golf', accepted: ['golf'] },
          { num: 24, label: 'Phone before midnight on', prefix: '', suffix: '', kind: 'text', display: 'Thursday', accepted: ['thursday'] },
          { num: 25, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '0208 66873', accepted: ['020866873'] }
        ]
      }
    },
    {
      id: 'ket5-t3',
      code: '03',
      group: 'ket5',
      title: 'KET 5 — Test 3',
      subtitle: 'Swimming pool · Free cinema tickets',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/11 - Ket 5 - Test 3 - Part 1.mp3',
        images: ['assets/extracted/t03_p1a.webp', 'assets/extracted/t03_p1b.webp'],
        questions: [
          { num: 1, answer: 'B' },
          { num: 2, answer: 'A' },
          { num: 3, answer: 'A' },
          { num: 4, answer: 'C' },
          { num: 5, answer: 'A' }
        ]
      },
      part4: {
        title: 'Swimming pool',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/14 - Ket 5 - Test 3 - Part 4.mp3',
        image: 'assets/extracted/t03_p4.webp',
        questions: [
          { num: 16, label: "'Early morning swim' starts at", prefix: '', suffix: 'a.m.', kind: 'time', display: '6.00', accepted: ['6.00', '6', 'six', "six o'clock", 'at 6', 'at 6.00', '6.00 in the morning', "six o'clock in the morning"] },
          { num: 17, label: '9.30–12.30, pool is used by', prefix: '', suffix: '', kind: 'text', display: 'schools', accepted: ['schools', 'school', 'the schools', 'the school', 'children', 'school children', 'students', 'school students'] },
          { num: 18, label: 'Each lesson costs', prefix: '£', suffix: '', kind: 'price', display: '7.50', accepted: ['7.50', '7.5', 'seven pounds fifty', 'seven pounds and fifty', 'seven pounds fifty pence', 'seven pounds and fifty pence', 'seven pounds fifty p'] },
          { num: 19, label: 'Date of next course', prefix: '', suffix: '', kind: 'date', display: '9 March', accepted: ['9 march', '9th march', '9th of march', '9 of march', 'march 9', 'march 9th', '9.3', '09.03', '9/3', '09/03', '3.9', '3/9'] },
          { num: 20, label: "Teacher's name", prefix: 'Roy', suffix: '', kind: 'spelling', display: 'FOWLER', accepted: ['fowler', 'roy fowler'] }
        ]
      },
      part5: {
        title: 'Free cinema tickets',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/15 - Ket 5 - Test 3 - Part 5.mp3',
        image: 'assets/extracted/t03_p5.webp',
        questions: [
          { num: 21, label: 'Name of film', prefix: 'The Elephant', suffix: '', kind: 'text', display: 'Doctor', accepted: ['doctor', 'the elephant doctor'] },
          { num: 22, label: 'Address', prefix: '27', suffix: 'Road, Bristol', kind: 'spelling', display: 'ARGYLL', accepted: ['argyll', '27 argyll', 'argyll road', '27 argyll road'] },
          { num: 23, label: 'Before', prefix: '', suffix: 'July', kind: 'date', display: '30', accepted: ['30', '30th', 'thirtieth', '30 july', '30th july', '30th of july', 'the 30th', 'the 30th of july', 'saturday 30', 'saturday 30th', 'saturday 30 july', 'saturday 30th july', 'saturday the 30th of july'] },
          { num: 24, label: 'Number of tickets per family', prefix: '', suffix: '', kind: 'text', display: '4', accepted: ['4', 'four', '4 tickets', 'four tickets', '4 tickets per family', 'four tickets per family'] },
          { num: 25, label: 'Everybody will get a', prefix: '', suffix: '', kind: 'text', display: 'book', accepted: ['book', 'a book', 'book about the film', 'a book about the film'] }
        ]
      }
    },
    {
      id: 'ket5-t4',
      code: '04',
      group: 'ket5',
      title: 'KET 5 — Test 4',
      subtitle: 'Homework (Biology) · Summer music school',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/16 - Ket 5 - Test 4 - Part 1.mp3',
        images: ['assets/extracted/t04_p1a.webp', 'assets/extracted/t04_p1b.webp'],
        questions: [
          { num: 1, answer: 'B' },
          { num: 2, answer: 'A' },
          { num: 3, answer: 'C' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'Homework — Biology',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/19 - Ket 5 - Test 4 - Part 4.mp3',
        image: 'assets/extracted/t04_p4.webp',
        questions: [
          { num: 16, label: 'Name of book', prefix: '', suffix: '', kind: 'text', display: 'River', accepted: ['river', 'rivers'] },
          { num: 17, label: 'Written by', prefix: 'Martin', suffix: '', kind: 'spelling', display: 'COOPER', accepted: ['cooper', 'martin cooper'] },
          { num: 18, label: 'Read', prefix: '', suffix: 'pages', kind: 'text', display: '123-127', accepted: ['123-127', '123 to 127', '123 - 127', '123-127 pages'] },
          { num: 19, label: 'Learn about', prefix: '', suffix: '', kind: 'text', display: 'fish', accepted: ['fish'] },
          { num: 20, label: 'Finish by', prefix: '', suffix: '', kind: 'text', display: 'Friday', accepted: ['friday'] }
        ]
      },
      part5: {
        title: 'Summer music school',
        audio: 'ÔN TẬP THI/CD _ Ket 5 - Gửi SV/20 - Ket 5 - Test 4 - Part 5.mp3',
        image: 'assets/extracted/t04_p5.webp',
        questions: [
          { num: 21, label: 'Starting date', prefix: '', suffix: 'July', kind: 'date', display: '5', accepted: ['5', '5th', '5 july', '5th july', '5th of july', 'july 5', 'july 5th', '5/7', '5/07', '05/07', '7/5', '5.7'] },
          { num: 22, label: 'Learn to play', prefix: 'piano, guitar,', suffix: '', kind: 'text', display: 'drums', accepted: ['drums', 'drum', 'and drums', 'and drum'] },
          { num: 23, label: 'Classes start at', prefix: '', suffix: 'a.m.', kind: 'time', display: '9.15', accepted: ['9.15', '09.15', 'nine fifteen', 'quarter past nine', 'a quarter past nine'] },
          { num: 24, label: 'Cost of classes', prefix: '£', suffix: 'a day', kind: 'price', display: '3.25', accepted: ['3.25', 'three pounds twenty-five', 'three pounds and twenty-five', 'three pounds twenty five', 'three pounds and twenty five', 'three pounds twenty-five pence', 'three pounds and twenty-five pence'] },
          { num: 25, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '217 3881', accepted: ['2173881'] }
        ]
      }
    },
    {
      id: 'trainer-t1',
      code: '05',
      group: 'trainer',
      title: 'KET Trainer — Test 1',
      subtitle: 'School trip (Teen News) · Bike for sale',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/01 - Test 1 Exam Practice List. Part 1.mp3',
        images: ['assets/extracted/t05_p1a.webp', 'assets/extracted/t05_p1b.webp'],
        questions: [
          { num: 1, answer: 'B' },
          { num: 2, answer: 'C' },
          { num: 3, answer: 'A' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'School trip — Teen News',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/04 - Test 1 Exam Practice List. Part 4.mp3',
        image: 'assets/extracted/t05_p4.webp',
        questions: [
          { num: 16, label: 'Day', prefix: '', suffix: '', kind: 'text', display: 'Wednesday', accepted: ['wednesday'] },
          { num: 17, label: 'Begins at', prefix: '', suffix: 'p.m.', kind: 'time', display: '6.15', accepted: ['6.15', '18.15', 'six fifteen', 'quarter past six', 'a quarter past six'] },
          { num: 18, label: 'Channel', prefix: '', suffix: '', kind: 'text', display: '7', accepted: ['7', 'seven', 'channel 7'] },
          { num: 19, label: 'Good for (school subject)', prefix: '', suffix: '', kind: 'text', display: 'science', accepted: ['science'] },
          { num: 20, label: 'Name of journalist', prefix: 'Sara', suffix: '', kind: 'spelling', display: 'Coastley', accepted: ['coastley', 'sara coastley'] }
        ]
      },
      part5: {
        title: 'Bike for sale — BMX Roadster',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/05 - Test 1 Exam Practice List. Part 5.mp3',
        image: 'assets/extracted/t05_p5.webp',
        questions: [
          { num: 21, label: 'Price', prefix: '€', suffix: '', kind: 'price', display: '120', accepted: ['120', '120.00', 'one hundred and twenty', 'one hundred twenty'] },
          { num: 22, label: 'Colour', prefix: '', suffix: '', kind: 'text', display: 'silver and gold', accepted: ['silver and gold', 'gold and silver', 'silver, gold', 'silver gold'] },
          { num: 23, label: 'Can go and see tonight at', prefix: '', suffix: 'p.m.', kind: 'time', display: '7.30', accepted: ['7.30', '19.30', 'seven thirty', 'half past seven'] },
          { num: 24, label: 'Address', prefix: '237,', suffix: 'Street', kind: 'spelling', display: 'Argyll', accepted: ['argyll', 'argyll street', '237 argyll street', '237 argyll'] },
          { num: 25, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '052214', accepted: ['052214'] }
        ]
      }
    },
    {
      id: 'trainer-t2',
      code: '06',
      group: 'trainer',
      title: 'KET Trainer — Test 2',
      subtitle: 'Ice hockey match · Summer camp in Ireland!',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/06 - Test 2 Exam Practice List. Part 1.mp3',
        images: ['assets/extracted/t06_p1a.webp', 'assets/extracted/t06_p1b.webp'],
        questions: [
          { num: 1, answer: 'B' },
          { num: 2, answer: 'B' },
          { num: 3, answer: 'A' },
          { num: 4, answer: 'C' },
          { num: 5, answer: 'A' }
        ]
      },
      part4: {
        title: 'School trip — International ice hockey match',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/09 - Test 2 Exam Practice List. Part 4.mp3',
        image: 'assets/extracted/t06_p4.webp',
        questions: [
          { num: 16, label: 'Teams', prefix: 'Italy versus', suffix: '', kind: 'text', display: 'Canada', accepted: ['canada'] },
          { num: 17, label: 'Place', prefix: '', suffix: '', kind: 'text', display: 'stadium', accepted: ['stadium', 'the stadium'] },
          { num: 18, label: 'Date of trip', prefix: '20th', suffix: '', kind: 'date', display: 'January', accepted: ['january', '20 january', '20th january', 'january 20', '20th of january'] },
          { num: 19, label: 'Cost per student', prefix: '£', suffix: '', kind: 'price', display: '12', accepted: ['12', '12.00', 'twelve'] },
          { num: 20, label: 'Leave school at', prefix: '', suffix: 'p.m.', kind: 'time', display: '1.30', accepted: ['1.30', '13.30', 'one thirty', 'half past one'] }
        ]
      },
      part5: {
        title: 'Summer camp in Ireland!',
        note: 'Lưu ý: trên trang đề scan in nhầm nhãn "Questions 6–10", đáp án sách chuẩn là Câu 21–25.',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/10 - Test 2 Exam Practice List. Part 5.mp3',
        image: 'assets/extracted/t06_p5.webp',
        questions: [
          { num: 21, label: 'Ages', prefix: 'From 11 to', suffix: 'year-olds', kind: 'text', display: '17', accepted: ['17', 'seventeen'] },
          { num: 22, label: 'Begins on', prefix: '', suffix: '', kind: 'date', display: '20 August', accepted: ['20 august', '20th august', '20th of august', 'august 20', 'august 20th', '20/8', '20/08'] },
          { num: 23, label: 'Place', prefix: '', suffix: 'Lake', kind: 'spelling', display: 'Crystal', accepted: ['crystal', 'crystal lake'] },
          { num: 24, label: 'Travel there by', prefix: '', suffix: '', kind: 'text', display: 'bus', accepted: ['bus', 'buses', 'special bus', 'special buses'] },
          { num: 25, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '212693', accepted: ['212693'] }
        ]
      }
    },
    {
      id: 'trainer-t3',
      code: '07',
      group: 'trainer',
      title: 'KET Trainer — Test 3',
      subtitle: "Peter's film! · Radio 33 Competition",
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/11 - Practice Test 3 - Part 1.mp3',
        images: ['assets/extracted/t07_p1a.webp', 'assets/extracted/t07_p1b.webp'],
        questions: [
          { num: 1, answer: 'A' },
          { num: 2, answer: 'B' },
          { num: 3, answer: 'A' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'C' }
        ]
      },
      part4: {
        title: "Peter's film!",
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/14 - Practice Test 3 - Part 4.mp3',
        image: 'assets/extracted/t07_p4.webp',
        questions: [
          { num: 16, label: 'Day can first see film', prefix: '', suffix: '', kind: 'text', display: 'Monday', accepted: ['monday'] },
          { num: 17, label: 'Name of film', prefix: 'The', suffix: '', kind: 'text', display: 'Dance', accepted: ['dance', 'the dance'] },
          { num: 18, label: 'Subject of film', prefix: 'a', suffix: '', kind: 'text', display: 'bird', accepted: ['bird', 'a bird'] },
          { num: 19, label: 'Number of drawings to make film', prefix: '', suffix: '', kind: 'text', display: '625', accepted: ['625'] },
          { num: 20, label: 'How long film is', prefix: '', suffix: 'seconds', kind: 'text', display: '42', accepted: ['42', 'forty-two', 'forty two', '42 seconds'] }
        ]
      },
      part5: {
        title: 'Radio 33 Competition',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/15 - Practice Test 3 - Part 5.mp3',
        image: 'assets/extracted/t07_p5.webp',
        questions: [
          { num: 21, label: 'Date of competition', prefix: '', suffix: 'December', kind: 'date', display: '17', accepted: ['17', '17th', '17 december', '17th december', '17th of december', 'december 17'] },
          { num: 22, label: 'Place', prefix: 'Town', suffix: '', kind: 'text', display: 'Hall', accepted: ['hall', 'town hall'] },
          { num: 23, label: 'Starts at', prefix: '', suffix: 'p.m.', kind: 'time', display: '7.30', accepted: ['7.30', '19.30', 'seven thirty', 'half past seven'] },
          { num: 24, label: 'First prize', prefix: '', suffix: 'ride', kind: 'text', display: 'helicopter', accepted: ['helicopter', 'helicopter ride'] },
          { num: 25, label: 'For information phone', prefix: 'Maggie', suffix: '', kind: 'spelling', display: 'Boyle', accepted: ['boyle', 'maggie boyle'] }
        ]
      }
    },
    {
      id: 'trainer-t4',
      code: '08',
      group: 'trainer',
      title: 'KET Trainer — Test 4',
      subtitle: 'Shopping project · Newspaper office visit',
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/16 - Practice Test 4 - Part 1.mp3',
        images: ['assets/extracted/t08_p1a.webp', 'assets/extracted/t08_p1b.webp'],
        questions: [
          { num: 1, answer: 'B' },
          { num: 2, answer: 'A' },
          { num: 3, answer: 'B' },
          { num: 4, answer: 'C' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'Shopping project for school',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/19 - Practice Test 4 - Part 4.mp3',
        image: 'assets/extracted/t08_p4.webp',
        questions: [
          { num: 16, label: "Customer's home is", prefix: '', suffix: 'miles away', kind: 'text', display: '1 1/2', accepted: ['1 1/2', '1.5', '1½', 'one and a half', '1 and a half', '1.5 miles', '1 1/2 miles'] },
          { num: 17, label: 'Customer normally spends', prefix: '£', suffix: '', kind: 'price', display: '35', accepted: ['35', '35.00', 'thirty-five', 'thirty five'] },
          { num: 18, label: 'Customer always buys', prefix: '', suffix: 'in the supermarket', kind: 'text', display: 'fruit', accepted: ['fruit'] },
          { num: 19, label: "Customer doesn't like", prefix: 'the', suffix: '', kind: 'text', display: 'music', accepted: ['music', 'the music'] },
          { num: 20, label: "Customer's name", prefix: 'Mrs', suffix: '', kind: 'spelling', display: 'Gainly', accepted: ['gainly', 'mrs gainly'] }
        ]
      },
      part5: {
        title: 'School visit to newspaper office',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/20 - Practice Test 4 - Part 5.mp3',
        image: 'assets/extracted/t08_p5.webp',
        questions: [
          { num: 21, label: 'Leave school at', prefix: '', suffix: 'a.m.', kind: 'time', display: '7.45', accepted: ['7.45', '07.45', 'seven forty-five', 'seven forty five', 'quarter to eight', 'a quarter to eight'] },
          { num: 22, label: 'Travel by', prefix: '', suffix: '', kind: 'text', display: 'coach', accepted: ['coach'] },
          { num: 23, label: 'Must wear', prefix: '', suffix: '', kind: 'text', display: 'school uniform', accepted: ['school uniform', 'uniform'] },
          { num: 24, label: 'Journalist will give talk about', prefix: 'making', suffix: '', kind: 'text', display: 'videos', accepted: ['videos', 'video', 'making videos'] },
          { num: 25, label: 'For journey, take', prefix: '', suffix: '', kind: 'text', display: 'water', accepted: ['water', 'some water'] }
        ]
      }
    },
    {
      id: 'trainer-t5',
      code: '09',
      group: 'trainer',
      title: 'KET Trainer — Test 5',
      subtitle: "Information about artist · Norma's surprise party!",
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/21 - Practice Test 5 - Part 1.mp3',
        images: ['assets/extracted/t09_p1a.webp', 'assets/extracted/t09_p1b.webp'],
        questions: [
          { num: 1, answer: 'A' },
          { num: 2, answer: 'C' },
          { num: 3, answer: 'C' },
          { num: 4, answer: 'A' },
          { num: 5, answer: 'B' }
        ]
      },
      part4: {
        title: 'Information about artist — Sofia KENZO',
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/24 - Practice Test 5 - Part 4.mp3',
        image: 'assets/extracted/t09_p4.webp',
        questions: [
          { num: 16, label: 'Completed college course in', prefix: '', suffix: '', kind: 'text', display: '1994', accepted: ['1994'] },
          { num: 17, label: 'Likes painting', prefix: '', suffix: '', kind: 'text', display: 'boats', accepted: ['boats', 'boat'] },
          { num: 18, label: 'Favourite colour', prefix: '', suffix: '', kind: 'text', display: 'purple', accepted: ['purple'] },
          { num: 19, label: 'Sells most paintings at', prefix: '', suffix: 'Museum', kind: 'spelling', display: 'Starwick', accepted: ['starwick', 'starwick museum'] },
          { num: 20, label: 'Lowest price', prefix: '£', suffix: '', kind: 'price', display: '350', accepted: ['350', '350.00', 'three hundred and fifty', 'three hundred fifty'] }
        ]
      },
      part5: {
        title: "Norma's surprise party!",
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/25 - Practice Test 5 - Part 5.mp3',
        image: 'assets/extracted/t09_p5.webp',
        questions: [
          { num: 21, label: "Norma's address", prefix: '', suffix: 'Carmen Street', kind: 'text', display: '51', accepted: ['51', '51 carmen street'] },
          { num: 22, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '578610', accepted: ['578610'] },
          { num: 23, label: "Be at Norma's flat by", prefix: '', suffix: 'p.m.', kind: 'time', display: '3.45', accepted: ['3.45', '15.45', 'three forty-five', 'three forty five', 'quarter to four', 'a quarter to four'] },
          { num: 24, label: 'Take', prefix: 'some', suffix: '', kind: 'text', display: 'warm clothes', accepted: ['warm clothes', 'some warm clothes'] },
          { num: 25, label: 'Travel home by', prefix: '', suffix: '', kind: 'text', display: 'car', accepted: ['car'] }
        ]
      }
    },
    {
      id: 'trainer-t6',
      code: '10',
      group: 'trainer',
      title: 'KET Trainer — Test 6',
      subtitle: "Quiz game – 'It's Mine!' · Summer holiday club",
      part1: {
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/26 - Practice Test 6 - Part 1.mp3',
        images: ['assets/extracted/t10_p1a.webp', 'assets/extracted/t10_p1b.webp'],
        questions: [
          { num: 1, answer: 'A' },
          { num: 2, answer: 'B' },
          { num: 3, answer: 'B' },
          { num: 4, answer: 'C' },
          { num: 5, answer: 'A' }
        ]
      },
      part4: {
        title: "Quiz game – 'It's Mine!'",
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/29 - Practice Test 6 - Part 4.mp3',
        image: 'assets/extracted/t10_p4.webp',
        questions: [
          { num: 16, label: 'Price of game', prefix: '£', suffix: '', kind: 'price', display: '19.99', accepted: ['19.99'] },
          { num: 17, label: 'Address of shop', prefix: '121', suffix: 'Road', kind: 'spelling', display: 'Pounder', accepted: ['pounder', '121 pounder road', 'pounder road'] },
          { num: 18, label: 'Shop is opposite', prefix: '', suffix: '', kind: 'text', display: 'petrol station', accepted: ['petrol station', 'the petrol station', 'a petrol station'] },
          { num: 19, label: 'Which side of road', prefix: '', suffix: '', kind: 'text', display: 'left', accepted: ['left', 'the left', 'left side', 'the left side'] },
          { num: 20, label: 'Time shop closes', prefix: '', suffix: 'p.m.', kind: 'time', display: '7.30', accepted: ['7.30', '19.30', 'seven thirty', 'half past seven'] }
        ]
      },
      part5: {
        title: "Summer holiday activity club — Let's Do It!",
        audio: 'ÔN TẬP THI/CD _ Ket for School Trainer (Test 1,2,3,4,5,6) - Gửi SV/30 - Practice Test 6 - Part 5.mp3',
        image: 'assets/extracted/t10_p5.webp',
        questions: [
          { num: 21, label: 'Age of children', prefix: '10–', suffix: 'year-olds', kind: 'text', display: '17', accepted: ['17', 'seventeen'] },
          { num: 22, label: 'Day', prefix: '', suffix: 'afternoons', kind: 'text', display: 'Monday', accepted: ['monday', 'mondays', 'monday afternoons', 'monday afternoon'] },
          { num: 23, label: 'Activities', prefix: 'learn to build a', suffix: '', kind: 'text', display: 'bridge', accepted: ['bridge', 'a bridge'] },
          { num: 24, label: 'What to bring', prefix: '', suffix: '', kind: 'text', display: 'gloves', accepted: ['gloves'] },
          { num: 25, label: 'Phone number', prefix: '', suffix: '', kind: 'phone', display: '536621', accepted: ['536621'] }
        ]
      }
    }
  ]
};
