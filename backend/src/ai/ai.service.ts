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
          `4. Đơn vị đào tạo công nghệ **Robusta**.\n` +
          `5. Mã số thuế, địa chỉ văn phòng, hotline liên hệ của UNITAS.\n\n` +
          `Bạn muốn tìm hiểu giải pháp nào ạ?`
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
        `• Nhập **"ExaGrid"** hoặc **"Commvault"** để xem chi tiết tính năng sao lưu an toàn.\n` +
        `• Nhập **"VergeOS"** để xem giải pháp thay thế VMware ảo hóa.\n` +
        `• Nhập **"Địa chỉ"** hoặc **"Hotline"** để lấy thông tin liên lạc chính thức.`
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
