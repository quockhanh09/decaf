import { Languages } from 'lucide-react'

const UI_VI = {
  govBanner: 'Đây là Cổng thông tin Chính phủ điện tử chính thức của Đại Hàn Dân Quốc.',
  login: 'Đăng nhập',
  signup: 'Đăng ký',
  english: 'English',
  vietnamese: 'Tiếng Việt',
  ministry: 'Bộ Tư pháp (MOLEG)',
  centerName: 'Trung tâm Thông tin Pháp luật Quốc gia',
  gnbLaws: 'Pháp luật',
  gnbAdmin: 'Quy định hành chính',
  gnbForms: 'Biểu mẫu·Phụ lục',
  gnbLocal: 'Pháp luật địa phương',
  gnbRules: 'Điều lệ·Quy định',
  gnbCases: 'Án lệ·Giải thích',
  gnbMore: 'Thông tin pháp luật khác',
  heroPrefix: 'Bộ Tư pháp (MOLEG)',
  heroMid: 'cung cấp toàn bộ',
  heroHighlight: 'thông tin pháp luật',
  heroSuffix: 'của đất nước chúng ta.',
  scopeAll: 'Thông tin pháp luật',
  scopeCurrent: 'Luật hiện hành',
  scopeAdmin: 'Quy định hành chính',
  searchPlaceholder: 'Nhập từ khóa tìm kiếm',
  detailSearch: 'Tìm kiếm nâng cao',
  aiSearch: 'Tìm kiếm\npháp luật AI',
  recentLabel: 'Tìm kiếm gần đây',
  quickCurrent: 'Luật hiện hành',
  quickAdmin: 'Quy định hành chính',
  quickForms: 'Biểu mẫu·Phụ lục',
  quickLocal: 'Luật địa phương',
  quickCases: 'Án lệ',
  quickAdd: 'Thêm lối tắt',
  pageTitleCurrent: 'Luật hiện hành',
  crumbHome: 'Trang chủ',
  crumbLaws: 'Pháp luật',
  crumbCurrent: 'Luật hiện hành',
  keywordLabel: 'Từ khóa',
  keywordInputPlaceholder: 'Vui lòng nhập từ khóa tìm kiếm',
  openOptions: 'Mở tùy chọn tìm kiếm',
  closeOptions: 'Đóng tùy chọn tìm kiếm',
  reset: 'Đặt lại',
  search: 'Tìm kiếm',
  tabLawName: 'Tên luật',
  tabContent: 'Nội dung điều',
  tabTitle: 'Tiêu đề điều',
  tabAddendum: 'Điều khoản bổ sung',
  tabEnactment: 'Ban hành·Sửa đổi',
  totalPrefix: 'Tổng',
  totalSuffix: 'văn bản',
  includeUpcoming: 'Bao gồm luật sắp có hiệu lực',
  apply: 'Áp dụng',
  sortHistory: 'Lịch sử tra cứu',
  sortDate: 'Theo ngày ban hành',
  save: 'Lưu file',
  colNo: 'STT',
  colName: 'Tên văn bản pháp luật',
  colPromulgated: 'Ngày ban hành',
  colType: 'Loại văn bản',
  colPromulgatedNo: 'Số ban hành',
  colEffective: 'Ngày có hiệu lực',
  colAmendment: 'Phân loại sửa đổi',
  colMinistry: 'Cơ quan chủ quản',
  reasonTab: 'Lý do ban hành·Sửa đổi',
  compare3Tab: 'So sánh 3 cấp',
  compareOldNewTab: 'So sánh luật cũ·mới',
  systemChartTab: 'Sơ đồ hệ thống luật',
  compareLawTab: 'So sánh pháp luật',
  historyLabel: 'Lịch sử',
  filterResultTitle: 'Tìm trong kết quả',
  filterPlaceholder: 'Nhập từ khóa.',
  bodyTree: 'Nội dung chính',
  closeAllBody: 'Thu gọn toàn bộ',
  openAllBody: 'Mở toàn bộ',
  addendumTree: 'Điều khoản bổ sung',
  findInPage: 'Tìm trong trang',
  abbrLabel: 'Viết tắt',
}

