import paper28 from './exam-28.js';
import paper9 from './exam-9.js';
import paper5 from './exam-5.js';
import paper12 from './exam-12.js';
import paper13 from './exam-13.js';
import paper8 from './exam-8.js';
import paper18 from './exam-18.js';
import paper27 from './exam-27.js';
import paper20 from './exam-20.js';
import paper21 from './exam-21.js';
import paper19 from './exam-19.js';
import paper14 from './exam-14.js';
import paper7 from './exam-7.js';
import paper33 from './exam-33.js';
import paper35 from './exam-35.js';
import paper4 from './exam-4.js';
import paper6 from './exam-6.js';
import paper10 from './exam-10.js';
import paper34 from './exam-34.js';
import paper36 from './exam-36.js';
import paper29 from './exam-29.js';
import paper30 from './exam-30.js';
import paper39 from './exam-39.js';
import paper38 from './exam-38.js';

const tex = String.raw;

function choice(id, title, options, correctOption, explanation, imageUrl, imageAlt) {
  return {
    id, section: 1, title,
    options: options.map((content, i) => ({ id: 'ABCD'[i], content })),
    correctOption, explanation, imageUrl, imageAlt
  };
}

function trueFalse(id, title, statements, correct, explanation, imageUrl, imageAlt) {
  return {
    id, section: 2, title,
    statements: statements.map((content, i) => ({ id: 'abcd'[i], content, correctAnswer: correct[i] === 'Đ' })),
    explanation, imageUrl, imageAlt
  };
}

function short(id, title, correctShortAnswer, explanation, imageUrl, imageAlt) {
  return { id, section: 3, title, correctShortAnswer, explanation, imageUrl, imageAlt };
}

const daNang = {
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
};

