const QUIZ_DATA = {
  mcqCount: 60,
  tfCount: 11,
  mcq: [
    {
      number: 1,
      question:
        "Phát biểu nào sau đây nêu đúng lợi ích chính của việc sử dụng CSS ngoài (external file)?",
      options: {
        A: "Tăng tính bảo mật của trang web.",
        B: "Giảm kích thước của trang web.",
        C: "Tái sử dụng các định dạng CSS trên nhiều trang.",
        D: "Tạo ra các hiệu ứng động và tương tác phức tạp.",
      },
    },
    {
      number: 2,
      question:
        "Thẻ nào sau đây được sử dụng để liên kết một tập tin CSS ngoài vào một trang HTML?",
      options: {
        A: "Thẻ <style>.",
        B: "Thẻ <link>.",
        C: "Thẻ <css>.",
        D: "Thẻ <meta>.",
      },
    },
    {
      number: 3,
      question:
        "Thuộc tính nào sau đây của thẻ HTML cho phép viết các lệnh CSS nội tuyến (inline CSS)?",
      options: {
        A: "style.",
        B: "class.",
        C: "value.",
        D: "font.",
      },
    },
    {
      number: 4,
      question:
        "Một phát biểu KHÔNG đúng về chức năng của CSS đối với trang web là:",
      options: {
        A: "Tăng tốc độ băng thông hiển thị nội dung trang web.",
        B: "Định dạng các nội dung sẽ xuất hiện.",
        C: "Giảm thiểu số lần thiết lập các định dạng lặp lại.",
        D: "Áp dụng đồng loạt định dạng cho nhiều phần tử.",
      },
    },
    {
      number: 5,
      question:
        "Thuộc tính CSS nào bạn nên sử dụng để thay đổi phông chữ và kích cỡ của văn bản?",
      options: {
        A: "background và border.",
        B: "margin và text-align.",
        C: "font-family và font-size.",
        D: "color và padding.",
      },
    },
    {
      number: 6,
      question:
        "Trong CSS, để hiển thị các liên kết (thẻ <a>) trên trang web không có ph ần gạch chân bên dưới, cách khai báo nào sau đây là đúng?",
      options: {
        A: "a {decoration: no underline;}.",
        B: "a {text-decoration: none;}.",
        C: "a {underline: none;}.",
        D: "a {text-decoration: no underline;}.",
      },
    },
    {
      number: 7,
      question:
        "Phương án nào sau đây là thuộc tính thay đổi kiểu chữ của một phần tử thành in nghiêng?",
      options: {
        A: "font-weight: bold;.",
        B: "font-style: italic;.",
        C: "font-variant: normal;.",
        D: "text-transform: italic;.",
      },
    },
    {
      number: 8,
      question:
        "Phương án nào dưới đây mô tả đúng kết quả hiển thị của bộ chọn: mark {background-color: blue; border: 2px solid red;}?",
      options: {
        A: "Nền màu xanh lá nhạt, độ dày viền 2px màu đỏ.",
        B: "Nền màu xanh dương, độ dày viền 2px màu đỏ.",
        C: "Nền màu đỏ, độ dày viền 2px màu xanh dương.",
        D: "Chữ màu xanh dương, độ dày viền 2px màu đỏ.",
      },
    },
    {
      number: 9,
      question:
        "Để đặt văn bản căn giữa phần tử chứa nó, ta sử dụng thuộc tính và giá trị nào?",
      options: {
        A: "text-align: justify;.",
        B: "text-align: center;.",
        C: "align-items: middle;.",
        D: "margin: auto;",
      },
    },
    {
      number: 10,
      question:
        "Để định dạng 3 thẻ h1, h2, và h3 đ ều in nghiêng và có màu ch ữ đỏ, câu lệnh CSS nào sau đây đúng cú pháp?",
      options: {
        A: "h1, h2, h3 { color: red; font-style: italic; }.",
        B: "h1+h2+h3 { text-color: red; font-style: italic; }.",
        C: "h1 h2 h3 { color: red; font-style: italic; }.",
        D: "h1 > h2 > h3 { font-color: red; font-style: italic; }.",
      },
    },
    {
      number: 11,
      question:
        "Cho đoạn mã lệnh CSS:.p-red {color: red;} và #p-blue {color: blue;}. Đoạn mã lệnh HTML nào sau đây áp dụng đúng định dạng chữ màu đỏ?",
      options: {
        A: '<p id="p-red"> Nội dung </p>.',
        B: '<h1 style="id:p-red"> Nội dung </h1>.',
        C: '<span class="p-red"> Nội dung </span>.',
        D: '<div name="p-red"> Nội dung </div>.',
      },
    },
    {
      number: 12,
      question:
        "Khai báo CSS nào sau đây dùng để thay đổi màu nền của phần tử p thành đỏ khi người dùng di chuyển chuột qua (hover)?",
      options: {
        A: "p.hover { background-color: red; }.",
        B: "p#hover { background-color: red; }.",
        C: "p:hover { color: red; }.",
        D: "p:hover { background-color: red; }.",
      },
    },
    {
      number: 13,
      question:
        "Áp dụng bộ chọn p::first-letter {color: red; font-size: 35px;} thu được kết quả nào sau đây?",
      options: {
        A: "Chữ cái đầu tiên của đoạn văn có nền màu đỏ, cỡ chữ nhỏ hơn.",
        B: "Đoạn văn đầu tiên có màu đỏ, cỡ chữ tăng lên 35px.",
        C: "Chữ cái đầu tiên của đoạn văn có màu đỏ, cỡ chữ 35px.",
        D: "Từ đầu tiên của đoạn văn có màu đỏ, cỡ chữ 35px.",
      },
    },
    {
      number: 14,
      question:
        "Bộ chọn (vùng chọn) nào dưới đây tạo viền cho TẤT CẢ các ô dữ liệu và ô tiêu đ ề trong bảng?",
      options: {
        A: "table {border: 1px solid black;}.",
        B: "table, th {border: 1px solid black;}.",
        C: "th, td {border: 1px solid black;}.",
        D: "td {border: 1px solid black;}",
      },
    },
    {
      number: 15,
      question:
        "Khai báo nào sau đây t ạo đường viền dày 2px, nét li ền (solid) và có màu đ ỏ cho một phần tử?",
      options: {
        A: "border: 2px solid red;.",
        B: "border-width: 2px; border-color: red;.",
        C: "border-type: solid; border-width: 2px; border-color: red;.",
        D: "border: red 2px;.",
      },
    },
    {
      number: 16,
      question:
        "Để đặt khoảng cách giữa nội dung bên trong phần tử đến đường viền của phần tử là 10px, ta sử dụng thuộc tính nào?",
      options: {
        A: "margin: 10px;.",
        B: "padding: 10px;.",
        C: "spacing: 10px;.",
        D: "border-spacing: 10px;.",
      },
    },
    {
      number: 17,
      question:
        'Phương án nào dư ới đây nêu đúng ý nghĩa l ệnh HTML sau: <img src="images/heart.png" width="200">?',
      options: {
        A: "Chèn ảnh có chiều rộng 200 pixel, chiều cao bằng cửa sổ trình duyệt.",
        B: "Chèn ảnh có chiều rộng 200 pixel, chiều cao tự động điều chỉnh để giữ nguyên tỉ lệ.",
        C: "Chèn ảnh có chiều rộng bằng 200% ảnh ban đầu.",
        D: "Bắt buộc ảnh hiển thị thành hình vuông kích thước 200x200.",
      },
    },
    {
      number: 18,
      question:
        "Trong một dự án web, thuộc tính của phần tử bị xung đột giá trị từ nhiều nguồn. Thứ tự ưu tiên nào sau đây là đúng (từ cao xuống thấp)?",
      options: {
        A: "CSS trong thẻ <style> → CSS nội tuyến (inline) = CSS trong tệp ngoài.",
        B: "CSS trong tệp ngoài → CSS trong thẻ <style> = CSS nội tuyến.",
        C: "CSS nội tuyến (inline) → CSS trong thẻ <style> = CSS trong tệp ngoài.",
        D: "CSS nội tuyến (inline) → CSS trong tệp ngoài → CSS trong thẻ <style>.",
      },
    },
    {
      number: 19,
      question:
        "Giả sử có m ẫu CSS như sau áp d ụng cho cùng m ột th ẻ <p>:p {color: blue;}p {color: magenta;} Nếu hai khai báo này nằm cùng trong thẻ <style>, văn bản trong thẻ <p> sẽ có màu gì?",
      options: {
        A: "Màu xanh dương (blue).",
        B: "Màu hồng (magenta) do ưu tiên áp dụng mẫu khai báo sau cùng.",
        C: "Màu đen (mặc định của trình duyệt do lỗi xung đột).",
        D: "Trộn lẫn giữa hai màu.",
      },
    },
    {
      number: 20,
      question:
        "Lợi ích chính của phần mềm tạo trang web trực tuyến đối với người dùng cơ bản là gì?",
      options: {
        A: "Trang web được lưu trữ trên thiết bị di động cá nhân.",
        B: "Bắt buộc người dùng phải am hiểu về lập trình Python và Java.",
        C: "Cho phép thiết kế bằng cách kéo-thả, dùng mẫu có sẵn, không cần lập trình.",
        D: "Chỉ giới hạn tạo được các trang web tĩnh không có hình ảnh.",
      },
    },
    {
      number: 21,
      question: "Mô tả nào sau đây đúng về phần mềm tạo trang web trực tuyến?",
      options: {
        A: "Hoạt động độc lập không cần trình duyệt, bắt buộc cài đặt vào máy.",
        B: "Chỉ cần có trình duyệt và kết nối Internet, người dùng có thể truy cập và chỉnh sửa từ bất kỳ thiết bị nào.",
        C: "Không hỗ trợ làm việc nhóm, mỗi trang web chỉ có 1 người chỉnh sửa.",
        D: "Chỉ cho phép tạo trang web từ một trang trắng hoàn toàn.",
      },
    },
    {
      number: 22,
      question:
        "Đặc điểm nào sau đây đúng v ới phần mềm ngoại tuyến tạo trang web (ví d ụ: Mobirise cài trên máy)?",
      options: {
        A: "Phần mềm ngoại tuyến có thể dùng để thiết kế mà không cần kết nối Internet.",
        B: "Trang web sau khi xuất bản sẽ không thể chỉnh sửa lại được nữa.",
        C: "Không cần xuất file, trang web tự động lên mạng toàn cầu.",
        D: "Không hỗ trợ kéo thả, phải code HTML 100%.",
      },
    },
    {
      number: 23,
      question:
        "Khi bắt đầu tạo một trang web mới trong phần mềm tạo web, thao tác nào thường được thực hiện?",
      options: {
        A: "Bắt buộc phải viết mã HTML phần Header trước.",
        B: "Chỉ có thể tạo từ thư viện mẫu có trả phí.",
        C: "Bắt đầu từ trang trắng hoặc chọn từ mẫu giao diện (template) có sẵn.",
        D: "Phải thiết kế logo trước khi phần mềm cho phép tạo trang.",
      },
    },
    {
      number: 24,
      question:
        "Chế độ xem trước (Preview) trong phần mềm tạo trang web có chức năng chính là gì?",
      options: {
        A: "Tự động sửa lỗi cú pháp tiếng Việt trên trang.",
        B: "Đóng gói mã nguồn để bán cho bên thứ ba.",
        C: "Xem mã nguồn HTML/CSS ẩn bên dưới giao diện.",
        D: "Cho phép kiểm tra giao diện và hoạt động của trang trên nhiều loại thiết bị (máy tính, điện thoại, máy tính bảng).",
      },
    },
    {
      number: 25,
      question:
        'Phát biểu nào sau đây đúng khi nói về thao tác "Xuất bản website" (Publish) bằng phần mềm trực tuyến (như Google Sites)?',
      options: {
        A: "Bắt buộc phải mua máy chủ (hosting) riêng tốn phí.",
        B: "Có thể xuất bản và sử dụng tên miền con (sub-domain) miễn phí do nền tảng cung cấp.",
        C: "Sau khi xuất bản, người dùng không thể chia sẻ đường link cho ai.",
        D: "Phải tải file cài đặt gửi cho người xem.",
      },
    },
    {
      number: 26,
      question:
        "Phương án nào sau đây KHÔNG là ch ức năng cơ b ản của phần mềm tạo trang web tr ực tuyến đơn giản?",
      options: {
        A: "Chèn các đối tượng hình ảnh, video vào trang.",
        B: "Áp dụng mẫu (theme) có sẵn.",
        C: "Nhúng (embed) bản đồ từ Google Maps.",
        D: "Can thiệp trực tiếp để thay đổi cấu trúc mã nguồn máy chủ (Server-side scripting).",
      },
    },
    {
      number: 27,
      question:
        "Phát biểu nào sau đây đúng về các thành phần trong bố cục tiêu chuẩn của trang web?",
      options: {
        A: "Thanh điều hướng (Navigation) bắt buộc phải đặt ở vị trí chân trang.",
        B: "Tiêu đề (Header) của trang thường chứa logo, tên trang và có thể tùy chỉnh màu sắc.",
        C: "Phần thân (Body) không được phép chứa các biểu mẫu (Form).",
        D: "Chân trang (Footer) thường chứa bài viết chính của trang.",
      },
    },
    {
      number: 28,
      question:
        "Phần thân (Body) của trang web thường KHÔNG chứa thành phần nào mang tính hệ thống sau đây?",
      options: {
        A: "Biểu ngữ lớn (Banner) và Logo chính của toàn website.",
        B: "Hình ảnh minh họa cho bài viết.",
        C: "Văn bản nội dung chi tiết.",
        D: "Các danh sách và bảng biểu dữ liệu.",
      },
    },
    {
      number: 29,
      question:
        "Biểu mẫu (Form) liên hệ trong trang web thường KHÔNG chứa thành phần nào sau đây?",
      options: {
        A: "Ô nhập văn bản (Text input).",
        B: "Hộp kiểm (Checkbox) hoặc Nút chọn (Radio button).",
        C: "Siêu liên kết (Link) dùng để chuyển hướng trang thay vì gửi dữ liệu.",
        D: "Nút bấm (Submit button) để gửi dữ liệu.",
      },
    },
    {
      number: 30,
      question:
        "Phương án nào sau đây nêu đúng lợi ích khi nhúng (Embed) nội dung từ các trang web khác (ví dụ: Video YouTube, Google Maps) vào trang web của mình?",
      options: {
        A: "Tiết kiệm không gian lưu trữ trực tiếp trên máy chủ của trang web.",
        B: "Làm trang web tải chậm hơn rất nhiều do phải copy toàn bộ video về máy.",
        C: "Mã nhúng (iframe) sẽ tự động vô hiệu hóa CSS của trang web gốc.",
        D: "Bắt buộc người xem phải rời khỏi trang web của bạn mới xem được video.",
      },
    },
    {
      number: 31,
      question:
        "Khi tạo một nhóm khối (block) giới thiệu sản phẩm, thành phần nào giúp người dùng phản hồi hoặc đặt mua trực tiếp trên trang?",
      options: {
        A: "Hình ảnh sản phẩm.",
        B: "Đoạn văn mô tả.",
        C: "Nút bấm (Button) liên kết hành động.",
        D: "Hiệu ứng chuyển động khối.",
      },
    },
    {
      number: 32,
      question:
        "Một website có 3 trang: Trang ch ủ, Đặc sản, Liên hệ. Để người xem di chuy ển qua lại dễ dàng giữa 3 trang này ở mọi vị trí trên website, ta cần làm gì?",
      options: {
        A: 'Viết thông báo hướng dẫn người dùng bấm nút "Back" của trình duyệt.',
        B: "Tạo thanh điều hướng (Navigation Bar) chứa các liên kết và đặt ở vị trí chung (như Header).",
        C: "Chèn hình ảnh của 3 trang vào phần Footer.",
        D: "Nhúng một đoạn video hướng dẫn cách chuyển trang.",
      },
    },
    {
      number: 33,
      question:
        "Khi thiết lập giao diện, thuộc tính nào thường được cấu hình đồng nhất xuyên suốt tất cả các trang con để tạo tính nhận diện thương hiệu?",
      options: {
        A: "Bài viết chi tiết của mục Đặc sản.",
        B: "Logo và cách phối màu chủ đạo (Theme color).",
        C: "Biểu mẫu gửi email liên hệ.",
        D: "Bản đồ Google Maps chỉ vị trí.",
      },
    },
    {
      number: 34,
      question:
        "Khi tải và chèn một video từ máy tính lên phần mềm tạo web, phát biểu nào đúng?",
      options: {
        A: "Người dùng thường có thể điều chỉnh kích thước khung video cho phù hợp với bố cục tổng thể.",
        B: "Video bắt buộc phải nằm một mình trên một trang riêng biệt.",
        C: "Kích thước video tự động vô hiệu hóa hoàn toàn trên thiết bị di động.",
        D: "Video tải lên sẽ luôn bị mất màu gốc do phần mềm tối ưu hóa.",
      },
    },
    {
      number: 35,
      question:
        "Phương án nào sau đây nêu đúng số thành phần cơ bản của một trang web?",
      options: {
        A: "4.",
        B: "1.",
        C: "2.",
        D: "3.",
      },
    },
    {
      number: 36,
      question:
        "Phương án nào sau đây là nội dung phù hợp để chèn vào phần đầu trang (Header)?",
      options: {
        A: "Biểu mẫu khảo sát.",
        B: "Biểu ngữ (Banner) hoặc logo của trang web.",
        C: "Video nhúng từ Youtube.",
        D: "Video giới thiệu trang web.",
      },
    },
    {
      number: 37,
      question:
        "Phương án nào sau đây là yếu tố cần lưu ý khi thiết kế phần đầu trang?",
      options: {
        A: "Hiển thị đầy đủ thông tin của người hỗ trợ.",
        B: "Chèn nhiều hình ảnh động gây hứng thú.",
        C: "Sử dụng chữ có kích thước nhỏ, nét mảnh.",
        D: "Thanh điều hướng chứa các mục cần thiết.",
      },
    },
    {
      number: 38,
      question:
        "Một công ty muốn cải thiện trang web cung cấp giao dịch đặt hàng trực tuyến, mặt hàng chủ yếu được bày bán là đ ồ gia dụng. Phương án nào sau đây là chi ti ết cần bổ sung vào phần đầu của trang web để tăng trải nghiệm người dùng?",
      options: {
        A: "Một thanh trượt chứa bài viết mới nhất.",
        B: 'Một nút hiển thị "Giỏ hàng" dễ nhìn thấy.',
        C: "Một đoạn văn dài mô tả một sản phẩm.",
        D: "Một danh sách tất cả sản phẩm nổi bật.",
      },
    },
    {
      number: 39,
      question:
        "Đối tượng nào sau đây thư ờng KHÔNG nên xu ất hiện (hoặc không b ắt buộc) trong ph ần đầu của một trang web chuyên nghiệp?",
      options: {
        A: "Logo trang web.",
        B: "Thanh trượt (Slider) nội dung lớn.",
        C: "Thanh tìm kiếm (Search bar).",
        D: "Liên kết điều hướng chính.",
      },
    },
    {
      number: 40,
      question:
        "Phương án nào sau đây nêu đúng thành phần thường xuất hiện trong phần đầu trang web?",
      options: {
        A: "Thông tin liên hệ (Footer).",
        B: "Nội dung nhúng (Body).",
        C: "Thanh trượt (Slider).",
        D: "Thanh điều hướng (Navigation bar).",
      },
    },
    {
      number: 41,
      question:
        "Phương án nào sau đây là yếu tố cần thiết khi tạo phần đầu trang web?",
      options: {
        A: "Cần có văn bản mô tả chi tiết về trang web.",
        B: "Nhiều màu sắc khác nhau để tạo điểm nhấn.",
        C: "Giao diện trực quan, có biểu tượng đi kèm.",
        D: "Chỉ cần logo, không có thanh điều hướng.",
      },
    },
    {
      number: 42,
      question:
        "Phương án nào sau đây nêu đúng chức năng của phần đầu trang web?",
      options: {
        A: "Cung cấp liên kết đến các trang/mục khác trong website.",
        B: "Chứa các nội dung chính trên trang web.",
        C: "Chứa thông tin liên hệ của người tạo trang.",
        D: "Hỗ trợ tăng tốc độ tải nội dung trang web.",
      },
    },
    {
      number: 43,
      question:
        "Thành phần nào sau đây c ần được bổ sung vào phần đầu trang để giúp tăng mức độ nhận diện thương hiệu của tổ chức quản trị website?",
      options: {
        A: "Địa chỉ email liên hệ.",
        B: "Logo của tổ chức.",
        C: "Bản đồ.",
        D: "Thanh điều hướng.",
      },
    },
    {
      number: 44,
      question: "Phát biểu nào sau đây là đúng về phần đầu của trang web?",
      options: {
        A: "Màu sắc của thanh điều hướng cần khác biệt hoàn toàn với màu của logo.",
        B: "Phần mềm không cung cấp các mẫu phần đầu trang có sẵn.",
        C: "Có thể chèn video vào phần đầu trang để trông cuốn hút hơn.",
        D: "Phần đầu mỗi trang trong cùng một website thường được giữ giống nhau (nhất quán).",
      },
    },
    {
      number: 45,
      question:
        "Phương án nào sau đây nêu đúng về đặc điểm của thành phần đầu trang?",
      options: {
        A: "Phần đầu thường ít quan trọng bằng phần cuối.",
        B: "Có thể sử dụng các mẫu có sẵn của các phần mềm thiết kế/CMS.",
        C: "Không nên chèn bất kỳ hình ảnh nào vào phần đầu trang.",
        D: "Cần chứa toàn bộ thông tin của người tạo trang.",
      },
    },
    {
      number: 46,
      question:
        "Phương án nào sau đây nêu đúng đặc điểm của bài viết trên trang web?",
      options: {
        A: "Thường không được tối ưu hóa cho công cụ tìm kiếm.",
        B: "Không cho phép người dùng bình luận hoặc chia sẻ.",
        C: "Có thể kết hợp văn bản với hình ảnh, video minh họa.",
        D: "Giữ nguyên nội dung, không thể cập nhật sau khi đăng.",
      },
    },
    {
      number: 47,
      question:
        "Loại đối tượng nào sau đây giúp hiển thị nhiều hình ảnh trên cùng một khối (block)?",
      options: {
        A: "Biểu mẫu (Form).",
        B: "Thanh điều hướng (Menu).",
        C: "Ô văn bản (Text area).",
        D: "Thanh trượt (Slider).",
      },
    },
    {
      number: 48,
      question:
        "Phương án nào sau đây nêu đúng đặc điểm của bộ sưu tập (Gallery) trên trang web?",
      options: {
        A: "Không thể thay đổi, luôn giữ nguyên nội dung từ khi tạo.",
        B: "Chỉ cho phép người dùng xem ảnh ở kích thước mặc định.",
        C: "Bao gồm một loạt hình ảnh được sắp xếp theo chủ đề.",
        D: "Chỉ bao gồm hình ảnh hoặc video được nhúng từ Internet.",
      },
    },
    {
      number: 49,
      question:
        "Phát biểu nào sau đây đúng về đa phương tiện (hình ảnh, video) được chèn vào trang web?",
      options: {
        A: "Cần giảm kích thước trước khi chèn (để tối ưu tốc độ).",
        B: "Chỉ có thể nhúng video từ YouTube.",
        C: "Ảnh bắt buộc phải có phần mở rộng là *.svg.",
        D: "Nên chèn văn bản thay thế (Alt text) vào ảnh.",
      },
    },
    {
      number: 50,
      question:
        "Phương án nào sau đây mô tả đúng đặc điểm của bộ sưu tập (Gallery) trên trang web?",
      options: {
        A: "Các hình ảnh phải gắn liên kết đến một trang khác.",
        B: "Không thể chèn ảnh chất lượng cao vào bộ sưu tập.",
        C: "Được sắp xếp các hình ảnh theo bố cục có trình tự.",
        D: "Hiển thị hình ảnh kích thước nhỏ, chất lượng thấp.",
      },
    },
    {
      number: 51,
      question:
        "Phương án nào sau đây là số hình ảnh ít nhất để tạo một thanh trượt (Slider) đơn giản?",
      options: {
        A: "3 hình ảnh.",
        B: "2 hình ảnh.",
        C: "4 hình ảnh.",
        D: "5 hình ảnh. Bài 19. Dịch vụ sửa chữa và bảo trì máy tính",
      },
    },
    {
      number: 52,
      question:
        "Công việc nào dưới đây thuộc nghề Bảo trì và sửa chữa máy tính?",
      options: {
        A: "Kiểm tra linh kiện phần cứng.",
        B: "Xây dựng sơ đồ mạch điện.",
        C: "Chuyển đổi các dạng dữ liệu.",
        D: "Lập trình phần mềm tiện ích.",
      },
    },
    {
      number: 53,
      question:
        "Công việc nào sau đây KHÔNG thuộc nghề Bảo trì và sửa chữa máy tính?",
      options: {
        A: "Cập nhật phần mềm hệ thống.",
        B: "Hỗ trợ người dùng phần mềm.",
        C: "Sửa chữa, thay thế phần cứng.",
        D: "Phát triển phần mềm diệt virus.",
      },
    },
    {
      number: 54,
      question:
        "Công việc nào dưới đây KHÔNG thuộc nghề Bảo trì và sửa chữa máy tính?",
      options: {
        A: "Cấu hình các phần mềm thông dụng.",
        B: "Đảm bảo kết nối máy tính vào mạng.",
        C: "Nâng cấp bộ phận phần cứng đã cũ.",
        D: "Cung cấp đường truyền tốc độ cao.",
      },
    },
    {
      number: 55,
      question:
        "Kỹ thuật viên công nghệ thông tin trong các tổ chức có nhiệm vụ là:",
      options: {
        A: "Trung gian giữa khách hàng và nhà cung cấp.",
        B: "Khắc phục các lỗi trong khi sản xuất máy tính.",
        C: "Tư vấn loại máy tính phù hợp với khách hàng.",
        D: "Kiểm soát các thiết bị kết nối với mạng nội bộ.",
      },
    },
    {
      number: 56,
      question: "Người làm nghề Bảo trì máy tính cần có kiến thức nào sau đây?",
      options: {
        A: "Kiến thức về phần mềm.",
        B: "Kiến thức về thuật toán.",
        C: "Kiến thức về chỉnh ảnh.",
        D: "Kiến thức về dữ liệu lớn.",
      },
    },
    {
      number: 57,
      question:
        "Cụm từ nào sau đây thể hiện được mối quan hệ giữa bảo trì phần cứng và hoạt động của máy tính?",
      options: {
        A: "Không thể đảm bảo.",
        B: "Không thể thay thế.",
        C: "Không thể tách rời.",
        D: "Không thể phát hiện.",
      },
    },
    {
      number: 58,
      question:
        "Phương án nào sau đây KHÔNG là công việc của kỹ thuật viên công nghệ thông tin?",
      options: {
        A: "Lập kế hoạch sản xuất thiết bị đa năng.",
        B: "Sửa chữa phần cứng không hoạt động.",
        C: "Hỗ trợ người dùng đang gặp khó khăn.",
        D: "Cài đặt bổ sung phần mềm thông dụng.",
      },
    },
    {
      number: 59,
      question:
        "Sửa chữa và bảo trì máy tính KHÔNG bao gồm công việc nào dưới đây?",
      options: {
        A: "Thay thế các linh kiện bị hỏng.",
        B: "Sửa đổi giao diện trang web.",
        C: "Làm sạch bụi trong máy tính.",
        D: "Cập nhật phần mềm bảo mật.",
      },
    },
    {
      number: 60,
      question:
        "Địa điểm làm việc phù hợp nhất của người bảo trì và sửa chữa máy tính là:",
      options: {
        A: "Bệnh viện có các thiết bị phẫu thuật hiện đại.",
        B: "Nông trại có máy thu hoạch trái cây tự động.",
        C: "Nhà tù có hàng rào điều khiển tự động từ xa.",
        D: "Ngân hàng có hệ thống giao dịch trực tuyến.",
      },
    },
  ],
  tf: [
    {
      number: 60,
      stem: '(Chủ đề CSS - Bộ chọn và Ưu tiên) Trong tài liệu HTML có cấu trúc và được áp dụng CSS như sau: HTML: <h1 class="title" id="main-heading">Chào mừng đến với Website</h1> CSS:h1 { color: blue; }.title { color: red; font-family: Arial; }#main-heading { color: green; }',
      statements: {
        a: "Thẻ h1 trên trình duyệt sẽ hiển thị văn bản với phông chữ Arial do kế thừa từ lớp.title.",
        b: "Bộ chọn lớp.title có mức độ ưu tiên cao hơn bộ chọn định danh #main-heading.",
        c: 'Màu cuối cùng hiển thị của dòng chữ "Chào mừng đến với Website" là màu đỏ.',
        d: "Bộ chọn h1 là bộ chọn phần tử (tag selector), có mức độ ưu tiên thấp nhất trong 3 khai báo trên.",
      },
    },
    {
      number: 61,
      stem: '(Chủ đề HTML/CSS - Danh sách và Menu) Để tạo một thanh điều hướng ngang (Menu), một lập trình viên sử dụng mã HTML và CSS nội tuyến sau: <nav><ul><li><a href="#">Trang chủ</a></li><li><a href="#">Giới thiệu</a></li></ul></nav>CSS áp dụng:nav ul { list-style: none; }nav ul li { display: inline; margin-right: 20px; }nav ul li a:hover { color: green; }',
      statements: {
        a: "Thuộc tính list-style: none; giúp danh sách hiển thị ra không có các ký tự đánh dấu (dấu chấm) ở đầu dòng.",
        b: "Nhờ thuộc tính display: inline;, các mục liên kết sẽ được hiển thị xếp chồng lên nhau theo hàng dọc.",
        c: "Khi người dùng chưa tương tác, các liên kết mặc định hiển thị màu xanh lá cây.",
        d: 'Khi người dùng rê chuột lên liên kết "Trang chủ", nội dung văn bản sẽ đổi sang màu xanh lá cây.',
      },
    },
    {
      number: 62,
      stem: "(Chủ đề Tạo Web - Quản lý Dự án) Minh đang sử dụng một phần mềm tạo website trực tuyến để xây dựng blog cá nhân mang tên “Minh’s Blog”. Sau khi đăng nhập và đặt tên trang web, Minh muốn mở rộng nội dung.",
      statements: {
        a: "Khi làm việc trên nền tảng trực tuyến (như Google Sites), dự án của Minh thường được lưu tự động trên hệ thống đám mây, giúp giảm thiểu rủi ro mất dữ liệu.",
        b: "Khi tạo thêm một trang web con mới, Minh bắt buộc phải thiết kế lại từ đầu trên một trang trắng mà không được phép dùng mẫu.",
        c: "Biểu tượng dấu cộng (+) trong khu vực quản lý Trang (Pages) thường được dùng làm phím tắt để thêm trang mới.",
        d: "Mọi phần mềm tạo web, dù trực tuyến hay ngoại tuyến, đều có giới hạn chỉ cho phép tạo tối đa 5 trang con miễn phí.",
      },
    },
    {
      number: 63,
      stem: "(Chủ đề Tạo Web - Bố cục Trang) Lan đang thiết kế một trang web bán hàng. Để trang web trở nên chuyên nghiệp, cô chú trọng vào việc thiết kế phần Đầu trang (Header) và phần Thân trang (Body).",
      statements: {
        a: "Tại phần Đầu trang, cô có thể tải hình ảnh từ máy tính cá nhân lên để đặt làm Logo thương hiệu.",
        b: "Tiêu đề của trang web được cố định mặc định, người thiết kế không thể điều chỉnh màu sắc hay font chữ của tiêu đề.",
        c: "Phần Thân trang có thể chứa kết hợp nhiều khối nội dung khác nhau như: văn bản, hình ảnh, và nút bấm (button) kêu gọi mua hàng.",
        d: "Các khối nội dung ở phần Thân trang thường được các phần mềm hỗ trợ thay đổi vị trí dễ dàng bằng thao tác kéo-thả (drag and drop).",
      },
    },
    {
      number: 64,
      stem: "Lâm thiết kế trang web cho một cửa hàng và muốn khách hàng dễ dàng hình dung vị trí cửa hàng cũng như xem một video đánh giá sản phẩm từ YouTube.",
      statements: {
        a: "Thay vì tải video YouTube về máy, Lâm có thể lấy mã nhúng (embed code) để dán vào trang web, giúp tiết kiệm dung lượng lưu trữ cho website.",
        b: "Việc nhúng bản đồ Google Maps yêu cầu Lâm phải biết viết mã lập trình JavaScript phức tạp, không thể dùng công cụ trực quan.",
        c: "Khi nhúng bản đồ Google Maps, Lâm hoàn toàn có thể điều chỉnh kích thước khung hiển thị của bản đồ ngay trên trình duyệt thiết kế web.",
        d: "Bất kỳ hình thức nhúng dữ liệu từ bên ngoài nào (như bản đồ, video) đều bắt buộc phải đặt ở vị trí Chân trang (Footer) của trang web.",
      },
    },
    {
      number: 65,
      stem: "(Chủ đề Tạo Web - Xuất bản & Responsive) Nam đã hoàn thiện việc nhập nội dung cho website dự án học tập. Nam tiến hành các bước cuối cùng trước khi chia sẻ cho giáo viên chấm điểm.",
      statements: {
        a: "Để đảm bảo trang web hiển thị tốt trên điện thoại di động, Nam sử dụng chế độ Xem trước (Preview) để kiểm tra giao diện trước khi xuất bản.",
        b: "Nếu phát hiện hình ảnh bị lệch khi xem trên màn hình điện thoại ở chế độ Preview, Nam không thể quay lại không gian thiết kế để chỉnh sửa nữa.",
        c: "Chế độ Preview không chỉ cho phép xem giao diện mà còn hỗ trợ kiểm tra hoạt động của các nút bấm và siêu liên kết.",
        d: "Sau khi thiết kế xong, để giáo viên có thể truy cập bằng trình duyệt web tại nhà, Nam cần thực hiện thao tác Xuất bản (Publish) và gửi đường link (URL) cho giáo viên.",
      },
    },
    {
      number: 66,
      stem: "(Đúng/Sai) về việc thiết kế trang web:",
      statements: {
        a: "Khi tạo trang web bằng phần mềm (Mobirise, Google Sites), người dùng buộc phải tự tạo các khối (block) từ đầu mà không có mẫu sẵn.",
        b: "Nếu website có nhiều trang, cần tạo thêm thanh điều hướng (menu) là hình ảnh chứa liên kết của từng trang web.",
        c: "Phần thân trang cần được chia thành các khối (block) tương ứng với nội dung văn bản hoặc đối tượng đồ họa.",
        d: "Các hình ảnh có cùng một chủ đề nên được tổ chức thành bộ sưu tập (gallery).",
      },
    },
    {
      number: 67,
      stem: "(Đúng/Sai) về lợi ích của hình ảnh trên trang web:",
      statements: {
        a: "Thông tin trên trang web có thể truyền tải dưới dạng bài viết đi kèm hình ảnh, video.",
        b: "Hình ảnh giúp cải thiện mức độ nhận diện và hiểu biết của người dùng về sản phẩm.",
        c: "Hình ảnh không quan trọng đối với các trang web cung cấp dịch vụ.",
        d: "Đối với trang thương mại điện tử, Slider giúp người dùng dễ dàng khám phá sản phẩm mới mà không cần tìm kiếm sâu.",
      },
    },
    {
      number: 68,
      stem: "(Đúng/Sai) về băng chuyền hình ảnh (Image Carousel):",
      statements: {
        a: "Băng chuyền hình ảnh là thành phần có sẵn được cung cấp bởi các phần mềm thiết kế web.",
        b: "Người dùng buộc phải tương tác với nút bấm thì thông tin tiếp theo mới hiển thị.",
        c: "Nhờ có băng chuyền hình ảnh, các hình ảnh được đặt gọn trong cùng một khối.",
        d: "Băng chuyền ở đầu trang giúp tăng khả năng khách hàng nhấp vào các chương trình khuyến mãi.",
      },
    },
    {
      number: 69,
      stem: "Cho đoạn CSS và HTML dưới đây: Cho các thông tin về phần tử HTML như sau:",
      statements: {
        a: "Phần tử không dùng kiểu chữ mặc định theo trình duyệt.",
        b: "Vùng (phần) viền có độ dày là 1px và kiểu viền là dotted.",
        c: "Vùng (phần) nội dung có chiều rộng là 48px.",
        d: "Nếu không xét đến chiều cao và chiều rộng cho phần tử HTML, bộ chọn (vùng chọn) được sử dụng là: div {background-color: gray; border: 1px solid black; padding: 2px 5px;}.",
      },
    },
    {
      number: 70,
      stem: "Cho đoạn CSS và HTML dưới đây:",
      statements: {
        a: "Tệp CSS chứa các bộ chọn (vùng chọn) lớp.",
        b: "Bộ chọn (vùng chọn).title được áp dụng cho thẻ p.",
        c: "Thẻ h1 có định dạng (định kiểu) là: “Màu chữ đỏ, phông chữ Arial”.",
        d: "Nếu giá trị truyền vào class của thẻ p là mark title thì định dạng (định kiểu) cho văn bản tạo từ thẻ này là: “Màu nền vàng, phông chữ Arial, màu chữ đỏ”.",
      },
    },
  ],
};

