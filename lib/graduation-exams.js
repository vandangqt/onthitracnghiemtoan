const tex = String.raw;

function choice(id, title, options, correctOption, explanation, imageUrl, imageAlt) {
  return {
    id, section: 1, title,
    options: options.map((content, i) => ({ id: 'ABCD'[i], content })),
    correctOption, explanation, imageUrl, imageAlt
  };
}

function trueFalse(id, title, statements, correct, explanation) {
  return {
    id, section: 2, title,
    statements: statements.map((content, i) => ({ id: 'abcd'[i], content, correctAnswer: correct[i] === 'Đ' })),
    explanation
  };
}

function short(id, title, correctShortAnswer, explanation, imageUrl, imageAlt) {
  return { id, section: 3, title, correctShortAnswer, explanation, imageUrl, imageAlt };
}

export default [{
  id: 'tn-2026-da-nang-1001',
  title: 'Thi thử tốt nghiệp THPT môn Toán 2026 – Sở GD&ĐT Đà Nẵng',
  code: '1001',
  grade: 12,
  category: 'Tốt nghiệp',
  durationMinutes: 90,
  questions: [
    choice('i1', tex`Trong không gian $Oxyz$, đường thẳng $\dfrac{x}{3}=\dfrac{y+1}{-4}=\dfrac{z-2}{5}$ có một vectơ chỉ phương là`,
      [tex`$\vec u_3(0;-1;2)$.`, tex`$\vec u_4(3;-4;5)$.`, tex`$\vec u_1(3;4;5)$.`, tex`$\vec u_2(0;1;-2)$.`],
      'B', tex`Các mẫu số trong phương trình chính tắc cho một vectơ chỉ phương $(3;-4;5)$.`),
    choice('i2', tex`Theo một báo cáo của Common Sense Media, thời gian sử dụng thiết bị số của thanh thiếu niên có thể liên quan đến hiện tượng “Brain rot” (suy giảm khả năng tập trung do sử dụng quá nhiều nội dung số, như video ngắn) đang ngày càng phổ biến ở học sinh. Một khảo sát 100 học sinh lớp 12 cho kết quả như sau:
$$\begin{array}{|l|c|c|c|c|c|}
\hline
\text{Thời gian (giờ)} &[0;2)&[2;4)&[4;6)&[6;8)&[8;10)\\ \hline
\text{Số học sinh} &10&20&30&25&15\\ \hline
\end{array}$$
Nhóm chứa trung vị của mẫu số liệu trên là`,
      ['$[4;6)$.', '$[2;4)$.', '$[8;10)$.', '$[6;8)$.'],
      'A', tex`Tần số tích lũy của hai nhóm đầu là $30$ và sau nhóm $[4;6)$ là $60$. Vị trí trung vị thuộc nhóm $[4;6)$.`),
    choice('i3', tex`Cấp số nhân $(u_n)$ có số hạng đầu $u_1=-2$ và công bội $q=3$. Số hạng $u_4$ bằng`,
      ['$-54$.', '$-18$.', '$81$.', '$7$.'], 'A', tex`$u_4=u_1q^3=-2\cdot 3^3=-54$.`),
    choice('i4', tex`Tập nghiệm của phương trình $\tan x=1$ là`,
      [tex`$S=\left\{-\dfrac{\pi}{4}+k\pi\mid k\in\mathbb Z\right\}$.`,
       tex`$S=\left\{-\dfrac{\pi}{4}+2k\pi\mid k\in\mathbb Z\right\}$.`,
       tex`$S=\left\{\dfrac{\pi}{4}+k\pi\mid k\in\mathbb Z\right\}$.`,
       tex`$S=\left\{\dfrac{\pi}{4}+2k\pi\mid k\in\mathbb Z\right\}$.`],
      'C', tex`$\tan(\pi/4)=1$ và hàm tang có chu kỳ $\pi$.`),
    choice('i5', tex`Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ như hình vẽ. Mặt phẳng $(ABCD)$ vuông góc với đường thẳng nào?`,
      ["$AB'$.", "$A'B'$.", "$B'D$.", "$BB'$."],
      'D', tex`$BB'$ là cạnh bên của hình hộp chữ nhật, vuông góc với mặt đáy $(ABCD)$.`,
      '/graduation-figures/da-nang-1001-hop.svg', 'Hình hộp chữ nhật ABCD.A′B′C′D′. Cạnh BB′ nối hai mặt đáy.'),
    choice('i6', tex`Nghiệm của phương trình $\log(4x-8)=2$ là`,
      [tex`$x=\dfrac52$.`, '$x=27$.', tex`$x=\dfrac{e^2+8}{4}$.`, '$x=256$.'],
      'B', tex`Logarit cơ số $10$ cho $4x-8=10^2$. Suy ra $x=27$, thỏa điều kiện $x>2$.`),
    choice('i7', tex`Cho hình chóp $S.ABC$ như hình vẽ. Tìm mệnh đề đúng.`,
      [tex`$\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AS}=\overrightarrow{SC}$.`,
       tex`$\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AS}=\overrightarrow{CS}$.`,
       tex`$\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AS}=\overrightarrow{AS}$.`,
       tex`$\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AS}=\overrightarrow{SA}$.`],
      'A', tex`$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$, rồi $\overrightarrow{AC}-\overrightarrow{AS}=\overrightarrow{SC}$.`,
      '/graduation-figures/da-nang-1001-chop.svg', 'Hình chóp S.ABC có đáy là tam giác ABC. Cạnh AC khuất được vẽ nét đứt.'),
    choice('i8', tex`Đồ thị hàm số $y=\dfrac{2x-1}{x+2}$ có tiệm cận ngang là`,
      [tex`$y=-\dfrac12$.`, tex`$y=\dfrac12$.`, '$y=2$.', '$y=-2$.'],
      'C', tex`Khi $x\to\pm\infty$, tỉ số tiến đến $2$, là tỉ số của hai hệ số bậc cao nhất.`),
    choice('i9', tex`Nguyên hàm của hàm số $f(x)=\dfrac{x+1}{x}$ trên khoảng $(0;+\infty)$ là`,
      [tex`$x+\ln x+C$.`, tex`$-\dfrac1{x^2}+C$.`, tex`$\dfrac1{x^2}+C$.`, tex`$\ln x+C$.`],
      'A', tex`Tách $f(x)=1+\dfrac1x$ rồi lấy nguyên hàm từng hạng.`),
    choice('i10', tex`Trong không gian $Oxyz$, cho $M(0;-1;0)$ và $N(5;0;-2)$. Mặt phẳng đi qua $M$ và vuông góc với $MN$ có phương trình là`,
      ['$5x+y-2z-1=0$.', '$5x+y-2z+1=0$.', '$5x-y-2z-1=0$.', '$5x+y-2z-29=0$.'],
      'B', tex`Mặt phẳng nhận $\overrightarrow{MN}=(5;1;-2)$ làm vectơ pháp tuyến. Thay tọa độ $M$ được $5x+y-2z+1=0$.`),
    choice('i11', tex`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi và $SA$ vuông góc với mặt phẳng $(ABCD)$. Biết $SA=3$, $AC=4$, $BD=5$. Thể tích khối chóp $S.ABCD$ bằng`,
      ['$10$.', '$30$.', '$60$.', '$20$.'],
      'A', tex`Diện tích đáy là $\dfrac{4\cdot 5}{2}=10$. Thể tích bằng $\dfrac13\cdot 10\cdot 3=10$.`),
    choice('i12', tex`Tập nghiệm của bất phương trình $0{,}5^x\le4$ là`,
      [tex`$\left(-\infty;-\dfrac12\right]$.`, tex`$\left[-\dfrac12;+\infty\right)$.`, tex`$[-2;+\infty)$.`, tex`$(-\infty;-2]$.`],
      'C', tex`$4=(0{,}5)^{-2}$. Vì cơ số thuộc $(0;1)$, bất phương trình tương đương $x\ge-2$.`),
    trueFalse('ii1', tex`Cho hàm số $f(x)=\dfrac{x^2-2x+3}{x-1}$.`, [
      'Tiệm cận đứng của đồ thị hàm số đã cho là đường thẳng $x=1$.',
      tex`Hàm số đã cho có đạo hàm $f'(x)=\dfrac{x^2-2x+2}{(x-1)^2}$ với mọi $x\ne1$.`,
      'Hàm số $f(x)$ có hai điểm cực trị.',
      tex`Hàm số $f(x)$ không có giá trị nhỏ nhất trên khoảng $(1;+\infty)$.`
    ], 'ĐSĐS', tex`Viết $f(x)=x-1+\dfrac{2}{x-1}$. Đạo hàm là $1-\dfrac{2}{(x-1)^2}$, đổi dấu tại $1\pm\sqrt2$. Trên $(1;+\infty)$, hàm đạt giá trị nhỏ nhất $2\sqrt2$ tại $x=1+\sqrt2$.`),
    trueFalse('ii2', tex`Trong công nghệ ô tô điện (EV), Hệ thống Quản lý Pin (BMS) của xe tự động điều chỉnh dòng điện để bảo vệ tuổi thọ pin. Một trạm sạc DC siêu nhanh có công suất truyền vào pin $P(t)$ (kW) theo thời gian $t$ (giờ) kể từ lúc bắt đầu cắm sạc, được cho bởi $P(t)=250e^{-kt}$ với $k>0$. Ngay khi cắm sạc, tốc độ sụt giảm công suất là 625 kW/giờ. Hệ thống tự ngắt sạc khi công suất còn bằng 1% công suất ban đầu.`, [
      'Công suất sạc ban đầu ngay khi cắm sạc là 250 kW.',
      tex`Tốc độ thay đổi công suất tại thời điểm $t$ là $P'(t)=250ke^{-kt}$.`,
      'Công suất sạc giảm dần theo thời gian và $k=2{,}5$.',
      'Thời gian từ lúc bắt đầu cắm sạc đến khi hệ thống tự ngắt kéo dài không quá 111 phút.'
    ], 'ĐSĐĐ', tex`$P(0)=250$ và $P'(t)=-250ke^{-kt}$. Từ $P'(0)=-625$ suy ra $k=2{,}5$. Thời gian ngắt sạc là $\dfrac{\ln100}{2{,}5}\cdot60\approx110{,}52$ phút.`),
    trueFalse('ii3', 'Một buổi hội thảo chuyên đề về ứng dụng trí tuệ nhân tạo trong học tập có 300 học sinh khối 11 và 200 học sinh khối 12 tham gia. Tỉ lệ học sinh có sử dụng chatbot AI hỗ trợ học tập ở khối 11 là 0,4, ở khối 12 là 0,7. Ban tổ chức chọn ngẫu nhiên một học sinh tham dự để phỏng vấn.', [
      'Xác suất để học sinh được chọn tham gia phỏng vấn thuộc khối 12 là 0,4.',
      'Xác suất để chọn được một học sinh khối 11 và em này có sử dụng chatbot AI là 0,24.',
      'Xác suất để học sinh được chọn có sử dụng chatbot AI là 0,55.',
      tex`Giả sử học sinh được chọn cho biết mình có sử dụng chatbot AI. Xác suất để học sinh đó thuộc khối 12 là $\dfrac7{13}$.`
    ], 'ĐĐSĐ', tex`Có $120$ em khối 11 và $140$ em khối 12 sử dụng AI, trên tổng số $500$ học sinh. Bốn xác suất lần lượt là $200/500$, $120/500$, $260/500=0{,}52$ và $140/260=7/13$.`),
    trueFalse('ii4', tex`Bay Flycam trái phép tiềm ẩn nguy cơ đối với an toàn hàng không. Một cảng hàng không quốc tế đặt radar giám sát tại gốc tọa độ $O(0;0;0)$ trong hệ $Oxyz$ (đơn vị km, mặt phẳng $Oxy$ là mặt đất). Tại $t=0$, một Flycam ở $A(4;2;2)$ và bay thẳng với vectơ vận tốc $\vec v_1=(-1;0;0)$ (km/phút). Cùng lúc, máy bay A321 chờ cất cánh tại $B(0;-2;0)$. Quỹ đạo dự kiến nếu cất cánh là đường thẳng với vận tốc $\vec v_2=(0;4;3)$ (km/phút). Quy định trong bài toán không cho phép cất cánh nếu có thời điểm khoảng cách giữa hai vật thể nhỏ hơn 5 km.`, [
      'Khoảng cách từ vị trí ban đầu của máy bay đến Flycam tại thời điểm phát hiện lớn hơn 5 km.',
      tex`Phương trình đường thẳng mô tả quỹ đạo cất cánh là $\begin{cases}x=0\\y=-2+4t\\z=3t.\end{cases}$`,
      'Tốc độ của Flycam là 1 km/h và tốc độ cất cánh dự kiến của máy bay A321 là 300 km/h.',
      'Nếu máy bay A321 được phép cất cánh, khoảng cách ngắn nhất giữa máy bay và Flycam đạt được vào thời điểm 1 phút kể từ lúc rời đường băng.'
    ], 'ĐĐSĐ', tex`Khoảng cách lúc đầu là $6$ km. Tốc độ hai vật thể lần lượt là $60$ và $300$ km/h. Bình phương khoảng cách theo thời gian $t$ là $(4-t)^2+(4-4t)^2+(2-3t)^2=26(t-1)^2+10$.`),
    short('iii1', tex`Một bảng quảng cáo được minh họa bằng phần tô màu trong hình, đơn vị trên các trục là mét. Đường cong là một parabol có đỉnh $I(5;0)$ và $OABC$ là hình chữ nhật. Tính diện tích của bảng quảng cáo theo mét vuông, làm tròn đến hàng phần mười.`,
      '26,1', tex`Parabol qua $A(0;5)$ nên $y=\frac{(x-5)^2}{5}$. Diện tích phần tô màu là $\int_0^7\left(5-\frac{(x-5)^2}{5}\right)\,dx=\frac{392}{15}\approx26{,}1$ m².`,
      '/graduation-figures/da-nang-1001-parabol.svg', 'Hình chữ nhật OABC có A(0;5), B(7;5), C(7;0). Miền tô màu nằm giữa cạnh AB và parabol đi qua A, có đỉnh I(5;0).'),
    short('iii2', 'Một giải đấu eSports có 8 đội tuyển thi đấu loại trực tiếp, bắt đầu từ tứ kết. Các đội được đánh số hạt giống từ 1 đến 8 và được bốc thăm ngẫu nhiên vào bốn cặp tứ kết. Đội có số hạt giống nhỏ hơn đánh bại đội có số lớn hơn, ngoại trừ đội 8 luôn thắng đội 1 và đội 7 luôn thắng đội 2. Tính xác suất để đội hạt giống số 3 vô địch, làm tròn đến hàng phần trăm.',
      '0,03', 'Cố định vị trí đội 3 trên sơ đồ đấu rồi xét 7! cách xếp các đội còn lại. Áp dụng quy tắc thắng qua ba vòng, có 144 trong số 5040 sơ đồ cho đội 3 vô địch. Xác suất là 144/5040 = 1/35, làm tròn được 0,03.'),
    short('iii3', 'Một xưởng in sản xuất hai loại poster. Loại I dùng 2 tờ giấy khổ lớn và 1 đơn vị mực màu, thu 35 nghìn đồng. Loại II dùng 3 tờ giấy khổ lớn và 2 đơn vị mực màu, thu 60 nghìn đồng. Xưởng có tối đa 210 tờ giấy và 130 đơn vị mực. Mỗi poster phải được in trọn vẹn. Hỏi số tiền lớn nhất xưởng có thể thu được là bao nhiêu nghìn đồng?',
      '4050', tex`Gọi $x,y$ là số poster hai loại. Ta có $2x+3y\le210$ và $x+2y\le130$. Do $35x+60y=10(2x+3y)+15(x+2y)\le4050$, mức thu lớn nhất đạt tại $(x,y)=(30,50)$.`),
    short('iii4', tex`Cho khối lăng trụ đứng $ABC.A'B'C'$ có độ dài cạnh bên bằng $4\sqrt2$. Đáy $ABC$ là tam giác vuông cân tại $C$, biết $AC=4$. Gọi $M$ là trung điểm $AA'$. Tính khoảng cách giữa hai đường thẳng $C'M$ và $AB$, không làm tròn ở các bước trung gian.`,
      '2', tex`Chọn $C(0;0;0)$, $A(4;0;0)$, $B(0;4;0)$ và trục đứng cùng chiều $CC'$. Khi đó $C'(0;0;4\sqrt2)$, $M(4;0;2\sqrt2)$. Thay vào công thức khoảng cách giữa hai đường thẳng chéo nhau cho $d=2$.`),
    short('iii5', tex`Một tàu chở hàng đi từ Singapore đến cảng Tiên Sa, quãng đường 1000 hải lý. Gọi $v>0$ là vận tốc tàu (hải lý/giờ). Chi phí nhiên liệu là $0{,}02v^3$ USD/giờ. Các chi phí vận hành cố định khác là 625 USD/giờ. Tàu nên duy trì vận tốc bao nhiêu hải lý/giờ để tổng chi phí nhỏ nhất?`,
      '25', tex`Chi phí toàn chuyến là $C(v)=20v^2+\dfrac{625000}{v}$. Nghiệm dương duy nhất của $C'(v)=40v-\dfrac{625000}{v^2}=0$ là $v=25$, tại đó chi phí đạt cực tiểu.`),
    short('iii6', tex`Cho $f(x)=2^{x^2}$ và $g(x)=\sqrt{\log_2 x}$. Giả sử $S=\displaystyle\int_1^{20} f(x)\,dx+\displaystyle\int_2^{2^{400}} g(x)\,dx$ được viết dưới dạng $S=a\cdot2^b-c$, với $b$ là số nguyên và $a,c$ là các số nguyên tố. Tính $a+b+c$.`,
      '409', tex`Trên $[1;20]$, $g$ là hàm ngược của $f$, với $f(1)=2$ và $f(20)=2^{400}$. Hai tích phân có tổng $20\cdot2^{400}-2=5\cdot2^{402}-2$. Vậy $a+b+c=409$.`)
  ]
}];
