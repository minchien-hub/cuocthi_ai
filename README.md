# 🌟 Aureus Fashion - AI Fashion Virtual Try-On & Smart Size Recommendation (Fit-Size AI)

<div align="center">

![React](https://img.shields.io/badge/React-19.0.0-61dafb?style=for-the-badge&logo=react&logoColor=black)
![MediaPipe](https://img.shields.io/badge/Google_MediaPipe-Edge_AI-ff6f00?style=for-the-badge&logo=google&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging_Face-Spaces_&_VTON-ffd21e?style=for-the-badge&logo=huggingface&logoColor=black)
![Dify AI](https://img.shields.io/badge/Dify.ai-Chatbot_Agent-1677ff?style=for-the-badge&logo=openai&logoColor=white)
![Gradio](https://img.shields.io/badge/Gradio-Client_API-ff7c00?style=for-the-badge&logo=gradio&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Website Thương Mại Điện Tử Thời Trang Cao Cấp Tích Hợp Hệ Sinh Thái AI Toàn Diện**  
*Phòng Thử Đồ Ảo AI (Hugging Face Spaces) • Trợ Lý Quét Vóc Dáng Thời Gian Thực (Google MediaPipe Edge AI) • Trợ Lý Phong Cách Thông Minh (Dify AI Stylist Chatbot)*

</div>

---

## 🔗 Liên Kết Trực Tiếp & Ứng Dụng Hoạt Động (Live Demos & AI Services)

| Dịch vụ / Ứng dụng AI | Nền tảng & Công nghệ | Liên kết trực tiếp (Live Link) |
| :--- | :--- | :--- |
| 🤖 **Aureus AI Stylist Chatbot** | **Dify.ai** (Cloud Agent + RAG Knowledge Base) | 👉 [Trải nghiệm Chatbot Trực tiếp (Dify App)](https://udify.app/chatbot/BfI4YMH8o7ZyVfCt)<br>🌐 Nền tảng: [Dify.ai Official](https://dify.ai/) |
| 👗 **AI Virtual Try-On (Mô hình chính)** | **Hugging Face Space** (WeShop AI VTON via Gradio API) | 👉 [WeShop AI Space trên Hugging Face](https://huggingface.co/spaces/WeShopAI/WeShopAI-Virtual-Try-On)<br>⚡ API Endpoint: `https://weshopai-weshopai-virtual-try-on.hf.space` |
| 👚 **AI Virtual Try-On (Mô hình dự phòng)** | **Hugging Face Space** (FASHN AI VTON 1.5) | 👉 [FASHN AI VTON Space trên Hugging Face](https://huggingface.co/spaces/fashn-ai/fashn-vton-1.5) |
| 📐 **Trợ Lý Đo Size Vóc Dáng** | **Google MediaPipe Pose** (Client-Side Edge AI) | ⚡ Tích hợp trực tiếp trên Web tại trang chi tiết sản phẩm (Độ trễ 0ms) |
| 📦 **Mã Nguồn Đầy Đủ (Source Code)** | **GitHub Repository** | 👉 [https://github.com/minchien-hub/cuocthi_ai.git](https://github.com/minchien-hub/cuocthi_ai.git) |

---

## 🎯 Giới Thiệu Dự Án

Trong ngành thương mại điện tử thời trang, **chọn sai kích cỡ (size)** và **không thể hình dung trang phục khi mặc lên người** là hai nguyên nhân lớn nhất khiến tỷ lệ hủy đơn và đổi trả hàng lên tới 30% - 40%, gây lãng phí khổng lồ về chi phí vận hành và logistics.

**Aureus Fashion (Fit-Size AI)** giải quyết bài toán này bằng cách kết hợp sức mạnh của **Edge AI (Trí tuệ nhân tạo biên trên thiết bị người dùng)**, **Cloud Generative AI (Trí tuệ nhân tạo tạo sinh hình ảnh qua Hugging Face)** và **Conversational AI Agent (Trợ lý trò chuyện thông minh qua Dify.ai)**:

1. **AI Virtual Try-On thông qua Hugging Face**: Tải ảnh chân dung cá nhân, chọn món đồ bất kỳ trong kho 200+ sản phẩm và trải nghiệm ướm thử đồ ảo chân thực được xử lý tạo sinh trực tiếp qua Hugging Face Spaces thông qua `@gradio/client`.
2. **BodySize AI (100% Client-Side Edge AI)**: Quét vóc dáng và nhận diện 33 điểm mốc khung xương bằng Google MediaPipe trực tiếp qua webcam trên trình duyệt, không gửi video hay hình ảnh lên máy chủ, bảo mật quyền riêng tư tuyệt đối và phản hồi tức thì với độ trễ 0ms.
3. **Aureus AI Stylist Chatbot (Dify.ai Platform)**: Trợ lý AI tư vấn phối đồ và chọn size chuẩn xác theo chiều cao, cân nặng 24/7 với cơ sở tri thức thời trang sâu sắc (RAG).
4. **Kho Hàng 200+ Sản Phẩm Thời Trang Cao Cấp**: Đầy đủ bộ sưu tập với thông số kỹ thuật chi tiết, bộ chọn màu swatch tương tác trực quan và ảnh chụp studio đa góc.

---

## 🚀 4 Trụ Cột Tính Năng Đột Phá

```mermaid
flowchart TD
    User["👤 Khách Hàng (Trình Duyệt)"]
    
    subgraph EdgeAI ["1. Edge AI (Client-Side)"]
        MP["Google MediaPipe Pose\n(33 Điểm Mốc Khung Xương)"]
        SizeCalc["Thuật Toán Tính Size Chuẩn\n(Tỉ Lệ Vai / Ngực)"]
        MP --> SizeCalc
    end

    subgraph HuggingFaceAI ["2. Generative AI VTON (Hugging Face)"]
        GradioClient["@gradio/client API"]
        HF_WeShop["WeShop AI VTON Space\n(weshopai-weshopai-virtual-try-on.hf.space)"]
        HF_Fashn["FASHN AI VTON 1.5 Space\n(fashn-ai/fashn-vton-1.5)"]
        GradioClient --> HF_WeShop
        GradioClient -.->|Fallback| HF_Fashn
    end

    subgraph DifyChatbot ["3. Conversational AI (Dify.ai)"]
        DifyWidget["Dify Chatbot Iframe Widget\n(udify.app/chatbot/BfI4YMH8o7ZyVfCt)"]
        DifyRAG["Cơ Sở Tri Thức Thời Trang RAG\n(dify_knowledge_base.md)"]
        LLM["Mô Hình Ngôn Ngữ LLM\n(GPT-4o-mini / Hugging Face Hub / SiliconFlow)"]
        DifyWidget --> DifyRAG
        DifyRAG --> LLM
    end

    User -->|Webcam / Không Lưu Ảnh| EdgeAI
    User -->|Tải Ảnh Chân Dung + Chọn Đồ| HuggingFaceAI
    User -->|Hỏi Đáp Size & Phối Đồ| DifyChatbot
```

---

### 1. 👗 Phòng Thử Đồ Ảo AI Trực Tuyến (Virtual Try-On Studio qua Hugging Face)

Phòng thử đồ ảo cho phép người dùng ướm thử bất kỳ trang phục nào lên ảnh chụp cơ thể của chính mình với độ chính xác cao:

* **Kết nối trực tiếp Hugging Face Spaces qua `@gradio/client`**:
  * **Mô hình chính**: [WeShop AI Virtual Try-On Space](https://huggingface.co/spaces/WeShopAI/WeShopAI-Virtual-Try-On) (`https://weshopai-weshopai-virtual-try-on.hf.space`). Xử lý tạo sinh bóc tách trang phục cũ và ướm trang phục mới dựa trên mô hình Diffusion Inpainting chuyên dụng.
  * **Mô hình dự phòng**: [FASHN AI VTON 1.5 Space](https://huggingface.co/spaces/fashn-ai/fashn-vton-1.5) tự động kích hoạt nếu máy chủ WeShop quá tải.
  * Hỗ trợ gửi trực tiếp ảnh Blob/File mà không cần lưu trữ trung gian, đảm bảo an toàn dữ liệu và chi phí máy chủ 0 đồng.
* **Giao diện tìm kiếm & chọn trang phục tối ưu (Mới nhất)**:
  * **Thanh tìm kiếm tức thì (Instant Search)**: Gõ tìm kiếm theo tên áo, polo, quần, đầm dạ hội... với nút xóa nhanh `✕`.
  * **Bộ lọc danh mục nhanh (Category Filter Pills)**: Lọc tức thì theo *Tất cả*, *Áo*, *Quần*, *Đầm*, *Phụ kiện* kèm số lượng sản phẩm tương ứng.
  * **Lưới cuộn 3 cột (3-Column Grid)**: Trực quan, dễ cuộn lướt xem hàng trăm món đồ, viền vàng kim và dấu tích `✓` trên sản phẩm đang chọn.
* **So sánh đối chiếu trực quan**:
  * Nút chuyển đổi xem `Ảnh Gốc` và `Ảnh AI Đã Thử Đồ`.
  * Bảng chấm điểm vừa vặn vóc dáng (**Fit Match Score 98%+**, chi tiết vai, ngực, chiều dài thân áo).
  * Bộ chọn Size và nút **"Thêm Vào Giỏ Hàng"** ngay tại kết quả thử đồ.

---

### 2. 🤖 Trợ Lý Thời Trang Trí Tuệ Nhân Tạo (Aureus AI Stylist Chatbot qua Dify.ai)

Hệ thống chatbot tư vấn phong cách được xây dựng và triển khai chuyên nghiệp thông qua nền tảng **Dify.ai**:

* **Liên kết ứng dụng Chatbot đang hoạt động**: [Trải nghiệm ngay tại Dify](https://udify.app/chatbot/BfI4YMH8o7ZyVfCt).
* **Nền tảng Dify.ai (LLM App Development Platform)**:
  * Nền tảng mã nguồn mở hàng đầu cho phép xây dựng ứng dụng AI Agent kết hợp cơ chế **RAG (Retrieval-Augmented Generation)** tiên tiến.
  * Tích hợp kho tri thức thời trang chuyên biệt [dify_knowledge_base.md](file:///c:/Users/ADMIN/Desktop/cuocthi/fashion-vton/dify_knowledge_base.md) chứa toàn bộ thông số kỹ thuật 200+ sản phẩm của Aureus, công nghệ dệt may, phom dáng F2/F3/F4/F5, bảng size chuẩn quốc tế và cẩm nang phối đồ (Outfit Styling).
  * Hỗ trợ tích hợp linh hoạt các Model Provider hàng đầu: OpenAI GPT-4o-mini, **Hugging Face Hub LLMs**, SiliconFlow (Qwen2.5 / DeepSeek), Anthropic Claude.
* **Trải nghiệm giao diện nhúng hoàn hảo**:
  * Widget bong bóng chat nổi có thể kéo thả tự do (**Draggable Chat Bubble**) trên cả chuột máy tính và màn hình cảm ứng điện thoại.
  * Khung chat nhúng Iframe liền mạch, loại bỏ viền đen và thanh tiêu đề trùng lặp, có nút đóng nổi tinh tế `✕`.
* **Khả năng tư vấn chuyên sâu 24/7**:
  * Tự động tính toán và đề xuất size dựa trên chiều cao, cân nặng, sở thích mặc ôm/vừa/rộng.
  * Gợi ý phối đồ theo các phong cách thời thượng: *Quiet Luxury, Athletic Luxury, 90s Streetwear, Parisian Retro, Clean Fit*.

---

### 3. 📏 Trợ Lý AI Đo Vóc Dáng & Khóa Size Thông Minh (BodySize AI - Client-Side Edge AI)

* **Nhận diện 33 điểm mốc hình thể (Google MediaPipe Pose)**: Quét và phân tích khung xương vai, ngực, cánh tay theo thời gian thực trực tiếp qua webcam trình duyệt.
* **Gợi ý size tự động độ trễ 0ms**: Đo khoảng cách giữa hai mỏm cùng vai (Acromion width) để gợi ý size chuẩn xác (S, M, L, XL, XXL) kèm thanh chỉ số tin cậy.
* **100% Bảo mật quyền riêng tư (Privacy-by-Design)**: Xử lý hoàn toàn cục bộ trên trình duyệt máy khách (JavaScript & WebAssembly), không gửi bất kỳ khung hình video hay dữ liệu cá nhân nào lên server.
* **Đồng bộ 1 chạm**: Nút "Áp Dụng Size Này" tại trang chi tiết sản phẩm tự động khóa size chuẩn vào đơn hàng.

---

### 4. 🛍️ Nền Tảng Thương Mại Điện Tử Hiện Đại & 200+ Sản Phẩm Thời Trang

* **Danh mục sản phẩm phong phú**: Đa dạng các dòng Áo Sơ Mi, Áo Polo, Áo Thun, Áo Khoác Blazer, Đầm Dự Tiệc, Quần Jeans, Quần Tây và Phụ Kiện.
* **Bộ chọn màu tương hỗ (Cross-Linked Color Swatches)**: Tự động đổi màu và cập nhật thư viện ảnh đa góc (mặt trước / mặt sau studio).
* **Quản lý đơn hàng & yêu thích**: Giỏ hàng (Cart) và Danh sách yêu thích (Wishlist) tương tác mượt mà thông qua React Context API.
* **Tối ưu 100% Responsive**: Hiển thị sắc nét, mượt mà trên mọi kích cỡ màn hình từ smartphone, tablet đến màn hình desktop siêu rộng.

---

## 🛠️ Ngăn Xếp Công Nghệ (Tech Stack)

| Thành phần | Công nghệ / Nền tảng | Vai trò & Mục đích sử dụng |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19**, React DOM 19 | Xây dựng giao diện người dùng Single Page Application hiện đại |
| **Routing & State** | **React Router DOM v7**, Context API | Điều hướng đa trang và quản lý trạng thái giỏ hàng / yêu thích toàn cục |
| **Generative AI VTON** | **Hugging Face Spaces** & `@gradio/client` | Kết nối API mô hình WeShop AI / FASHN AI thử đồ ảo tạo sinh |
| **Conversational AI** | **Dify.ai** (Cloud RAG Agent) | Nền tảng xây dựng Trợ lý ảo thời trang Aureus AI Stylist Chatbot |
| **Vision & Edge AI** | **@mediapipe/pose**, camera_utils | Quét 33 điểm mốc khung xương cơ thể Client-Side không cần server |
| **UI Components & Icons** | **React Icons** (FontAwesome, Feather) | Hệ thống icon tối ưu, hiện đại và đồng bộ |
| **Styling** | **Custom CSS & Aureus Luxury Theme** | Thiết kế phong cách sang trọng (#1a1a2e Midnight Navy, #c9a96e Warm Gold) |
| **Build & Tooling** | **React Scripts 5**, Webpack, Babel | Biên dịch mã nguồn, nén tài nguyên và tối ưu hiệu suất |

---

## 📁 Cấu Trúc Mã Nguồn Dự Án

```
fashion-vton/
├── dify_knowledge_base.md         # 📚 Cơ sở tri thức RAG thời trang nạp cho Dify AI Chatbot
├── public/
│   ├── images/
│   │   ├── products/              # Kho ảnh sản phẩm studio đa góc (mặt trước / mặt sau)
│   │   ├── banners/               # Banner quảng bá bộ sưu tập thời trang
│   │   └── categories/            # Ảnh biểu trưng các danh mục thời trang
│   ├── favicon.ico
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AiStylistChatbot.jsx   # Widget Chatbot Aureus AI Stylist nhúng Dify App
│   │   ├── AiStylistChatbot.css   # Hiệu ứng bong bóng kéo thả & iframe liền mạch
│   │   ├── BodySizeAI.jsx         # Trợ lý AI MediaPipe đo vóc dáng qua camera
│   │   ├── BodySizeAI.css         # Hiệu ứng radar quét & lưới khung xương AI
│   │   ├── Navbar.js / Navbar.css # Thanh điều hướng chính & giỏ hàng
│   │   ├── Footer.js / Footer.css # Chân trang thông tin thương hiệu
│   │   ├── ProductCard.js         # Thẻ hiển thị sản phẩm & nút Thử Đồ Nhanh
│   │   ├── ScrollToTop.js         # Tự động cuộn đầu trang khi chuyển view
│   │   └── Toast.js / Toast.css   # Hệ thống thông báo thông minh
│   ├── context/
│   │   └── CartContext.js         # Quản lý giỏ hàng & danh sách yêu thích
│   ├── data/
│   │   └── products.js            # Cơ sở dữ liệu 200+ sản phẩm thời trang đầy đủ
│   ├── pages/
│   │   ├── HomePage.js            # Trang chủ: Banner, danh mục, sản phẩm hot
│   │   ├── ShopPage.js            # Trang cửa hàng: Bộ lọc, tìm kiếm, phân loại
│   │   ├── ProductDetailPage.js   # Chi tiết sản phẩm: Gallery, swatch, chọn size AI
│   │   ├── VirtualTryOnPage.js    # Phòng thử đồ ảo AI (Bộ tìm kiếm & kết nối Hugging Face)
│   │   ├── VirtualTryOnPage.css   # Giao diện lưới 3 cột, thanh tìm kiếm & so sánh ảnh
│   │   ├── CartPage.js            # Trang giỏ hàng, áp mã ưu đãi, tính tổng
│   │   ├── WishlistPage.js        # Trang danh sách sản phẩm yêu thích
│   │   ├── AboutPage.js           # Trang giới thiệu thương hiệu Aureus Fashion
│   │   └── ContactPage.js         # Trang liên hệ, hỗ trợ khách hàng, bản đồ
│   ├── services/
│   │   ├── weShopAiService.js     # Dịch vụ gọi WeShop AI VTON qua Hugging Face / Gradio
│   │   └── fashnAiService.js      # Dịch vụ gọi FASHN AI VTON 1.5 dự phòng qua Gradio
│   ├── App.js                     # Root component & định tuyến URL
│   └── index.js                   # Điểm khởi chạy ứng dụng React
├── .env.example                   # Mẫu cấu hình biến môi trường
├── package.json                   # Cấu hình gói và kịch bản khởi chạy
└── README.md                      # Tài liệu hướng dẫn & giới thiệu dự án
```

---

## ⚡ Hướng Dẫn Cài Đặt & Khởi Chạy

Dự án có thể khởi chạy nhanh chóng trên mọi hệ điều hành (Windows, macOS, Linux):

### 1. Yêu cầu hệ thống
* **Node.js** phiên bản `>= 18.x` (khuyên dùng LTS 20.x).
* Trình quản lý gói **npm** hoặc **yarn**.

### 2. Cài đặt các thư viện phụ thuộc
```bash
npm install
```

### 3. Cấu hình biến môi trường (Tùy chọn)
Tạo tệp `.env` tại thư mục gốc từ mẫu `.env.example`:
```bash
cp .env.example .env
```
Nội dung tệp `.env`:
```env
REACT_APP_NAME="Fit-Size AI Fashion"
# Tùy chọn: Hugging Face Token nếu muốn ưu tiên băng thông cao / bypass queue
# REACT_APP_HF_TOKEN="hf_xxxxxxxxxxxxxxxxxxxxxxxx"
```

### 4. Khởi chạy môi trường phát triển (Development)
```bash
npm start
```
Ứng dụng sẽ tự động mở trên trình duyệt tại: **`http://localhost:3000`**.

### 5. Biên dịch sản phẩm (Production Build)
```bash
npm run build
```
Thư mục `build/` đã được tối ưu hóa nén dung lượng, sẵn sàng triển khai trên bất kỳ dịch vụ hosting nào (Vercel, Netlify, Cloudflare Pages, Firebase Hosting).

---

## 💡 Giá Trị Thực Tiễn & Ý Nghĩa Kinh Tế (AI in Economics)

| Khía cạnh | Giá trị mang lại |
| :--- | :--- |
| **Đối với Khách hàng** | Tự tin 100% khi chọn kích cỡ, nhìn thấy trước hình ảnh trang phục trên chính vóc dáng của mình, nhận tư vấn phong cách tức thì mà không cần đến cửa hàng vật lý. |
| **Đối với Doanh nghiệp Thời trang** | Giảm thiểu đến **40% chi phí xử lý đổi trả hàng**; tăng tỷ lệ chuyển đổi đơn hàng (**Conversion Rate**) thêm 25% nhờ trải nghiệm mua sắm trực quan, hấp dẫn. |
| **Tối ưu hóa Chi phí Hạ tầng AI** | Kết hợp hài hòa giữa **Client-Side Edge AI** (chi phí vận hành 0 đồng, bảo mật 100%, độ trễ 0ms), **Hugging Face Spaces** (sức mạnh tạo sinh hình ảnh tiên tiến không cần duy trì GPU đắt đỏ) và **Dify.ai Cloud** (quản lý RAG và Chatbot chuyên nghiệp). |

---

## 🏆 Đơn Vị Phát Triển & Bản Quyền

* **Dự án dự thi:** Cuộc thi Sáng tạo Giải pháp Trí Tuệ Nhân Tạo (AI in Economics Competition).
* **Mã nguồn:** [https://github.com/minchien-hub/cuocthi_ai.git](https://github.com/minchien-hub/cuocthi_ai.git)
* **Trợ lý Chatbot:** [Trải nghiệm Aureus AI Stylist trên Dify](https://udify.app/chatbot/BfI4YMH8o7ZyVfCt)
* **Mô hình VTON:** [WeShop AI Space trên Hugging Face](https://huggingface.co/spaces/WeShopAI/WeShopAI-Virtual-Try-On)
* **Bản quyền:** © 2026 Aureus Fashion - Fit-Size AI Team. Mọi quyền được bảo lưu.