const MCQ_ANSWERS = {
  1: "C",
  2: "B",
  3: "A",
  4: "A",
  5: "C",
  6: "B",
  7: "B",
  8: "B",
  9: "B",
  10: "A",
  11: "C",
  12: "D",
  13: "C",
  14: "C",
  15: "A",
  16: "B",
  17: "B",
  18: "C",
  19: "B",
  20: "C",
  21: "B",
  22: "A",
  23: "C",
  24: "D",
  25: "B",
  26: "D",
  27: "B",
  28: "A",
  29: "C",
  30: "A",
  31: "C",
  32: "B",
  33: "B",
  34: "A",
  35: "D",
  36: "B",
  37: "D",
  38: "B",
  39: "B",
  40: "D",
  41: "C",
  42: "A",
  43: "B",
  44: "D",
  45: "B",
  46: "C",
  47: "D",
  48: "C",
  49: "D",
  50: "C",
  51: "B",
  52: "A",
  53: "D",
  54: "D",
  55: "D",
  56: "A",
  57: "C",
  58: "A",
  59: "B",
  60: "D",
};
const TF_ANSWERS = {
  60: {
    a: "D",
    b: "S",
    c: "S",
    d: "D",
  },
  61: {
    a: "D",
    b: "S",
    c: "S",
    d: "D",
  },
  62: {
    a: "D",
    b: "S",
    c: "D",
    d: "S",
  },
  63: {
    a: "D",
    b: "S",
    c: "D",
    d: "D",
  },
  64: {
    a: "D",
    b: "S",
    c: "D",
    d: "S",
  },
  65: {
    a: "D",
    b: "S",
    c: "D",
    d: "D",
  },
  66: {
    a: "S",
    b: "S",
    c: "D",
    d: "D",
  },
  67: {
    a: "D",
    b: "D",
    c: "S",
    d: "D",
  },
  68: {
    a: "D",
    b: "S",
    c: "D",
    d: "D",
  },
  69: {
    a: "S",
    b: "S",
    c: "D",
    d: "D",
  },
  70: {
    a: "D",
    b: "S",
    c: "S",
    d: "S",
  },
};

