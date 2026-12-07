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

const UI_EN = {
  govBanner: 'This is the official electronic government portal of the Republic of Korea.',
  login: 'Sign in',
  signup: 'Sign up',
  ministry: 'Ministry of Government Legislation',
  centerName: 'National Law Information Center',
  gnbLaws: 'Legislation',
  gnbAdmin: 'Administrative rules',
  gnbForms: 'Forms & schedules',
  gnbLocal: 'Local regulations',
  gnbRules: 'Articles & bylaws',
  gnbCases: 'Cases & interpretations',
  gnbMore: 'Other legal information',
  heroPrefix: 'The Ministry of Government Legislation',
  heroMid: 'provides all',
  heroHighlight: 'national legal information',
  heroSuffix: 'in one place.',
  scopeAll: 'Legal information',
  scopeCurrent: 'Current legislation',
  scopeAdmin: 'Administrative rules',
  searchPlaceholder: 'Enter a search term',
  detailSearch: 'Advanced search',
  recentLabel: 'Recent searches',
  quickCurrent: 'Current legislation',
  quickAdmin: 'Administrative rules',
  quickForms: 'Forms & schedules',
  quickLocal: 'Local regulations',
  quickCases: 'Case law',
  quickAdd: 'Add shortcut',
  pageTitleCurrent: 'Current Legislation',
  crumbHome: 'Home',
  crumbLaws: 'Legislation',
  crumbCurrent: 'Current legislation',
  keywordLabel: 'Keyword',
  keywordInputPlaceholder: 'Enter a search term',
  openOptions: 'Open search options',
  closeOptions: 'Close search options',
  reset: 'Reset',
  search: 'Search',
  tabLawName: 'Law name',
  tabContent: 'Article content',
  tabTitle: 'Article title',
  tabAddendum: 'Supplementary provisions',
  tabEnactment: 'Enactment & amendment',
  totalPrefix: 'Total',
  totalSuffix: 'documents',
  includeUpcoming: 'Include upcoming legislation',
  apply: 'Apply',
  sortHistory: 'View history',
  sortDate: 'Promulgation date',
  save: 'Save file',
  colNo: 'No.',
  colName: 'Document title',
  colPromulgated: 'Promulgated',
  colType: 'Document type',
  colPromulgatedNo: 'Number',
  colEffective: 'Effective date',
  colAmendment: 'Amendment type',
  colMinistry: 'Responsible agency',
  reasonTab: 'Reason for enactment/amendment',
  compare3Tab: 'Three-level comparison',
  compareOldNewTab: 'Old/new comparison',
  systemChartTab: 'Legislative hierarchy',
  compareLawTab: 'Compare legislation',
  historyLabel: 'History',
  filterResultTitle: 'Search within results',
  filterPlaceholder: 'Enter a keyword.',
  bodyTree: 'Main text',
  closeAllBody: 'Collapse all',
  openAllBody: 'Expand all',
  addendumTree: 'Supplementary provisions',
  findInPage: 'Find in page',
  abbrLabel: 'Abbr.',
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
  '119구조구급법': 'Luật Cứu nạn và Cấp cứu 119',
  '119법': 'Luật Cứu nạn 119',
  '10ㆍ27법난 피해자 명예회복법': 'Luật Phục hồi danh dự nạn nhân Sự kiện 27/10',
  '10ㆍ29이태원참사특별법': 'Luật Đặc biệt thảm kịch Itaewon 29/10',
  '10ㆍ29이태원참사특별법 시행령': 'Nghị định Luật Đặc biệt thảm kịch Itaewon 29/10',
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

const LAW_EN_MAP = {
  '10ㆍ27법난 피해자의 명예회복 등에 관한 법률':
    'Act on the Restoration of Honor of Victims of the October 27 Incident',
  '10ㆍ27법난법': 'October 27 Incident Act',
  '10ㆍ27법난 피해자의 명예회복 등에 관한 법률 시행령':
    'Enforcement Decree of the Act on the Restoration of Honor of Victims of the October 27 Incident',
  '10ㆍ27법난법 시행령': 'Enforcement Decree of the October 27 Incident Act',
  '10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법':
    'Special Act on the Itaewon Disaster of October 29',
  '이태원참사특별법': 'Special Act on the Itaewon Disaster',
  '10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법 시행령':
    'Enforcement Decree of the Special Act on the Itaewon Disaster of October 29',
  '이태원참사특별법 시행령': 'Enforcement Decree of the Itaewon Disaster Act',
  '112신고의 운영 및 처리에 관한 법률': 'Act on the Operation and Handling of 112 Emergency Reports',
  '112신고법': '112 Emergency Reports Act',
  '112신고의 운영 및 처리에 관한 법률 시행령':
    'Enforcement Decree of the 112 Emergency Reports Act',
  '112신고법 시행령': 'Enforcement Decree of the 112 Emergency Reports Act',
  '119구조ㆍ구급에 관한 법률': 'Act on 119 Rescue and Emergency Medical Services',
  '119구조구급법': '119 Rescue and Emergency Medical Services Act',
  '119법': '119 Emergency Services Act',
  '10ㆍ27법난 피해자 명예회복법': 'October 27 Incident Victim Honor Restoration Act',
  '10ㆍ29이태원참사특별법': 'Special Act on the Itaewon Disaster of October 29',
  '10ㆍ29이태원참사특별법 시행령': 'Enforcement Decree of the Itaewon Disaster Special Act',
}

const MINISTRY_EN_MAP = {
  문화체육관광부: 'Ministry of Culture, Sports and Tourism',
  '10·29이태원참사진상규명과재발방지를위한특별조사위원회':
    'Special Investigation Committee for the October 29 Itaewon Disaster',
  경찰청: 'Korean National Police Agency',
  소방청: 'National Fire Agency',
}

const TYPE_EN_MAP = {
  법률: 'Act',
  대통령령: 'Presidential decree',
}

const AMENDMENT_EN_MAP = {
  타법개정: 'Amended by another law',
  일부개정: 'Partially amended',
  제정: 'Newly enacted',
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

const ARTICLE_CONTENT_VI = {
  '이 영은 「10ㆍ27법난 피해자의 명예회복 등에 관한 법률」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'Nghị định này quy định các nội dung được Luật Phục hồi danh dự cho nạn nhân trong Sự kiện 27/10 ủy quyền và các nội dung cần thiết để thi hành Luật.',
  '10ㆍ27법난피해자명예회복심의위원회의 위원은 관계 중앙행정기관 소속 공무원과 명예회복·법률·종교 분야에 관한 학식과 경험이 풍부한 사람 중에서 위촉한다.':
    'Thành viên Ủy ban Xem xét phục hồi danh dự nạn nhân Sự kiện 27/10 được bổ nhiệm trong số công chức cơ quan hành chính trung ương liên quan và những người có kiến thức, kinh nghiệm về phục hồi danh dự, pháp luật và tôn giáo.',
  '이 법은 10ㆍ29이태원참사의 진상을 규명하고 피해자의 권리를 보장하며, 안전한 사회를 조성하기 위한 재발방지대책을 수립하는 것을 목적으로 한다.':
    'Luật này nhằm làm rõ sự thật về thảm kịch Itaewon 29/10, bảo đảm quyền lợi của nạn nhân và xây dựng các biện pháp phòng ngừa tái diễn để kiến tạo xã hội an toàn.',
  '이 법에서 사용하는 용어의 뜻은 10ㆍ29이태원참사 피해자 권리보장 및 진상규명 특별법령에서 정하는 바에 따른다.':
    'Nghĩa của các thuật ngữ sử dụng trong Luật này được xác định theo quy định đặc biệt về bảo đảm quyền lợi nạn nhân và làm rõ sự thật thảm kịch Itaewon 29/10.',
  '이 영은 「10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'Nghị định này quy định các nội dung được Luật Đặc biệt về thảm kịch Itaewon 29/10 ủy quyền và các nội dung cần thiết để thi hành Luật.',
  '이 영은 특별법 제1조에 따른 피해자 권리보장 및 조사 절차에 적용한다.':
    'Nghị định này áp dụng cho việc bảo đảm quyền lợi nạn nhân và thủ tục điều tra theo Điều 1 của Luật Đặc biệt.',
  '이 법은 긴급신고인 112신고의 체계적인 운영 및 신속·적정한 처리에 필요한 사항을 규정함으로써 국민의 생명·신체 및 재산을 보호함을 목적으로 한다.':
    'Luật này quy định việc vận hành hệ thống và xử lý kịp thời, phù hợp các cuộc gọi khẩn cấp 112 nhằm bảo vệ tính mạng, thân thể và tài sản của người dân.',
  '이 법에서 “112신고”란 범죄의 신고, 위험의 방지 및 그 밖의 긴급한 구호·지원을 요청하기 위하여 전화·문자·응용프로그램 등으로 하는 신고를 말한다.':
    'Trong Luật này, “cuộc gọi 112” là việc báo cáo tội phạm, phòng ngừa nguy hiểm hoặc yêu cầu cứu hộ, hỗ trợ khẩn cấp bằng điện thoại, tin nhắn, ứng dụng và các phương thức khác.',
  '이 영은 「112신고의 운영 및 처리에 관한 법률」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'Nghị định này quy định các nội dung được Luật Vận hành và xử lý tin báo khẩn cấp 112 ủy quyền và các nội dung cần thiết để thi hành Luật.',
  '경찰관서의 장은 112신고를 접수한 경우 긴급도에 따라 지체 없이 현장 출동 등 필요한 조치를 하여야 한다.':
    'Khi tiếp nhận tin báo 112, người đứng đầu cơ quan cảnh sát phải tiến hành xuất phát hiện trường và các biện pháp cần thiết theo mức độ khẩn cấp mà không chậm trễ.',
  '이 법은 화재, 재난·재해, 그 밖의 위급한 상황에서 구조·구급활동의 기반을 조성하고 효율적으로 운영함으로써 국민의 생명과 신체를 보호함을 목적으로 한다.':
    'Luật này nhằm bảo vệ tính mạng và thân thể của người dân thông qua việc thiết lập nền tảng và vận hành hiệu quả hoạt động cứu nạn, cấp cứu trong các vụ cháy, thảm họa và tình huống khẩn cấp khác.',
  '이 법에서 “구조”란 위급한 상황에서 사람을 구출하기 위한 모든 활동을 말하고, “구급”이란 응급환자에 대하여 응급처치를 하고 의료기관으로 이송하는 활동을 말한다.':
    'Trong Luật này, “cứu nạn” là mọi hoạt động giải cứu con người trong tình huống khẩn cấp; “cấp cứu” là sơ cứu và vận chuyển bệnh nhân khẩn cấp đến cơ sở y tế.',
}

const ARTICLE_CONTENT_EN = {
  '이 법은 10ㆍ27법난과 관련하여 피해를 입은 사람과 불교계의 명예를 회복시킴으로써 인권신장과 국민화합에 이바지함을 목적으로 한다.':
    'This Act seeks to advance human rights and national harmony by restoring the honor of victims and the Buddhist community affected by the October 27 Incident.',
  '이 법에서 사용하는 용어의 정의는 다음과 같다.': 'The terms used in this Act are defined as follows.',
  '① 피해자 또는 피해종교단체(이하 “피해자등”이라 한다)의 명예회복에 관한 사항을 심의·의결하기 위하여 문화체육관광부장관 소속으로 10ㆍ27법난피해자명예회복심의위원회(이하 “위원회”라 한다)를 둔다.':
    '① The Committee for Restoring the Honor of Victims of the October 27 Incident is established under the Minister of Culture, Sports and Tourism to review matters concerning the restoration of victims’ honor.',
  '위원회 위원 중 공무원이 아닌 사람은 「형법」 제129조부터 제132조까지의 규정에 따른 벌칙을 적용할 때에는 공무원으로 본다.':
    'A committee member who is not a public official shall be deemed a public official when applying the penalties under Articles 129 through 132 of the Criminal Act.',
  '삭제 <2016. 2. 3.>': 'Deleted <February 3, 2016>',
  '국가는 피해자에게 대통령령으로 정하는 바에 따라 의료지원금을 지급할 수 있다.':
    'The State may provide victims with medical support grants as prescribed by Presidential Decree.',
  '국가는 거짓이나 그 밖의 부정한 방법으로 의료지원금을 지급받은 사람에 대하여는 그 금액을 환수하여야 한다.':
    'The State shall recover medical support grants received through false statements or other improper means.',
  '위원회는 제3조제2항 각 호의 사항을 심의·의결하기 위하여 필요한 경우에는 관계 기관에 자료의 제출이나 의견의 진술을 요청할 수 있다.':
    'The committee may request relevant agencies to submit materials or provide opinions when necessary for its review and decisions.',
  '이 영은 「10ㆍ27법난 피해자의 명예회복 등에 관한 법률」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'This Enforcement Decree prescribes matters delegated by the October 27 Incident Act and matters necessary for its implementation.',
  '10ㆍ27법난피해자명예회복심의위원회의 위원은 관계 중앙행정기관 소속 공무원과 명예회복·법률·종교 분야에 관한 학식과 경험이 풍부한 사람 중에서 위촉한다.':
    'Committee members are appointed from relevant central government officials and people with expertise in honor restoration, law, and religion.',
  '이 법은 10ㆍ29이태원참사의 진상을 규명하고 피해자의 권리를 보장하며, 안전한 사회를 조성하기 위한 재발방지대책을 수립하는 것을 목적으로 한다.':
    'This Act seeks to determine the facts of the October 29 Itaewon disaster, protect victims’ rights, and establish recurrence-prevention measures for a safer society.',
  '이 법에서 사용하는 용어의 뜻은 10ㆍ29이태원참사 피해자 권리보장 및 진상규명 특별법령에서 정하는 바에 따른다.':
    'The terms in this Act have the meanings prescribed by the special legislation on victims’ rights and fact-finding for the Itaewon disaster.',
  '이 영은 「10ㆍ29이태원참사 피해자 권리보장과 진상규명 및 재발방지를 위한 특별법」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'This Enforcement Decree prescribes matters delegated by the Special Act on the Itaewon Disaster and matters necessary for its implementation.',
  '이 영은 특별법 제1조에 따른 피해자 권리보장 및 조사 절차에 적용한다.':
    'This Decree applies to victim protection and investigation procedures under Article 1 of the Special Act.',
  '이 법은 긴급신고인 112신고의 체계적인 운영 및 신속·적정한 처리에 필요한 사항을 규정함으로써 국민의 생명·신체 및 재산을 보호함을 목적으로 한다.':
    'This Act protects life, physical safety, and property by governing the systematic operation and prompt handling of 112 emergency reports.',
  '이 법에서 “112신고”란 범죄의 신고, 위험의 방지 및 그 밖의 긴급한 구호·지원을 요청하기 위하여 전화·문자·응용프로그램 등으로 하는 신고를 말한다.':
    'A “112 report” is a report made by telephone, text, app, or another method to report a crime, prevent danger, or request urgent rescue or assistance.',
  '이 영은 「112신고의 운영 및 처리에 관한 법률」에서 위임된 사항과 그 시행에 필요한 사항을 규정함을 목적으로 한다.':
    'This Enforcement Decree prescribes matters delegated by the 112 Emergency Reports Act and matters necessary for its implementation.',
  '경찰관서의 장은 112신고를 접수한 경우 긴급도에 따라 지체 없이 현장 출동 등 필요한 조치를 하여야 한다.':
    'Upon receiving a 112 report, the head of a police agency shall promptly dispatch officers and take necessary action according to urgency.',
  '이 법은 화재, 재난·재해, 그 밖의 위급한 상황에서 구조·구급활동의 기반을 조성하고 효율적으로 운영함으로써 국민의 생명과 신체를 보호함을 목적으로 한다.':
    'This Act protects life and physical safety by establishing and efficiently operating rescue and emergency medical services during fires, disasters, and other emergencies.',
  '이 법에서 “구조”란 위급한 상황에서 사람을 구출하기 위한 모든 활동을 말하고, “구급”이란 응급환자에 대하여 응급처리를 하고 의료기관으로 이송하는 활동을 말한다.':
    '“Rescue” means all activities to save people in emergencies; “emergency medical service” means providing first aid and transport to medical institutions.',
}

const TITLE_VI_MAP = {
  목적: 'Mục đích',
  정의: 'Định nghĩa',
  '피해자 및 피해종교단체의 명예회복': 'Phục hồi danh dự cho nạn nhân và tổ chức tôn giáo bị thiệt hại',
  '벌칙 적용에서 공무원 의제': 'Áp dụng chế tài hình sự như công chức',
  의료지원금: 'Trợ cấp hỗ trợ y tế',
  '의료지원금의 환수': 'Thu hồi trợ cấp hỗ trợ y tế',
  '사실조사 등': 'Điều tra sự thật, v.v.',
  '위원회의 구성 및 운영': 'Cơ cấu và vận hành Ủy ban',
  적용범위: 'Phạm vi áp dụng',
  '신고접수 및 출동': 'Tiếp nhận tin báo và xuất phát',
}

const TITLE_EN_MAP = {
  목적: 'Purpose',
  정의: 'Definitions',
  '피해자 및 피해종교단체의 명예회복': 'Restoration of victims’ honor',
  '벌칙 적용에서 공무원 의제': 'Deemed public official for penalties',
  의료지원금: 'Medical support grants',
  '의료지원금의 환수': 'Recovery of medical support grants',
  '사실조사 등': 'Fact-finding and related matters',
  '위원회의 구성 및 운영': 'Composition and operation of the committee',
  적용범위: 'Scope of application',
  '신고접수 및 출동': 'Report intake and dispatch',
}

const FRAGMENT_EN = {
  '“10ㆍ27법난”이란 1980년 10월 계엄사령부의 합동수사본부 합동수사단이 불교계 정화를 명분으로 대한불교 조계종의 승려 및 불교 관련자를 강제로 연행·수사하고, 포교령 위반 수배자 및 불순분자를 검거한다는 구실로 군·경 합동으로 전국의 사찰 및 암자 등을 수색한 사건을 말한다.':
    'The “October 27 Incident” refers to the October 1980 operation in which a joint martial-law investigation unit forcibly detained and investigated Buddhist clergy and associates under the pretext of purifying the Buddhist community.',
  '“피해자”란 10ㆍ27법난으로 인하여 사망한 사람 또는 부상 및 장애를 입은 사람을 말한다.':
    'A “victim” is a person who died or sustained injury or disability because of the October 27 Incident.',
  '“피해종교단체”란 10ㆍ27법난으로 인하여 종교적 존엄성과 명예를 훼손당한 대한불교 조계종 및 10ㆍ27법난 당시 피해자가 소속된 사찰을 말한다.':
    'A “harmed religious organization” means the Jogye Order and temples to which victims belonged when the Incident occurred.',
  '위원회는 다음 각 호의 사항을 심의·의결한다.':
    'The committee reviews and decides the following matters.',
  '삭제 <2016. 2. 3.>': 'Deleted <February 3, 2016>',
  '피해자등의 명예회복에 관한 사항': 'Matters concerning restoration of victims’ honor',
  '피해자에 대한 의료지원금 지급에 관한 사항': 'Provision of medical support grants to victims',
  '10ㆍ27법난 기념관 건립에 관한 사항': 'Construction of a memorial hall for the October 27 Incident',
  '그 밖에 피해자등의 명예회복과 관련하여 대통령령으로 정하는 지원에 관한 사항':
    'Other support prescribed by Presidential Decree for restoration of victims’ honor',
  '위원회는 위원장을 포함한 11인 이내의 위원으로 구성한다.':
    'The committee consists of no more than 11 members, including the chairperson.',
  '위원은 학식과 경험이 풍부한 사람과 관계 공무원 중에서 대통령령으로 정하는 바에 따라 문화체육관광부장관이 위촉 또는 임명하고, 위원장은 위원 중에서 호선한다.':
    'Members are appointed by the Minister of Culture, Sports and Tourism from experts and relevant officials, and the chairperson is elected by the members.',
  '그 밖에 위원회의 조직·운영에 필요한 사항은 대통령령으로 정한다.':
    'Other matters necessary for the organization and operation of the committee are prescribed by Presidential Decree.',
}

export function translateUiText(key, isVietnamese, fallback = '') {
  if (!isVietnamese) return UI_EN[key] ?? fallback ?? key
  return UI_VI[key] ?? fallback ?? key
}

export function translateLawName(name, isVietnamese) {
  return (isVietnamese ? LAW_VI_MAP : LAW_EN_MAP)[name] || name
}

export function translateMinistry(ministry, isVietnamese) {
  return (isVietnamese ? MINISTRY_VI_MAP : MINISTRY_EN_MAP)[ministry] || ministry
}

export function translateLawType(lawType, isVietnamese) {
  return (isVietnamese ? TYPE_VI_MAP : TYPE_EN_MAP)[lawType] || lawType
}

export function translateAmendmentType(amendType, isVietnamese) {
  return (isVietnamese ? AMENDMENT_VI_MAP : AMENDMENT_EN_MAP)[amendType] || amendType
}

export function translateLegalMetadata(value, isVietnamese) {
  if (!value) return value
  let translated = value
    .replaceAll(translateMinistry('문화체육관광부', true), '문화체육관광부')
    .replaceAll(translateMinistry('경찰청', true), '경찰청')
    .replaceAll(translateMinistry('소방청', true), '소방청')
  const replacements = isVietnamese
    ? [
        ['대통령령', 'Nghị định Tổng thống'],
        ['법률', 'Luật'],
        ['타법개정', 'Sửa đổi theo luật khác'],
        ['일부개정', 'Sửa đổi một phần'],
        ['제정', 'Ban hành mới'],
        ['시행', 'Có hiệu lực'],
        ['문화체육관광부', 'Bộ Văn hóa, Thể thao và Du lịch'],
        ['경찰청', 'Cơ quan Cảnh sát Quốc gia'],
        ['소방청', 'Cơ quan Cứu hỏa Quốc gia'],
        ['10·29이태원참사진상규명과재발방지를위한특별조사위원회', 'Ủy ban Điều tra đặc biệt thảm kịch Itaewon 29/10'],
        ['종무1담당관', 'Phụ trách Tôn giáo 1'],
        ['112치안종합상황실', 'Trung tâm điều hành an ninh tổng hợp 112'],
        ['구급정책과', 'Phòng Chính sách cấp cứu'],
      ]
    : [
        ['대통령령', 'Presidential Decree'],
        ['법률', 'Act'],
        ['타법개정', 'Amended by another law'],
        ['일부개정', 'Partially amended'],
        ['제정', 'Newly enacted'],
        ['시행', 'Effective'],
        ['문화체육관광부', 'Ministry of Culture, Sports and Tourism'],
        ['경찰청', 'Korean National Police Agency'],
        ['소방청', 'National Fire Agency'],
        ['10·29이태원참사진상규명과재발방지를위한특별조사위원회', 'Special Investigation Committee for the October 29 Itaewon Disaster'],
        ['종무1담당관', 'Religious Affairs Officer 1'],
        ['112치안종합상황실', '112 Security Operations Center'],
        ['구급정책과', 'Emergency Medical Policy Division'],
      ]
  for (const [source, target] of replacements) translated = translated.replaceAll(source, target)
  return translated.replace(/제(\d+)호/g, isVietnamese ? 'số $1' : 'No. $1')
}

export function translateArticle(article, isVietnamese) {
  const directContent = (isVietnamese ? ARTICLE_CONTENT_VI : ARTICLE_CONTENT_EN)[article.content]
  const detailed = isVietnamese && !directContent ? ARTICLE_VI_MAP[article.id] : null
  const translateText = (text) =>
    isVietnamese ? text : (FRAGMENT_EN[text] ?? ARTICLE_CONTENT_EN[text] ?? text)
  const translatedItems = (items) =>
    items?.map((item) => ({ ...item, text: translateText(item.text) }))
  const translatedParagraphs = (paragraphs) =>
    paragraphs?.map((paragraph) => ({
      ...paragraph,
      text: translateText(paragraph.text),
      items: translatedItems(paragraph.items),
    }))
  return {
    ...article,
    no: article.no
      .replace(/^제(\d+)조의(\d+)/, isVietnamese ? 'Điều $1-$2' : 'Article $1-$2')
      .replace(/^제(\d+)조/, isVietnamese ? 'Điều $1' : 'Article $1'),
    title: (isVietnamese ? TITLE_VI_MAP : TITLE_EN_MAP)[article.title] ?? article.title,
    content: detailed?.content ?? directContent ?? article.content,
    items: detailed?.items ?? translatedItems(article.items),
    paragraphs: detailed?.paragraphs ?? translatedParagraphs(article.paragraphs),
  }
}

export function translateTocLabel(label, isVietnamese) {
  let translated = label
    .replace(/^제(\d+)조의(\d+)/, isVietnamese ? 'Điều $1-$2' : 'Article $1-$2')
    .replace(/^제(\d+)조/, isVietnamese ? 'Điều $1' : 'Article $1')
  const replacements = isVietnamese ? TITLE_VI_MAP : TITLE_EN_MAP
  for (const [source, target] of Object.entries(replacements)) {
    translated = translated.replace(source, target)
  }
  return translated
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
      <span>{isVietnamese ? 'Dịch tiếng Anh' : 'Dịch tiếng Việt'}</span>
    </button>
  )
}