const LAW_VI_MAP = {
  '10ㆍ27법난 피해자의 명예회복 등에 관한 법률':
    'Luật Phục hồi danh dự cho nạn nhân và những người bị thiệt hại trong Sự kiện 27/10',
  '10ㆍ27법난법': 'Luật Sự kiện 27/10',
  '10ㆍ27법난 피해자의 명예회복 등에 관한 법률 시행령':
    'Nghị định thi hành Luật Phục hồi danh dự cho nạn nhân trong Sự kiện 27/10',
  '10ㆍ27법난법 시행령': 'NĐ Luật 27/10',
  '10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법':
    'Luật Đặc biệt bảo vệ quyền lợi, điều tra sự thật và phòng ngừa tái diễn thảm kịch Itaewon 29/10',
  '이태원참사특별법': 'Luật Đặc biệt Itaewon',
  '10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법 시행령':
    'Nghị định thi hành Luật Đặc biệt bảo vệ quyền lợi và điều tra thảm kịch Itaewon 29/10',
  '이태원참사특별법 시행령': 'NĐ Đặc biệt Itaewon',
  '112신고의 운영 및 처리에 관한 법률': 'Luật Vận hành và xử lý tin báo khẩn cấp 112',
  '112신고법': 'Luật Tin báo 112',
  '112신고의 운영 및 처리에 관한 법률 시행령':
    'Nghị định thi hành Luật Vận hành và xử lý tin báo khẩn cấp 112',
  '112신고법 시행령': 'NĐ Tin báo 112',
  '119구조ㆍ구급에 관한 법률': 'Luật Cứu nạn và Cấp cứu 119',
  '119법': 'Luật Cứu nạn 119',
}

const MINISTRY_VI_MAP = {
  문화체육관광부: 'Bộ Văn hóa, Thể thao và Du lịch',
  '10·29이태원참사진상규명과재발방지를위한특별조사위원회':
    'Ủy ban Điều tra đặc biệt thảm kịch Itaewon 29/10',
  경찰청: 'Cơ quan Cảnh sát Quốc gia',
  소방청: 'Cơ quan Cứu hỏa Quốc gia',
}

const TYPE_VI_MAP = {
  법률: 'Luật',
  대통령령: 'Nghị định Tổng thống',
}

const AMENDMENT_VI_MAP = {
  타법개정: 'Sửa đổi theo luật khác',
  일부개정: 'Sửa đổi một phần',
  제정: 'Ban hành mới',
}

const ARTICLE_VI_MAP = {
  'art-1': {
    no: 'Điều 1',
    title: 'Mục đích',
    content:
      'Luật này nhằm góp phần nâng cao nhân quyền và hòa hợp dân tộc thông qua việc khôi phục danh dự cho những người bị thiệt hại và giới Phật giáo liên quan đến Sự kiện 27/10.',
  },
  'art-2': {
    no: 'Điều 2',
    title: 'Định nghĩa',
    content: 'Các thuật ngữ sử dụng trong Luật này được định nghĩa như sau:',
    items: [
      {
        no: '1.',
        text: '“Sự kiện 27/10” là vụ việc vào tháng 10 năm 1980, Bộ Tư lệnh Điều tra Liên hợp thuộc Bộ Tư lệnh Thiết quân luật lấy danh nghĩa thanh lọc giới Phật giáo để cưỡng chế bắt giữ, điều tra chư tăng Tông Tào Khê và những người liên quan đến Phật giáo, đồng thời phối hợp quân - cảnh khám xét các tự viện trên toàn quốc với lý do truy bắt đối tượng vi phạm lệnh truyền giáo và phần tử bất hảo.',
      },
      {
        no: '2.',
        text: '“Nạn nhân” là người tử vong hoặc bị thương tích, khuyết tật do Sự kiện 27/10 gây ra.',
      },
      {
        no: '3.',
        text: '“Tổ chức tôn giáo bị thiệt hại” là Tông Tào Khê Phật giáo Hàn Quốc bị tổn hại tôn nghiêm tôn giáo và danh dự do Sự kiện 27/10, cùng các tự viện nơi nạn nhân trực thuộc vào thời điểm xảy ra sự kiện.',
      },
    ],
  },
  'art-3': {
    no: 'Điều 3',
    title: 'Phục hồi danh dự cho nạn nhân và tổ chức tôn giáo bị thiệt hại',
    content:
      '① Để xem xét và quyết nghị các vấn đề liên quan đến phục hồi danh dự cho nạn nhân hoặc tổ chức tôn giáo bị thiệt hại (sau đây gọi là “nạn nhân, v.v.”), trực thuộc Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch thành lập Ủy ban Xem xét phục hồi danh dự cho nạn nhân Sự kiện 27/10 (sau đây gọi là “Ủy ban”).',
    paragraphs: [
      {
        symbol: '②',
        text: 'Ủy ban xem xét và quyết nghị các vấn đề thuộc từng khoản sau đây:',
        items: [
          { no: '1.', text: 'Bãi bỏ <2016. 2. 3.>' },
          { no: '2.', text: 'Các vấn đề liên quan đến phục hồi danh dự cho nạn nhân, v.v.' },
          { no: '3.', text: 'Các vấn đề liên quan đến chi trả trợ cấp hỗ trợ y tế cho nạn nhân' },
          { no: '4.', text: 'Các vấn đề liên quan đến xây dựng Nhà tưởng niệm Sự kiện 27/10' },
          {
            no: '5.',
            text: 'Các vấn đề hỗ trợ khác liên quan đến phục hồi danh dự cho nạn nhân, v.v. do Nghị định Tổng thống quy định',
          },
        ],
      },
      {
        symbol: '③',
        text: 'Ủy ban gồm không quá 11 thành viên, bao gồm cả Chủ tịch Ủy ban.',
      },
      {
        symbol: '④',
        text: 'Thành viên Ủy ban do Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch bổ nhiệm hoặc ủy nhiệm trong số những người có kiến thức, kinh nghiệm phong phú và công chức cơ quan liên quan theo quy định của Nghị định Tổng thống; Chủ tịch do các thành viên bầu trong số họ.',
      },
      {
        symbol: '⑤',
        text: 'Các vấn đề cần thiết khác về tổ chức và vận hành của Ủy ban do Nghị định Tổng thống quy định.',
      },
    ],
  },
  'art-3-2': {
    no: 'Điều 3-2',
    title: 'Áp dụng chế tài hình sự như công chức',
    content:
      'Thành viên Ủy ban không phải là công chức được coi là công chức khi áp dụng các quy định xử phạt theo Điều 129 đến Điều 132 của 「Bộ luật Hình sự」.',
  },
  'art-4': {
    no: 'Điều 4',
    title: '',
    content: 'Bãi bỏ <2016. 2. 3.>',
  },
  'art-5': {
    no: 'Điều 5',
    title: 'Trợ cấp hỗ trợ y tế',
    content:
      'Nhà nước có thể chi trả trợ cấp hỗ trợ y tế cho nạn nhân theo quy định của Nghị định Tổng thống.',
  },
  'art-6': {
    no: 'Điều 6',
    title: 'Thu hồi trợ cấp hỗ trợ y tế',
    content:
      'Nhà nước phải thu hồi số tiền trợ cấp hỗ trợ y tế đối với người đã nhận bằng hành vi gian dối hoặc các phương thức bất chính khác.',
  },
  'art-7': {
    no: 'Điều 7',
    title: 'Điều tra sự thật, v.v.',
    content:
      'Khi cần thiết để xem xét, quyết nghị các nội dung tại từng khoản Điều 3 khoản 2, Ủy ban có thể yêu cầu cơ quan liên quan cung cấp tài liệu hoặc trình bày ý kiến.',
  },
}