const modeSelect = document.getElementById("modeSelect");
const limitInput = document.getElementById("limitInput");
const shuffleInput = document.getElementById("shuffleInput");
const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const quizContainer = document.getElementById("quizContainer");
const summaryPanel = document.getElementById("summaryPanel");
const summaryText = document.getElementById("summaryText");
const progressLabel = document.getElementById("progressLabel");
const progressBar = document.getElementById("progressBar");
const mcqTemplate = document.getElementById("mcqTemplate");
const tfTemplate = document.getElementById("tfTemplate");

let rendered = [];
let submitted = false;

startBtn.addEventListener("click", renderQuiz);
submitBtn.addEventListener("click", submitQuiz);
resetBtn.addEventListener("click", () => renderQuiz(true));
quizContainer.addEventListener("change", updateProgress);

function pickQuestions() {
  const mode = modeSelect.value;
  const shouldShuffle = shuffleInput.checked;
  const limit = Number(limitInput.value) || 999;

  const mcq = [...QUIZ_DATA.mcq].map((q) => ({ ...q, type: "mcq" }));
  const tf = [...QUIZ_DATA.tf].map((q) => ({ ...q, type: "tf" }));

  let pool = [];
  if (mode === "mcq") {
    pool = mcq;
  } else if (mode === "tf") {
    pool = tf;
  } else {
    pool = [...mcq, ...tf];
  }

  if (shouldShuffle) {
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }

  return pool.slice(0, Math.min(limit, pool.length));
}