const hungYen = {
  id: 'tn-2026-hung-yen-l2-0101',
  title: 'Thi thử tốt nghiệp THPT môn Toán 2026 lần 2 – Sở GD&ĐT Hưng Yên',
  code: '0101',
  grade: 12,
  category: 'Tốt nghiệp',
  durationMinutes: 90,
  questions: [
    choice('i1', 'Khẳng định nào sau đây là đúng?',
      [tex`$\int (x-3)\,dx=\frac12x^2-3x+C$.`, tex`$\int (x-3)\,dx=\frac12x^2+3x+C$.`,
       tex`$\int (x-3)\,dx=x^2-3x+C$.`, tex`$\int (x-3)\,dx=2x^2-3x+C$.`],
      'A', tex`Lấy nguyên hàm từng hạng: $\int x\,dx=\frac12x^2+C_1$ và $\int(-3)\,dx=-3x+C_2$.`),
    choice('i2', tex`Giá trị nhỏ nhất của hàm số $f(x)=-2x^3+3x^2+1$ trên đoạn $[-1;1]$ bằng`,
      ['$1$.', '$2$.', '$0$.', '$-1$.'], 'A',
      tex`Các giá trị cần so sánh là $f(-1)=6$, $f(0)=1$ và $f(1)=2$, do $f'(x)=6x(1-x)$.`),
    choice('i3', tex`Hình phẳng giới hạn bởi đồ thị $y=-x^2+2x$ và trục $Ox$ có diện tích bằng`,
      [tex`$\dfrac23$.`, tex`$\dfrac{20}3$.`, tex`$\dfrac43$.`, tex`$\dfrac83$.`],
      'C', tex`Đồ thị cắt $Ox$ tại $x=0$ và $x=2$. Trên đoạn này hàm số không âm, nên diện tích là $\int_0^2(-x^2+2x)\,dx=\frac43$.`),
    choice('i4', tex`Trong không gian $Oxyz$, cho $A(1;2;3)$ và $B(-2;1;5)$. Phương trình mặt cầu tâm $A$, bán kính $AB$, là`,
      ['$(x-1)^2+(y-2)^2+(z-3)^2=28$.', '$(x+1)^2+(y+2)^2+(z+3)^2=14$.',
       '$(x+1)^2+(y+2)^2+(z+3)^2=28$.', '$(x-1)^2+(y-2)^2+(z-3)^2=14$.'],
      'D', tex`Bình phương bán kính là $AB^2=(-3)^2+(-1)^2+2^2=14$.`),
    choice('i5', tex`Cho hai biến cố $A,B$ thỏa mãn $P(A)=0{,}6$, $P(B)=0{,}3$ và $P(B\mid A)=0{,}2$. Khi đó $P(A\mid B)$ bằng`,
      ['$0{,}4$.', '$0{,}25$.', '$0{,}5$.', '$0{,}45$.'], 'A',
      tex`Công thức Bayes cho $P(A\mid B)=\dfrac{P(B\mid A)P(A)}{P(B)}=0{,}4$.`),
    choice('i6', tex`Cho cấp số cộng $(u_n)$ có $u_2=2$, $u_3=6$. Công sai của cấp số cộng bằng`,
      ['$3$.', '$4$.', '$-3$.', '$-4$.'], 'B', '$d=u_3-u_2=6-2=4$.'),
    choice('i7', tex`Trong hệ $Oxyz$, cho đường thẳng $d:\dfrac{x+1}{-2}=\dfrac{y-2}{1}=\dfrac{z+3}{-2}$. Vectơ nào dưới đây là một vectơ chỉ phương của $d$?`,
      [tex`$\vec u_3=(2;-1;2)$.`, tex`$\vec u_2=(-2;-1;2)$.`, tex`$\vec u_4=(-1;2;-3)$.`, tex`$\vec u_1=(1;-2;3)$.`],
      'A', tex`Vectơ $(2;-1;2)$ là vectơ đối của $(-2;1;-2)$ nên cũng là vectơ chỉ phương của $d$.`),
    choice('i8', tex`Cho lăng trụ đều $ABC.A'B'C'$ có tất cả các cạnh bằng $4\,\mathrm{cm}$. Thể tích khối lăng trụ bằng`,
      [tex`$32\sqrt3\,\mathrm{cm}^3$.`, tex`$16\sqrt3\,\mathrm{cm}^3$.`, tex`$24\sqrt3\,\mathrm{cm}^3$.`, tex`$8\sqrt3\,\mathrm{cm}^3$.`],
      'B', tex`Đáy là tam giác đều cạnh 4, có diện tích $4\sqrt3\,\mathrm{cm}^2$. Nhân với chiều cao $4\,\mathrm{cm}$ được thể tích $16\sqrt3\,\mathrm{cm}^3$.`,
      '/graduation-figures/hung-yen-0101-lang-tru.svg', 'Lăng trụ đều ABC.A′B′C′ có hai đáy là tam giác đều và ba cạnh bên bằng nhau.'),
    choice('i9', tex`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA\perp(ABCD)$. Đường thẳng nào là hình chiếu của $SC$ trên mặt phẳng $(SAB)$?`,
      ['$AB$.', '$SA$.', '$SB$.', '$BC$.'], 'C',
      tex`$BC$ vuông góc với cả $AB$ và $SA$ nên $BC\perp(SAB)$. Hình chiếu của $C$ là $B$, còn $S$ thuộc $(SAB)$, nên hình chiếu cần tìm là $SB$.`,
      '/graduation-figures/hung-yen-0101-chop.svg', 'Hình chóp S.ABCD có đáy hình vuông và SA vuông góc với đáy.'),
    choice('i10', tex`Bảng dưới biểu diễn mẫu số liệu ghép nhóm về cân nặng của một loại cá trước khi thả xuống hồ (kg):
$$\begin{array}{|l|c|c|c|c|c|}\hline
\text{Nhóm}&[1{,}2;1{,}3)&[1{,}3;1{,}4)&[1{,}4;1{,}5)&[1{,}5;1{,}6)&[1{,}6;1{,}7)\\\hline
\text{Tần số}&14&40&13&10&3\\\hline\end{array}$$
Khoảng tứ phân vị của mẫu số liệu, làm tròn đến hàng phần trăm, bằng`,
      ['$0{,}12$.', '$0{,}13$.', '$0{,}14$.', '$0{,}11$.'], 'B',
      tex`Có $80$ quan sát. Nội suy trong các nhóm chứa vị trí 20 và 60 cho $Q_1=1{,}315$ và $Q_3=1{,}4+0{,}1\cdot\frac{60-54}{13}$. Hiệu $Q_3-Q_1$ làm tròn được $0{,}13$.`),
    choice('i11', tex`Cho hàm số $y=f(x)$ có bảng biến thiên sau:
$$\begin{array}{c|ccccccc}
x&-\infty&&0&&2&&+\infty\\ \hline
f'(x)&&+&0&-&0&+&\\ \hline
f(x)&-\infty&\nearrow&4&\searrow&0&\nearrow&+\infty
\end{array}$$
Điểm cực tiểu của hàm số đã cho là`,
      ['$x=4$.', '$x=1$.', '$x=0$.', '$x=2$.'], 'D',
      tex`Đạo hàm đổi dấu từ âm sang dương khi đi qua $x=2$, nên đó là điểm cực tiểu.`),
    choice('i12', tex`Tập nghiệm của bất phương trình $\log_2(3x)\ge3$ là`,
      [tex`$[2;+\infty)$.`, tex`$\left(0;\frac83\right]$.`, tex`$\left(-\infty;\frac83\right]$.`, tex`$\left[\frac83;+\infty\right)$.`],
      'D', tex`Vì logarit cơ số 2 tăng, bất phương trình tương đương $3x\ge8$. Các giá trị này đều thỏa điều kiện $x>0$.`),
    trueFalse('ii1', tex`Cho hàm số $y=\dfrac{x^2+3x+3}{x+2}$ có đồ thị $(C)$.`, [
      'Hàm số nghịch biến trên khoảng $(-3;-1)$.',
      tex`Gọi $I$ là giao điểm hai đường tiệm cận của $(C)$. Điểm $M$ thay đổi trên $(C)$. Giá trị nhỏ nhất của $IM$ bằng $2\sqrt2-2$.`,
      tex`Khoảng cách giữa hai điểm cực trị của đồ thị $(C)$ bằng $5\sqrt2$.`,
      'Tiệm cận xiên của đồ thị $(C)$ là đường thẳng $y=x+1$.'
    ], 'SSSĐ', tex`Viết $y=x+1+\frac1{x+2}$, nên có hai tiệm cận $x=-2$ và $y=x+1$. Khoảng $(-3;-1)$ chứa điểm $-2$ ngoài tập xác định. Đặt $u=x+2$, ta có $IM^2=2u^2+2+u^{-2}$ với giá trị nhỏ nhất $2+2\sqrt2$. Hai điểm cực trị $(-3;-3)$ và $(-1;1)$ cách nhau $2\sqrt5$.`),
    trueFalse('ii2', tex`Trong không gian $Oxyz$, cho $A(2;1;-1)$, $B(3;0;1)$, $C(2;-1;3)$ và mặt cầu $(S):x^2+y^2+z^2-4x+2y-4z+5=0$.`, [
      tex`Điểm $M(x;y;z)$ di động trên $(S)$. Giá trị lớn nhất của $P=MA^2+2MB^2-MC^2$ bằng $26+8\sqrt{14}$.`,
      'Mặt phẳng $(ABC)$ có phương trình $x+y+z-2=0$.',
      'Mặt phẳng $(ABC)$ tiếp xúc với mặt cầu $(S)$.',
      tex`Độ dài đoạn thẳng $AB$ bằng $\sqrt6$.`
    ], 'ĐSSĐ', tex`Mặt cầu có tâm $I(2;-1;2)$, bán kính $2$. Với $\vec u=\overrightarrow{IM}$, biểu thức $P=26+(-4;-8;12)\cdot\vec u$ có giá trị lớn nhất $26+8\sqrt{14}$. Mặt phẳng $(ABC)$ là $2y+z=1$, cách tâm $1/\sqrt5<2$. Từ $\overrightarrow{AB}=(1;-1;2)$ suy ra $AB=\sqrt6$.`),
    trueFalse('ii3', tex`Một ô tô đang ở đường dẫn và muốn nhập làn cao tốc. Khi cách điểm nhập làn $210\,\mathrm m$, ô tô có tốc độ $36\,\mathrm{km/h}$. Ba giây sau, ô tô bắt đầu tăng tốc theo $v(t)=at+b$ với $a,b\in\mathbb R$, $a>0$, trong đó $t$ là thời gian tính bằng giây kể từ khi bắt đầu tăng tốc. Ô tô nhập làn sau 12 giây và tiếp tục tăng tốc trong 24 giây kể từ lúc bắt đầu tăng tốc.`, [
      'Giá trị của $b$ là 10.',
      tex`Quãng đường $S(t)$ (m) trong $t$ giây, với $0\le t\le24$, kể từ lúc tăng tốc được tính bởi $S(t)=\displaystyle\int_0^{24}v(t)\,dt$.`,
      'Quãng đường từ lúc bắt đầu tăng tốc đến khi nhập làn là 180 m.',
      'Sau 24 giây kể từ lúc tăng tốc, tốc độ ô tô không vượt quá giới hạn 100 km/h.'
    ], 'ĐSĐS', tex`$36$ km/h tương ứng $10$ m/s. Xe đi $30$ m trước khi tăng tốc, còn $180$ m đến điểm nhập làn. Từ $120+72a=180$ suy ra $a=\frac56$. Khi $t=24$ tốc độ là $30$ m/s (108 km/h). Công thức quãng đường đến thời điểm $t$ có cận trên là $t$.`,
      '/graduation-figures/hung-yen-0101-nhap-lan.svg', 'Sơ đồ ô tô đi từ đường dẫn vào làn cao tốc.'),
    trueFalse('ii4', 'Có hai phác đồ điều trị A và B cho một loại bệnh. Phác đồ A có xác suất chữa khỏi là 55% và xác suất gây tác dụng phụ nghiêm trọng là 8%. Phác đồ B có các xác suất tương ứng là 75% và 12%. Một bệnh nhân được điều trị ngẫu nhiên bằng một trong hai phác đồ, mỗi phác đồ có xác suất chọn là 50%.', [
      'Biết bệnh nhân gặp tác dụng phụ nghiêm trọng, xác suất người đó đã được điều trị bằng phác đồ B lớn hơn 0,60.',
      'Xác suất để bệnh nhân gặp tác dụng phụ nghiêm trọng là 0,10.',
      'Xác suất bệnh nhân được điều trị bằng phác đồ A và được chữa khỏi là 0,55.',
      'Biết trong mỗi phác đồ, hai biến cố “khỏi bệnh” và “không có tác dụng phụ nghiêm trọng” độc lập với nhau. Xác suất bệnh nhân khỏi bệnh và không có tác dụng phụ nghiêm trọng là 0,615.'
    ], 'SĐSS', tex`Các xác suất lần lượt là $0{,}06/0{,}10=0{,}60$, $0{,}5(0{,}08+0{,}12)=0{,}10$, $0{,}5\cdot0{,}55=0{,}275$ và $0{,}5(0{,}55\cdot0{,}92+0{,}75\cdot0{,}88)=0{,}583$.`),
    short('iii1', tex`Trong hệ $Oxyz$, cho $C(0;6;1)$ và đường thẳng $\Delta$ song song với trục $Oz$. Điểm $M$ di động trên $\Delta$ với $0\le z_M\le10$. Tổng khoảng cách từ $A(3;0;0)$ và $B(-3;0;0)$ đến $\Delta$ bằng $2\sqrt{34}$. Khi $MC$ nhỏ nhất, $M=M_0(x_0;y_0;z_0)$. Tính $S=x_0+20y_0+11z_0$.`,
      '111', tex`Hình chiếu của $\Delta$ lên $Oxy$ nằm trên elip tiêu điểm $(\pm3;0)$, bán trục lớn $\sqrt{34}$ và bán trục nhỏ $5$. Điểm trên elip gần $(0;6)$ nhất là $(0;5)$ vì mọi tung độ đều không vượt quá 5. Chọn $z_0=1$, suy ra $S=111$.`),
    short('iii2', tex`Một xưởng sản xuất robot hút bụi bán mỗi robot với giá 12 triệu đồng. Gọi $x\in\mathbb N^*$ là số robot sản xuất mỗi tháng, với $10\le x\le500$. Tổng chi phí mỗi tháng là $C(x)=150e^{0{,}005x}+450$ (triệu đồng). Xưởng cần sản xuất và tiêu thụ ít nhất bao nhiêu robot một tháng để đạt lợi nhuận tối thiểu 1,5 tỷ đồng?`,
      '196', tex`Lợi nhuận $12x-150e^{0{,}005x}-450$ tăng trên đoạn $[10;500]$. Tại $x=195$ lợi nhuận dưới 1500 triệu đồng, còn tại $x=196$ đạt trên 1500 triệu đồng.`),
    short('iii3', tex`Gọi $A$ và $B$ là hai điểm phân biệt trên đồ thị $y=\log_3(5x-3)$ sao cho $A$ là trung điểm đoạn $OB$. Độ dài đoạn $AB$ có dạng $\dfrac{\sqrt a}{b}$. Tính $ab$.`,
      '305', tex`Đặt $A=(x;\log_3(5x-3))$. Vì $B=2A$, ta có $10x-3=(5x-3)^2$. Nghiệm thỏa miền xác định là $x=6/5$, cho $A(6/5;1)$. Do $AB=OA=\sqrt{61}/5$, suy ra $ab=305$.`,
      '/graduation-figures/hung-yen-0101-log.svg', 'Đồ thị logarit và đường thẳng đi qua gốc tọa độ O cắt đồ thị tại A và B. A là trung điểm của OB.'),
    short('iii4', tex`Cho lăng trụ tam giác đều $ABC.A'B'C'$. Góc nhị diện $[A',BC,A]$ bằng $30^\circ$ và tam giác $A'BC$ có diện tích bằng 32. Tính khoảng cách giữa hai đường thẳng $AB$ và $A'C'$.`,
      '4', tex`Gọi $a=BC$, $N$ là trung điểm $BC$. Ta có $AN=a\sqrt3/2$, $\angle A'NA=30^\circ$, nên $A'N=a$ và $AA'=a/2$. Diện tích tam giác $A'BC$ là $a^2/2=32$, suy ra $a=8$. Đoạn $AA'$ vuông góc với cả hai đường thẳng và nối chúng, nên khoảng cách bằng $4$.`),
    short('iii5', 'Một trường có tỉ lệ học sinh nam và nữ là 5:3. Trong số học sinh nam có 11% thuận tay trái, trong số học sinh nữ có 9% thuận tay trái. Chọn ngẫu nhiên 5 học sinh. Xác suất để có đúng một học sinh nam thuận tay trái và một học sinh nữ thuận tay trái là bao nhiêu phần trăm, làm tròn đến hàng phần trăm?',
      '3,35', tex`Theo mô hình chọn ngẫu nhiên dùng trong đề, xác suất hai nhóm lần lượt là $p=\frac58\cdot0{,}11$ và $q=\frac38\cdot0{,}09$. Xác suất cần tính là $20pq(1-p-q)^3\approx3{,}35\%$.`),
    short('iii6', tex`Một quỹ có tối đa 30 tỷ đồng để đầu tư vào cổ phiếu niêm yết (kênh A) và trái phiếu doanh nghiệp (kênh B). Lợi nhuận kỳ vọng mỗi năm của hai kênh lần lượt là 15% và 10%, đều chịu thuế 10% trên lợi nhuận. Vốn tại kênh A không vượt quá hai lần vốn tại kênh B. Vốn tại kênh B ít nhất 5 tỷ đồng. Với mỗi tỷ đồng đầu tư, chi phí quản lý của hai kênh lần lượt là 45 triệu và 20 triệu đồng. Tổng chi phí quản lý không vượt quá 1,05 tỷ đồng. Hỏi nên phân bổ bao nhiêu tỷ đồng vào kênh A để lợi nhuận sau thuế và chi phí quản lý lớn nhất?`,
      '18', tex`Gọi $x,y$ là vốn hai kênh (tỷ đồng). Lợi nhuận là $0{,}09x+0{,}07y=0{,}054(x+y)+0{,}8(0{,}045x+0{,}020y)\le2{,}46$. Hai ràng buộc đạt dấu bằng tại $(x,y)=(18,12)$, thỏa các ràng buộc còn lại.`)
  ]
};

export const graduationBatches = [
  [daNang],
  [hungYen],
  [paper28],
  [paper9, paper5],
  [paper12, paper13],
  [paper8, paper18],
  [paper27, paper20],
  [paper21, paper19],
  [paper14, paper7],
  [paper33, paper35],
  [paper4, paper6],
  [paper10, paper34],
  [paper36, paper29, paper30],
  [paper39, paper38]
];
export default graduationBatches.flat();