export function translateUiText(key, isVietnamese, fallback = '') {
  if (!isVietnamese) return fallback || key
  return UI_VI[key] ?? fallback ?? key
}

export function translateLawName(name, isVietnamese) {
  if (!isVietnamese) return name
  return LAW_VI_MAP[name] || name
}

export function translateMinistry(ministry, isVietnamese) {
  if (!isVietnamese) return ministry
  return MINISTRY_VI_MAP[ministry] || ministry
}

export function translateLawType(lawType, isVietnamese) {
  if (!isVietnamese) return lawType
  return TYPE_VI_MAP[lawType] || lawType
}

export function translateAmendmentType(amendType, isVietnamese) {
  if (!isVietnamese) return amendType
  return AMENDMENT_VI_MAP[amendType] || amendType
}

export function translateArticle(article, isVietnamese) {
  if (!isVietnamese) return article
  const vi = ARTICLE_VI_MAP[article.id]
  if (!vi) return article
  return {
    ...article,
    no: vi.no,
    title: vi.title,
    content: vi.content,
    items: vi.items || article.items,
    paragraphs: vi.paragraphs || article.paragraphs,
  }
}

export function translateTocLabel(label, isVietnamese) {
  if (!isVietnamese) return label
  return label
    .replace(/^제(\d+)조의(\d+)/, 'Điều $1-$2')
    .replace(/^제(\d+)조/, 'Điều $1')
    .replace('목적', 'Mục đích')
    .replace('정의', 'Định nghĩa')
    .replace('피해자 및 피해종교단체의 명예회복', 'Phục hồi danh dự nạn nhân & tổ chức tôn giáo')
    .replace('벌칙 적용에서 공무원 의제', 'Coi như công chức khi áp dụng hình phạt')
    .replace('의료지원금', 'Trợ cấp hỗ trợ y tế')
    .replace('의료지원금의 환수', 'Thu hồi trợ cấp hỗ trợ y tế')
    .replace('사실조사 등', 'Điều tra sự thật, v.v.')
    .replace('위원회의 구성 및 운영', 'Cơ cấu và vận hành Ủy ban')
    .replace('적용범위', 'Phạm vi áp dụng')
    .replace('신고접수 및 출동', 'Tiếp nhận tin báo và xuất phát')
}

export default function VietnameseTranslator({ isVietnamese, onToggle }) {
  return (
    <button
      type="button"
      className={`vi-lang-btn ${isVietnamese ? 'active' : ''}`}
      onClick={onToggle}
      title="Chuyển đổi giao diện tiếng Việt / Hàn"
      aria-pressed={isVietnamese}
    >
      <Languages size={12} />
      <span>{isVietnamese ? '한국어' : 'Tiếng Việt'}</span>
    </button>
  )
}