function renderQuiz(keepMode = false) {
  if (!keepMode) {
    summaryPanel.hidden = true;
  }

  submitted = false;
  rendered = pickQuestions().map((q, idx) => ({
    ...q,
    displayNumber: idx + 1,
    uid: `${q.type}-${q.number}-${idx}`,
  }));
  quizContainer.innerHTML = "";

  rendered.forEach((q) => {
    if (q.type === "mcq") {
      renderMcq(q);
    } else {
      renderTf(q);
    }
  });

  submitBtn.disabled = rendered.length === 0;
  resetBtn.disabled = rendered.length === 0;
  updateProgress();
}

function renderMcq(q) {
  const node = mcqTemplate.content.firstElementChild.cloneNode(true);
  node.dataset.number = String(q.number);
  node.dataset.uid = q.uid;
  node.querySelector(".question-order").textContent = `Câu ${q.displayNumber}`;
  node.querySelector(".question-origin").textContent =
    `Mã gốc ${q.number} · Trắc nghiệm`;
  node.querySelector(".question-title").textContent = q.question;

  const optionsEl = node.querySelector(".options");
  Object.entries(q.options).forEach(([key, text]) => {
    const wrap = document.createElement("div");
    wrap.className = "option-row";

    const id = `mcq-${q.uid}-${key}`;
    wrap.innerHTML = `
      <label for="${id}">
        <input id="${id}" type="radio" name="mcq-${q.uid}" value="${key}" />
        <span><strong>${key}.</strong> ${escapeHtml(text)}</span>
      </label>
    `;
    optionsEl.appendChild(wrap);
  });

  quizContainer.appendChild(node);
}

