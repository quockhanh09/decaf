import { Languages } from 'lucide-react'

const UI_VI = {
  govBanner: 'Cổng thông tin pháp luật Việt Nam - tra cứu văn bản và kiến thức pháp luật.',
  login: 'Đăng nhập',
  signup: 'Đăng ký',
  ministry: 'Cổng tri thức pháp luật',
  centerName: 'Pháp luật Việt Nam',
  gnbLaws: 'Văn bản pháp luật',
  gnbAdmin: 'Quy định hành chính',
  gnbForms: 'Biểu mẫu·Phụ lục',
  gnbLocal: 'Văn bản địa phương',
  gnbRules: 'Điều lệ·Quy định',
  gnbCases: 'Án lệ·Giải thích',
  gnbMore: 'Thông tin khác',
  heroPrefix: 'Hệ thống pháp luật Việt Nam',
  heroMid: 'cung cấp đầy đủ',
  heroHighlight: 'thông tin pháp luật',
  heroSuffix: 'minh bạch và dễ tra cứu.',
  scopeAll: 'Tất cả văn bản',
  scopeCurrent: 'Văn bản còn hiệu lực',
  scopeAdmin: 'Văn bản quản lý hành chính',
  searchPlaceholder: 'Nhập tên văn bản hoặc từ khóa pháp luật',
  detailSearch: 'Tìm kiếm nâng cao',
  recentLabel: 'Tìm kiếm gần đây',
  quickCurrent: 'Văn bản pháp luật',
  quickAdmin: 'Quy định hành chính',
  quickForms: 'Biểu mẫu·Phụ lục',
  quickLocal: 'Văn bản địa phương',
  quickCases: 'Án lệ',
  quickAdd: 'Thêm lối tắt',
  pageTitleCurrent: 'Văn bản pháp luật',
  crumbHome: 'Trang chủ',
  crumbLaws: 'Văn bản',
  crumbCurrent: 'Văn bản pháp luật',
  keywordLabel: 'Từ khóa',
  keywordInputPlaceholder: 'Nhập tên hoặc nội dung văn bản',
  openOptions: 'Mở tùy chọn tìm kiếm',
  closeOptions: 'Đóng tùy chọn tìm kiếm',
  reset: 'Đặt lại',
  search: 'Tìm kiếm',
  tabLawName: 'Tên văn bản',
  tabContent: 'Nội dung điều',
  tabTitle: 'Tiêu đề điều',
  tabAddendum: 'Điều khoản bổ sung',
  tabEnactment: 'Ban hành·Sửa đổi',
  totalPrefix: 'Tổng',
  totalSuffix: 'văn bản',
  includeUpcoming: 'Bao gồm văn bản sắp có hiệu lực',
  apply: 'Áp dụng',
  sortHistory: 'Lịch sử tra cứu',
  sortDate: 'Theo ngày ban hành',
  save: 'Lưu file',
  colNo: 'STT',
  colName: 'Tên văn bản',
  colPromulgated: 'Ngày ban hành',
  colType: 'Loại văn bản',
  colPromulgatedNo: 'Số hiệu',
  colEffective: 'Ngày hiệu lực',
  colAmendment: 'Trạng thái sửa đổi',
  colMinistry: 'Cơ quan ban hành',
  reasonTab: 'Lý do ban hành',
  compare3Tab: 'So sánh văn bản',
  compareOldNewTab: 'So sánh cũ·mới',
  systemChartTab: 'Sơ đồ hệ thống',
  compareLawTab: 'Đối chiếu quy định',
  historyLabel: 'Lịch sử',
  filterResultTitle: 'Tìm trong kết quả',
  filterPlaceholder: 'Nhập từ khóa.',
  bodyTree: 'Nội dung chính',
  closeAllBody: 'Thu gọn toàn bộ',
  openAllBody: 'Mở toàn bộ',
  addendumTree: 'Điều khoản chuyển tiếp',
  findInPage: 'Tìm trong trang',
  abbrLabel: 'Viết tắt',
}

const UI_EN = {
  ...UI_VI,
  govBanner: 'Vietnam legal information portal.',
  centerName: 'Vietnam Law',
  ministry: 'Vietnam Legal Knowledge Portal',
  login: 'Sign in',
  signup: 'Sign up',
  heroPrefix: 'Vietnam Legal System',
  heroMid: 'provides complete',
  heroHighlight: 'legal information',
  heroSuffix: 'in a clear and accessible way.',
  searchPlaceholder: 'Search by document name or legal keyword',
  detailSearch: 'Advanced search',
  recentLabel: 'Recent searches',
  pageTitleCurrent: 'Legal documents',
  colName: 'Document title',
  search: 'Search',
  reset: 'Reset',
}

export function translateUiText(key, isVietnamese, fallback = '') {
  return (isVietnamese ? UI_VI : UI_EN)[key] ?? fallback ?? key
}

export function translateLawName(name) {
  return name
}

export function translateMinistry(ministry) {
  return ministry
}

export function translateLawType(lawType) {
  return lawType
}

export function translateAmendmentType(amendmentType) {
  return amendmentType
}

export function translateLegalMetadata(value) {
  return value
}

export function translateArticle(article) {
  return article
}

export function translateTocLabel(label) {
  return label
}

export default function VietnameseTranslator({ isVietnamese, onToggle }) {
  return (
    <button
      type="button"
      className={`vi-lang-btn ${isVietnamese ? 'active' : ''}`}
      onClick={onToggle}
      title={isVietnamese ? 'Dịch trang sang tiếng Anh' : 'Switch the page to Vietnamese'}
      aria-pressed={isVietnamese}
    >
      <Languages size={12} />
      <span>{isVietnamese ? 'English' : 'Tiếng Việt'}</span>
    </button>
  )
}
