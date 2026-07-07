import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  private readonly knowledgeBase = {
    companyName: 'Công ty TNHH Công nghệ và Thương mại UNITAS Việt Nam',
    mst: '0314224339',
    established: '2017',
    hotline: '0939 586 168',
    website: 'https://unitas.vn',
    locations: {
      hcm: 'Trụ sở chính: 97-99-101 Nguyễn Công Trứ, Phường Nguyễn Thái Bình, Quận 1, TP. Hồ Chí Minh.',
      hanoi: 'Văn phòng chi nhánh: Tầng 5, Số 17, Ngõ 167 Tây Sơn, Phường Kim Liên, Quận Đống Đa, TP. Hà Nội.',
    },
    partners: [
      'Commvault', 'ExaGrid', 'Verge.IO (VergeOS)', 'DDN', 'Tintri', 'Nexsan', 'Kela', 'Ultra Red', 'Sling', 'Safous', 'F-Secure', 'MinIO', 'ThreatDown', 'Quokka', 'Cyabra'
    ],
  };

  public handleChat(message: string): { reply: string } {
    if (!message) {
      return { reply: 'Chào bạn! Tôi có thể giúp gì cho bạn hôm nay?' };
    }

    const text = this.normalizeText(message);

    // GREETINGS
    if (this.containsAny(text, ['chao', 'hello', 'hi', 'xin chao', 'chao ban', 'bat dau'])) {
      return {
        reply: `Xin chào! Tôi là Trợ lý AI của UNITAS Việt Nam. 🤖\n\nTôi có thể giải đáp chi tiết thông tin về:\n` +
          `1. Giải pháp bảo vệ dữ liệu **Commvault**.\n` +
          `2. Lưu trữ sao lưu phân tầng **ExaGrid** chống Ransomware.\n` +
          `3. Hệ siêu hội tụ **VergeOS** thay thế VMware tiết kiệm chi phí.\n` +
          `4. Các giải pháp bảo mật chuyên sâu: **Safous (ZTNA)**, **ThreatDown**, **Cyabra**, **F-Secure**, **Quokka**...\n` +
          `5. Thiết bị lưu trữ hiệu năng cao: **DDN (cho AI)**, **Tintri**, **MinIO**, **Nexsan**...\n` +
          `6. Liên hệ, địa chỉ văn phòng, tuyển dụng hoặc đăng ký làm đối tác.\n\n` +
          `Bạn muốn tìm hiểu thông tin nào ạ?`
      };
    }

    // EXAGRID / BACKUP / RETENTION / RTL
    if (this.containsAny(text, ['exagrid', 'backup', 'tiered', 'landing zone', 'rtl', 'khoa bat bien', 'immutability', 'luu tru sao luu'])) {
      return {
        reply: `**Giải pháp ExaGrid Tiered Backup Storage** là thiết bị lưu trữ sao lưu phân tầng hàng đầu thế giới được phân phối chính hãng bởi UNITAS Việt Nam:\n\n` +
          `• **Vùng hạ cánh (Landing Zone)**: Ghi và đọc dữ liệu thô trực tiếp siêu tốc, cho phép boot chạy máy ảo lập tức mà không tốn tài nguyên giải nén.\n` +
          `• **Khóa Retention Time-Lock (RTL)**: Tạo phân tầng Repository không hướng mạng (Non-network-facing) lưu trữ các bản sao lưu bất biến (immutability) với độ trễ xóa thời gian trì hoãn. Giúp chống lại hacker có quyền Admin phá hoại dữ liệu.\n` +
          `• **Kiến trúc Scale-Out**: Dễ dàng mở rộng dung lượng theo hàng dọc mà không bị suy giảm hiệu năng phần cứng.\n\n` +
          `Bạn có muốn đăng ký PoC (kiểm thử) cho giải pháp ExaGrid này không? Bạn có thể gửi form liên hệ phía trên để kỹ sư của UNITAS liên hệ lại nhé.`
      };
    }

    // COMMVAULT / HYBRID RESILIENCE / CLEANROOM
    if (this.containsAny(text, ['commvault', 'resilience', 'cleanroom', 'phong sach', 'sao luu', 'phuc hoi data', 'khoi phuc'])) {
      return {
        reply: `**Giải pháp Commvault Cloud Unity** cung cấp nền tảng quản trị và phục hồi dữ liệu đám mây lai (Hybrid Cloud Resilience) toàn diện chống Ransomware:\n\n` +
          `• **Cleanroom Recovery**: Phục hồi hệ thống tự động vào một phòng sạch an toàn và cách ly trên cloud để dò tìm điểm sạch hoàn toàn không chứa virus/mã độc.\n` +
          `• **Quản trị tập trung**: Quản lý toàn bộ dữ liệu trên Cloud, SaaS (Office 365, Salesforce...) và hạ tầng On-premise trên một màn hình duy nhất.\n` +
          `• **AI Metallic**: Tích hợp cơ chế phát hiện bất thường và cảnh báo sớm các luồng mã hóa tệp tin đáng ngờ.\n\n` +
          `Nếu bạn quan tâm tới Commvault, hãy để lại thông tin trong Form đăng ký hoặc gọi Hotline ${this.knowledgeBase.hotline} để nhận tư vấn PoC chuyên sâu.`
      };
    }

    // VERGEOS / VERGEIO / HCI / VMWARE / ESXI / AO HOA
    if (this.containsAny(text, ['verge', 'verge.io', 'vergeos', 'ao hoa', 'vmware', 'esxi', 'hci', 'sieu hoi tu'])) {
      return {
        reply: `**Hệ siêu hội tụ VergeOS (Verge.IO)** là giải pháp thay thế VMware ESXi xuất sắc nhất hiện nay được UNITAS phân phối:\n\n` +
          `• **Tối ưu chi phí cực lớn**: Gộp ảo hóa Hypervisor, SAN Storage và SD-Network vào duy nhất 1 codebase chạy Bare-metal, giúp tiết kiệm tới 40-50% chi phí bản quyền so với VMware.\n` +
          `• **Độ trễ bằng 0**: Kiến trúc lưu trữ ảo hóa tối ưu tận dụng tối đa RAM và NVMe cho hiệu năng cực cao.\n` +
          `• **Tích hợp Disaster Recovery**: Sao chép và dự phòng khôi phục nóng thảm họa tích hợp sẵn mà không cần mua thêm phần mềm bên thứ 3.\n\n` +
          `UNITAS hỗ trợ kiểm thử PoC VergeOS miễn phí cho các doanh nghiệp đang tìm kiếm giải pháp chuyển đổi thay thế VMware.`
      };
    }

    // SAFOUS / ZTNA / ZERO TRUST / VPN
    if (this.containsAny(text, ['safous', 'ztna', 'zero trust', 'vpn'])) {
      return {
        reply: `**Safous** cung cấp giải pháp truy cập mạng không tin cậy (Zero Trust Network Access - ZTNA) bảo mật tối tân thay thế VPN truyền thống:\n\n` +
          `• **Bảo mật truy cập từ xa**: Chỉ cấp quyền truy cập tối thiểu (least privilege) cho nhân viên và bên thứ ba theo ngữ cảnh.\n` +
          `• **Ẩn hạ tầng**: Ẩn hoàn toàn các cổng kết nối ứng dụng nội bộ khỏi mạng internet công cộng để hacker không thể quét quét tìm lỗi.\n` +
          `• **Giám sát hoạt động**: Ghi chép và kiểm toán toàn bộ phiên làm việc của người dùng trong thời gian thực.`
      };
    }

    // THREATDOWN / MALWAREBYTES / EDR / MDR
    if (this.containsAny(text, ['threatdown', 'malwarebytes', 'edr', 'mdr', 'diet virus'])) {
      return {
        reply: `**ThreatDown (bởi Malwarebytes)** mang lại nền tảng bảo vệ điểm cuối (Endpoint Protection) tích hợp tối ưu cho doanh nghiệp:\n\n` +
          `• **EDR & MDR**: Giám sát, phát hiện và phản ứng tự động trước các hành vi tấn công mã độc, ransomware ngay tại thiết bị đầu cuối.\n` +
          `• **Quản lý lỗ hổng (Vulnerability Assessment)**: Quét rà lỗ hổng phần cứng và phần mềm hệ thống để vá lỗi kịp thời.\n` +
          `• **Triệt tiêu mã độc**: Công nghệ độc quyền dọn dẹp triệt để dấu vết mã độc mà các trình diệt virus thông thường bỏ sót.`
      };
    }

    // CYABRA / TIN GIA / FACT CHECK / DISINFORMATION
    if (this.containsAny(text, ['cyabra', 'tin gia', 'disinformation', 'truyen thong', 'fake news'])) {
      return {
        reply: `**Cyabra** là nền tảng AI phân tích thông tin truyền thông mạng xã hội hàng đầu thế giới:\n\n` +
          `• **Phát hiện bot và tin giả**: Nhận diện các tài khoản ảo, chiến dịch điều hướng dư luận xã hội và lan truyền thông tin sai lệch.\n` +
          `• **Bảo vệ thương hiệu**: Cảnh báo sớm các cuộc tấn công bôi nhọ danh tiếng doanh nghiệp trên không gian mạng.\n` +
          `• **Báo cáo trực quan**: Cung cấp phân tích chi tiết về mức độ ảnh hưởng và nguồn gốc của các chiến dịch tin giả.`
      };
    }

    // OTHER SECURITY: F-SECURE / QUOKKA / SLING / KELA / ULTRA RED
    if (this.containsAny(text, ['f-secure', 'fsecure', 'quokka', 'app di dong', 'sling', 'supply chain', 'chuoi cung ung', 'kela', 'ultra red'])) {
      return {
        reply: `UNITAS phân phối đa dạng các giải pháp bảo mật cao cấp khác:\n\n` +
          `• **F-Secure**: Bảo mật điểm cuối, bảo vệ máy chủ và hòm thư đám mây doanh nghiệp.\n` +
          `• **Quokka (Kryptowire)**: Đánh giá an ninh ứng dụng di động (Mobile App Security Testing) chuyên sâu.\n` +
          `• **Sling**: Đánh giá và quản trị rủi ro an ninh mạng của chuỗi cung ứng (Supply Chain Risk Management).\n` +
          `• **Ultra Red & Kela**: Quản lý bề mặt tấn công (EASM) và tình báo an ninh mạng (Cyber Threat Intelligence).`
      };
    }

    // DDN / AI STORAGE / HIGH PERFORMANCE / HPC / SIEU MAY TINH
    if (this.containsAny(text, ['ddn', 'datadirect', 'ai storage', 'hpc', 'sieu may tinh', 'hieu nang cao'])) {
      return {
        reply: `**DDN (DataDirect Networks)** là giải pháp lưu trữ dữ liệu hiệu năng cao hàng đầu thế giới chuyên dụng cho AI, Deep Learning và Siêu máy tính (HPC):\n\n` +
          `• **Hiệu năng cực đại**: Băng thông lên tới hàng TB/s giúp cung cấp dữ liệu tức thì cho hệ thống GPU NVIDIA nhằm tối ưu hóa thời gian train mô hình AI.\n` +
          `• **Kiến trúc tối ưu**: Tích hợp hoàn hảo với các siêu máy tính AI thế hệ mới nhất của doanh nghiệp và viện nghiên cứu.`
      };
    }

    // MINIO / OBJECT STORAGE / S3
    if (this.containsAny(text, ['minio', 'object storage', 's3 compatibility', 'luu tru doi tuong'])) {
      return {
        reply: `**MinIO** là hệ thống lưu trữ đối tượng (Object Storage) mã nguồn mở đạt hiệu năng cao nhất hiện nay, tương thích 100% chuẩn AWS S3:\n\n` +
          `• **Cloud Native**: Thiết kế tối ưu chạy trên môi trường Kubernetes để phục vụ các ứng dụng hiện đại.\n` +
          `• **Tốc độ đọc ghi vượt trội**: Thích hợp làm kho lưu trữ dữ liệu lớn (Data Lake), backup dữ liệu hoặc hạ tầng lưu trữ cho AI.`
      };
    }

    // TINTRI / NEXSAN
    if (this.containsAny(text, ['tintri', 'nexsan', 'vm-store'])) {
      return {
        reply: `UNITAS cung cấp các dòng lưu trữ chuyên dụng của Tintri và Nexsan:\n\n` +
          `• **Tintri (VM-store)**: Hệ thống lưu trữ thông minh tự động tối ưu hóa tài nguyên cho từng máy ảo (Virtual Machine) độc lập mà không cần phân chia LUN hay Volume phức tạp.\n` +
          `• **Nexsan**: Thiết bị SAN/NAS storage doanh nghiệp siêu bền bỉ, tiết kiệm điện năng và tối ưu chi phí lưu kho dài hạn.`
      };
    }

    // COMPANY INFO & VISION / UNITAS LA GI
    if (this.containsAny(text, ['unitas la gi', 'gioi thieu', 'tam nhin', 'su menh', 'cong ty nao'])) {
      return {
        reply: `**Công ty TNHH Công nghệ và Thương mại UNITAS Việt Nam** (thành lập năm 2017) là Nhà phân phối giá trị gia tăng (Value-Added Distributor - VAD) hàng đầu tại Việt Nam.\n\n` +
          `• **Sứ mệnh**: Mang các công nghệ đột phá, tiên tiến nhất thế giới về bảo mật, ảo hóa và lưu trữ phục vụ doanh nghiệp Việt Nam.\n` +
          `• **Giá trị gia tăng**: Không chỉ bán bản quyền, UNITAS cung cấp dịch vụ kỹ thuật chuyên nghiệp bao gồm tư vấn thiết kế giải pháp, triển khai lắp đặt tại chỗ, đào tạo chuyển giao công nghệ và hỗ trợ kỹ thuật 24/7.`
      };
    }

    // SUPPORT / BAO HANH / KY THUAT / SLA
    if (this.containsAny(text, ['bao hanh', 'ho tro', 'support', 'ky thuat', '24/7', 'khac phuc su co'])) {
      return {
        reply: `UNITAS cam kết hỗ trợ kỹ thuật tiêu chuẩn quốc tế cho các giải pháp phân phối:\n\n` +
          `• **Hỗ trợ 24/7/365**: Đội ngũ kỹ sư hệ thống đạt chứng chỉ cao nhất của hãng sẵn sàng trực tuyến và xử lý tại chỗ khi có sự cố khẩn cấp.\n` +
          `• **Chính sách bảo hành**: Bảo hành chính hãng cho các thiết bị phần cứng ExaGrid, DDN, Tintri, Nexsan tại Việt Nam.\n` +
          `• Bạn có thể gửi yêu cầu hỗ trợ qua Hotline **${this.knowledgeBase.hotline}** hoặc gửi form để đặt lịch hẹn kỹ sư.`
      };
    }

    // PARTNER / RESELLER / SI / DAILY
    if (this.containsAny(text, ['doi tac', 'reseller', 'si', 'lam dai ly', 'chinh sach doi tac', 'si/reseller'])) {
      return {
        reply: `UNITAS luôn mở rộng hợp tác cùng các đơn vị Tích hợp hệ thống (SI), Đại lý kinh doanh (Reseller) và nhà cung cấp dịch vụ (MSP/MSSP):\n\n` +
          `• **Chính sách hỗ trợ đại lý**: Bảo vệ cơ hội dự án (Deal Registration), hỗ trợ kỹ thuật làm hồ sơ thầu, cung cấp thiết bị demo PoC miễn phí.\n` +
          `• **Đào tạo đại lý**: Phối hợp cùng Robusta tổ chức đào tạo và thi chứng chỉ kỹ thuật chính hãng.\n` +
          `• Bạn hãy gửi thông tin đăng ký đối tác qua Form liên hệ của trang web này để bộ phận phát triển đại lý liên hệ lại.`
      };
    }

    // RECRUITING / TYEN DUNG / VIEC LAM / CAREER
    if (this.containsAny(text, ['tuyen dung', 'tim viec', 'job', 'career', 'tuyen ky su', 'lam viec'])) {
      return {
        reply: `UNITAS Việt Nam luôn chào đón các tài năng công nghệ tham gia đội ngũ! Chúng tôi thường xuyên tuyển dụng các vị trí:\n\n` +
          `1. **Kỹ sư hệ thống (System Engineer / Presales)**: Chuyên môn về Backup (Commvault), ảo hóa (VMware/VergeOS) hoặc bảo mật mạng.\n` +
          `2. **Chuyên viên kinh doanh (Account Manager / Channel Sales)**: Phát triển mạng lưới khách hàng doanh nghiệp và đối tác đại lý.\n` +
          `• **Quyền lợi**: Môi trường làm việc năng động, đào tạo cấp chứng chỉ quốc tế, lương thưởng cạnh tranh.\n` +
          `• Hãy gửi CV của bạn về email liên hệ trên website unitas.vn hoặc gọi điện cho hotline nhân sự để ứng tuyển.`
      };
    }

    // ROBUSTA / DAO TAO / HOC
    if (this.containsAny(text, ['robusta', 'dao tao', 'hoc', 'chung chi', 'khoa hoc', 'training'])) {
      return {
        reply: `**Robusta** là học viện đào tạo công nghệ thông tin thành viên thuộc UNITAS Việt Nam:\n\n` +
          `• Chuyên cung cấp các khóa đào tạo và cấp chứng chỉ quốc tế chính hãng của VMware, Microsoft, AWS, Cisco, Commvault...\n` +
          `• Giảng viên chuyên nghiệp, sở hữu phòng lab hiện đại đạt chuẩn quốc tế.\n` +
          `• Link liên kết: https://robusta.vn`
      };
    }

    // CONTACT / LIEN HE / HOTLINE
    if (this.containsAny(text, ['lien he', 'hotline', 'sdt', 'so dien thoai', 'phone', 'email', 'tu van', 'tu van vien'])) {
      return {
        reply: `Bạn có thể liên hệ trực tiếp với bộ phận hỗ trợ của UNITAS Việt Nam qua:\n` +
          `• **Hotline**: **${this.knowledgeBase.hotline}** (Hỗ trợ 24/7)\n` +
          `• **Website**: [unitas.vn](${this.knowledgeBase.website})\n` +
          `• Hoặc bạn có thể điền thông tin vào **Khung Liên Hệ** ở góc trang web này để chuyên viên kỹ thuật gọi điện hỗ trợ trong vòng 15 phút.`
      };
    }

    // MST / DIA CHI / VAN PHONG / O DAU / TRU SO / CHI NHANH
    if (this.containsAny(text, ['mst', 'ma so thue', 'dia chi', 'van phong', 'o dau', 'tru so', 'chi nhanh', 'hanoi', 'ha noi', 'sai gon', 'tphcm', 'ho chi minh'])) {
      return {
        reply: `Thông tin đăng ký doanh nghiệp của UNITAS Việt Nam:\n\n` +
          `• **Mã số thuế**: \`${this.knowledgeBase.mst}\` (Hoạt động từ năm ${this.knowledgeBase.established})\n` +
          `• **${this.knowledgeBase.locations.hcm}**\n` +
          `• **${this.knowledgeBase.locations.hanoi}**`
      };
    }

    // REGISTER / POC / DEMO
    if (this.containsAny(text, ['dang ky', 'poc', 'demo', 'dung thu', 'test', 'kiem thu'])) {
      return {
        reply: `UNITAS Việt Nam sẵn sàng hỗ trợ triển khai **Proof of Concept (PoC) / Kiểm thử trực tiếp** miễn phí các giải pháp Commvault, ExaGrid và VergeOS tại chỗ.\n\n` +
          `Bạn vui lòng điền Họ tên, Số điện thoại và Email vào **Form Gửi Yêu Cầu Cho UNITAS** ở phần Liên hệ của trang web này. Chúng tôi sẽ liên lạc và chuẩn bị tài nguyên thử nghiệm ngay.`
      };
    }

    // DEFAULT FALLBACK
    return {
      reply: `Cảm ơn bạn đã nhắn tin cho trợ lý AI của UNITAS. Tôi chưa hiểu rõ câu hỏi về "${message}".\n\n` +
        `Bạn có thể tham khảo một số chủ đề chính:\n` +
        `• Nhập **"ExaGrid"** hoặc **"Commvault"** để xem tính năng sao lưu.\n` +
        `• Nhập **"VergeOS"** để xem ảo hóa HCI thay thế VMware.\n` +
        `• Nhập **"Safous"** hoặc **"ThreatDown"** để xem giải pháp bảo mật.\n` +
        `• Nhập **"DDN"** hoặc **"MinIO"** để xem giải pháp lưu trữ hiệu năng cao.\n` +
        `• Nhập **"Hỗ trợ kỹ thuật"**, **"Địa chỉ"** hoặc **"Tuyển dụng"** để lấy thông tin.`
    };
  }

  private normalizeText(input: string): string {
    return input
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // remove Vietnamese diacritics
      .replace(/[đ]/g, 'd');
  }

  private containsAny(text: string, keywords: string[]): boolean {
    return keywords.some(k => text.includes(k));
  }
}