function renderTf(q) {
  const node = tfTemplate.content.firstElementChild.cloneNode(true);
  node.dataset.number = String(q.number);
  node.dataset.uid = q.uid;
  node.querySelector(".question-order").textContent = `Câu ${q.displayNumber}`;
  node.querySelector(".question-origin").textContent =
    `Mã gốc ${q.number} · Đúng/Sai`;
  node.querySelector(".question-title").textContent =
    "Chọn Đúng hoặc Sai cho từng ý";
  node.querySelector(".question-stem").textContent = q.stem;

  const tfGrid = node.querySelector(".tf-grid");
  Object.entries(q.statements).forEach(([key, text]) => {
    const row = document.createElement("div");
    row.className = "tf-row";

    row.innerHTML = `
      <div><strong>${key})</strong> ${escapeHtml(text)}</div>
      <div class="tf-actions">
        <label><input type="radio" name="tf-${q.number}-${key}" value="D" /> Đúng</label>
        <label><input type="radio" name="tf-${q.number}-${key}" value="S" /> Sai</label>
      </div>
    `;
    row.querySelectorAll("input").forEach((input) => {
      input.name = `tf-${q.uid}-${key}`;
    });
    tfGrid.appendChild(row);
  });

  quizContainer.appendChild(node);
}

function submitQuiz() {
  if (!rendered.length) {
    return;
  }

  submitted = true;
  let total = 0;
  let correct = 0;

  rendered.forEach((q) => {
    if (q.type === "mcq") {
      total += 1;
      const card = quizContainer.querySelector(
        `[data-type="mcq"][data-uid="${q.uid}"]`,
      );
      const feedback = card.querySelector(".feedback");
      const selected =
        card.querySelector(`input[name="mcq-${q.uid}"]:checked`)?.value || "";
      const answer = MCQ_ANSWERS[q.number];

      const ok = selected === answer;
      if (ok) {
        correct += 1;
      }

      feedback.hidden = false;
      feedback.className = `feedback ${ok ? "good" : "bad"}`;
      feedback.innerHTML = `
        <div>${
          ok
            ? `Đúng. Đáp án: ${answer}.`
            : `Sai. Bạn chọn: ${selected || "(chưa chọn)"}. Đáp án đúng: ${answer}.`
        }</div>
        <div class="explain-title">Giải thích:</div>
        <div class="explain-text">${escapeHtml(buildMcqExplanation(q, answer))}</div>
      `;

      card.querySelectorAll(".option-row").forEach((row) => {
        const value = row.querySelector("input").value;
        row.classList.remove("correct", "wrong");
        if (value === answer) {
          row.classList.add("correct");
        } else if (value === selected) {
          row.classList.add("wrong");
        }
      });
    } else {
      const card = quizContainer.querySelector(
        `[data-type="tf"][data-uid="${q.uid}"]`,
      );
      const feedback = card.querySelector(".feedback");
      const answerSet = TF_ANSWERS[q.number];

      let thisCorrect = 0;
      Object.keys(q.statements).forEach((key) => {
        total += 1;
        const selected =
          card.querySelector(`input[name="tf-${q.uid}-${key}"]:checked`)
            ?.value || "";
        const answer = answerSet[key];
        const row = card
          .querySelector(`input[name="tf-${q.uid}-${key}"]`)
          ?.closest(".tf-row");

        if (selected === answer) {
          correct += 1;
          thisCorrect += 1;
          row?.classList.add("correct");
          row?.classList.remove("wrong");
        } else {
          row?.classList.add("wrong");
          row?.classList.remove("correct");
        }
      });

      feedback.hidden = false;
      feedback.className = thisCorrect === 4 ? "feedback good" : "feedback bad";
      feedback.innerHTML = `
        <div>Đúng ${thisCorrect}/4 ý. Đáp án: a-${answerSet.a}, b-${answerSet.b}, c-${answerSet.c}, d-${answerSet.d}.</div>
        <div class="explain-title">Giải thích từng ý:</div>
        <ul class="explain-list">
          ${buildTfExplanation(q, answerSet)}
        </ul>
      `;
    }
  });

  const percent = total ? ((correct / total) * 100).toFixed(1) : "0.0";
  summaryPanel.hidden = false;
  summaryText.textContent = `Bạn làm đúng ${correct}/${total} ý (${percent}%). Mẹo: phần II tính điểm theo từng ý a,b,c,d để luyện chi tiết hơn.`;
  updateProgress();
}

