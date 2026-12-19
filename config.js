/*
  CẤU HÌNH SỰ KIỆN VÀ FIREBASE
  1) Sửa ngày theo dạng YYYY-MM-DDTHH:MM:SS+07:00
  2) Sửa địa điểm và địa chỉ bản đồ.
  3) Firebase: tạo project tại https://console.firebase.google.com/
     bật Firestore Database, tạo ứng dụng Web và dán firebaseConfig bên dưới.
  Không đưa thông tin bí mật hoặc dữ liệu riêng tư vào file này.
*/
window.SITE_CONFIG = {
  eventDate: "2027-05-15T08:00:00+07:00",
  eventDateText: "08:00 · 15/05/2027",
  eventPlace: "Địa điểm chụp kỷ yếu",
  mapQuery: "Trường THPT chuyên Nguyễn Trãi, Hải Dương, Việt Nam",
  organizer: "Tập thể lớp 12",
  firebaseConfig: null
  /*
  Ví dụ cấu hình Firebase (thay bằng thông tin project của bạn):
  firebaseConfig: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  }
  */
};

/*
  DANH SÁCH KHÁCH MỜI
  Khóa là tên không dấu, viết thường.
  Thêm người mới bằng cách sao chép một khối guest.
  Ảnh phải được upload đúng đường dẫn trong image/gallery.
*/
window.GUESTS = {
  "nguyen vu kim ngan": {
    name: "Nguyễn Vũ Kim Ngân",
    className: "Lớp 12 Toán 2 · Trường THPT chuyên Nguyễn Trãi",
    subtitle: "Buổi chụp ảnh kỷ yếu",
    image: "images/an.jpg",
    gallery: [
      {src:"images/an.jpg", caption:"Một ngày đáng nhớ"},
      {src:"images/an-2.jpg", caption:"Những người bạn"},
      {src:"images/an-3.jpg", caption:"Thanh xuân của chúng ta"}
    ],
    message: "An thân mến!\\n\\nMời bạn đến tham dự buổi chụp ảnh kỷ yếu cùng chúng mình. Sự có mặt của bạn sẽ làm ngày đặc biệt này ý nghĩa hơn rất nhiều!",
    personalNote: "Cảm ơn An đã là một phần trong những năm tháng học trò. Mong rằng chúng ta sẽ luôn nhớ về nhau bằng những kỷ niệm đẹp.",
    signature: "Thân gửi, Tập thể lớp 12"
  },
  "tran thi binh": {
    name: "Trần Thị Bình",
    className: "Lớp 12 Anh 1",
    subtitle: "Một lời mời đặc biệt dành cho Bình",
    image: "images/binh.jpg",
    gallery: [
      {src:"images/binh.jpg", caption:"Khoảnh khắc của Bình"},
      {src:"images/binh-2.jpg", caption:"Bạn bè và thanh xuân"}
    ],
    message: "Bình thân mến!\\n\\nMình trân trọng mời bạn đến tham dự buổi chụp ảnh kỷ yếu. Cùng nhau lưu giữ những khoảnh khắc đẹp của tuổi học trò nhé!",
    personalNote: "Chúc Bình luôn vui vẻ, tự tin và mang theo thật nhiều kỷ niệm đẹp trên chặng đường phía trước.",
    signature: "Thân thương, Tập thể lớp"
  },
  "le van chi": {
    name: "Lê Văn Chi",
    className: "Lớp 12 Toán 2",
    subtitle: "Bạn là một phần của thanh xuân",
    image: "images/chi.jpg",
    gallery: [
      {src:"images/chi.jpg", caption:"Ngày chúng ta bên nhau"},
      {src:"images/chi-2.jpg", caption:"Kỷ niệm không quên"}
    ],
    message: "Chi thân mến!\\n\\nMột chặng đường học trò sắp khép lại. Hãy cùng chúng mình lưu lại những khoảnh khắc đáng nhớ này nhé!",
    personalNote: "Cảm ơn Chi vì những tiếng cười và kỷ niệm đã góp vào thanh xuân của cả lớp.",
    signature: "Hẹn gặp bạn, Tập thể lớp"
  }
};