function updateProgress() {
  const total = countTotalSlots();
  const done = countAnsweredSlots();
  const pct = total ? Math.round((done / total) * 100) : 0;

  progressBar.style.width = `${pct}%`;
  if (!rendered.length) {
    progressLabel.textContent = "Chua co de";
    return;
  }

  progressLabel.textContent = submitted
    ? `Da nop bai: ${done}/${total} muc da chon.`
    : `Tien do: ${done}/${total} muc da chon.`;
}

function countTotalSlots() {
  let total = 0;
  rendered.forEach((q) => {
    total += q.type === "mcq" ? 1 : 4;
  });
  return total;
}

function countAnsweredSlots() {
  let done = 0;
  rendered.forEach((q) => {
    if (q.type === "mcq") {
      if (quizContainer.querySelector(`input[name="mcq-${q.uid}"]:checked`)) {
        done += 1;
      }
    } else {
      Object.keys(q.statements).forEach((key) => {
        if (
          quizContainer.querySelector(
            `input[name="tf-${q.uid}-${key}"]:checked`,
          )
        ) {
          done += 1;
        }
      });
    }
  });
  return done;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildMcqExplanation(q, answer) {
  const optionText = q.options?.[answer] || "";
  return `Phương án ${answer} phù hợp nhất vì nội dung "${optionText}" bám sát yêu cầu của câu hỏi và đúng trọng tâm kiến thức.`;
}

function buildTfExplanation(q, answerSet) {
  return Object.entries(q.statements)
    .map(([key, statement]) => {
      const verdict = answerSet[key] === "D" ? "Đúng" : "Sai";
      const reason =
        answerSet[key] === "D"
          ? "Nhận định này phù hợp với nguyên tắc hoặc kiến thức chuẩn trong chủ đề của câu."
          : "Nhận định này chứa thông tin chưa đúng hoặc trái với kiến thức chuẩn của chủ đề.";

      return `<li><strong>${key}) ${verdict}.</strong> ${escapeHtml(reason)} <span class="explain-statement">(${escapeHtml(statement)})</span></li>`;
    })
    .join("");
}

renderQuiz();
