import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Copy,
  Download,
  FileText,
  FolderPlus,
  Home,
  Keyboard,
  Languages,
  Maximize2,
  Menu,
  Minus,
  Plus,
  Printer,
  Scale,
  Search,
  Share2,
  SlidersHorizontal,
  Star,
  Volume2,
  X,
} from 'lucide-react'
import VietnameseTranslator, {
  translateAmendmentType,
  translateArticle,
  translateLawName,
  translateLawType,
  translateMinistry,
  translateTocLabel,
  translateUiText,
} from './components/VietnameseTranslator.jsx'
import { lawCatalog } from './data/law.js'
import './App.css'

const KOREAN_KEYS = [
  'ㅂ', 'ㅈ', 'ㄷ', 'ㄱ', 'ㅅ', 'ㅛ', 'ㅕ', 'ㅑ', 'ㅐ', 'ㅔ',
  'ㅁ', 'ㄴ', 'ㅇ', 'ㄹ', 'ㅎ', 'ㅗ', 'ㅓ', 'ㅏ', 'ㅣ', 'ㆍ',
  'ㅋ', 'ㅌ', 'ㅊ', 'ㅍ', 'ㅠ', 'ㅜ', 'ㅡ', '10ㆍ27법난', '법률', '시행령',
]

function HighlightText({ text, keyword }) {
  if (!text || !keyword?.trim()) return text
  const q = keyword.trim()
  const idx = text.toLowerCase().indexOf(q.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  )
}

export default function App() {
  // 'home' -> 'current-laws' -> 'law-detail'
  const [screen, setScreen] = useState('home')
  const [isVietnamese, setIsVietnamese] = useState(false)

  // Global full-page zoom & fullscreen
  const [pageZoom, setPageZoom] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Virtual Korean Keyboard
  const [kbdTarget, setKbdTarget] = useState(null) // 'home' | 'list' | 'inline' | null

  // Save/Export file modal
  const [saveModal, setSaveModal] = useState(null)
  const [saveFormat, setSaveFormat] = useState('TXT')

  // Info/Comparison modal
  const [infoModal, setInfoModal] = useState(null)

  // Screen 1 states
  const [searchScope, setSearchScope] = useState('법령정보')
  const [homeQuery, setHomeQuery] = useState('')
  const [recentKeywords, setRecentKeywords] = useState(['10ㆍ27법난', '현행법령'])
  const [customShortcuts, setCustomShortcuts] = useState([])
  const [shortcutModalOpen, setShortcutModalOpen] = useState(false)
  const [newShortcutLabel, setNewShortcutLabel] = useState('')
  const [newShortcutQuery, setNewShortcutQuery] = useState('')

  // Screen 2 states
  const [listKeyword, setListKeyword] = useState('')
  const [appliedKeyword, setAppliedKeyword] = useState('')
  const [activeListTab, setActiveListTab] = useState('법령명')
  const [includeUpcoming, setIncludeUpcoming] = useState(true)
  const [pageSize, setPageSize] = useState(15)
  const [sortBy, setSortBy] = useState('조회이력')
  const [showSearchOptions, setShowSearchOptions] = useState(false)
  const [filterLawType, setFilterLawType] = useState('전체')
  const [filterMinistry, setFilterMinistry] = useState('전체')

  // Screen 3 states
  const [selectedLawId, setSelectedLawId] = useState('1027-law')
  const [filterKeyword, setFilterKeyword] = useState('')
  const [selectedHistory, setSelectedHistory] = useState('2023. 8. 8. 타법개정 (법률 제19592호)')
  const [articleFontSize, setArticleFontSize] = useState(14)
  const [tocCollapsed, setTocCollapsed] = useState(false)
  const [addendumOpen, setAddendumOpen] = useState(false)
  const [inlineFindOpen, setInlineFindOpen] = useState(false)
  const [inlineFindText, setInlineFindText] = useState('')
  const [checkedLaws, setCheckedLaws] = useState({})
  const [checkedArticles, setCheckedArticles] = useState({})
  const [favorites, setFavorites] = useState({})
  const [hanjaMode, setHanjaMode] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [jumpPageInput, setJumpPageInput] = useState('1')
  const [toast, setToast] = useState('')

  const readerRef = useRef(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const notify = (msg) => setToast(msg)

  const toggleLanguage = () => {
    const next = !isVietnamese
    setIsVietnamese(next)
    notify(next ? 'Đã chuyển sang giao diện Tiếng Việt.' : '한국어 화면으로 전환했습니다.')
  }

  const toggleBrowserFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
        notify(isVietnamese ? 'Đã bật chế độ toàn màn hình.' : '전체화면 모드로 전환했습니다.')
      } else {
        await document.exitFullscreen()
        notify(isVietnamese ? 'Đã thoát chế độ toàn màn hình.' : '전체화면 모드를 종료했습니다.')
      }
    } catch {
      notify(isVietnamese ? 'Nhấn F11 để bật toàn màn hình.' : '브라우저에서 F11 키로 전체화면을 전환할 수 있습니다.')
    }
  }

  const adjustPageZoom = (delta) => {
    setPageZoom((prev) => Math.min(150, Math.max(80, prev + delta)))
  }

  const goCurrentLaws = (presetQuery = '') => {
    setListKeyword(presetQuery)
    setAppliedKeyword(presetQuery)
    setKbdTarget(null)
    setScreen('current-laws')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openLawDetail = (lawId) => {
    const target = lawCatalog.find((item) => item.id === lawId) || lawCatalog[0]
    setSelectedLawId(target.id)
    setSelectedHistory(target.historyOptions?.[0] || '')
    setKbdTarget(null)
    setScreen('law-detail')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleHomeSearch = (e) => {
    e.preventDefault()
    const trimmed = homeQuery.trim()
    if (trimmed) {
      setRecentKeywords((prev) => [trimmed, ...prev.filter((x) => x !== trimmed)].slice(0, 6))
    }
    goCurrentLaws(trimmed)
  }

  const filteredLaws = useMemo(() => {
    const q = appliedKeyword.trim().toLowerCase()
    const rows = lawCatalog.filter((item) => {
      if (filterLawType !== '전체' && item.lawType !== filterLawType) return false
      if (filterMinistry !== '전체' && !item.ministry.includes(filterMinistry)) return false
      if (!q) return true
      const viName = translateLawName(item.name, isVietnamese).toLowerCase()
      if (activeListTab === '법령명') {
        return item.name.toLowerCase().includes(q) || viName.includes(q)
      }
      if (activeListTab === '조문내용') {
        return (
          item.name.toLowerCase().includes(q) ||
          viName.includes(q) ||
          item.articles.some((a) => a.content.toLowerCase().includes(q))
        )
      }
      if (activeListTab === '조문제목') {
        return item.articles.some((a) => (a.title || '').toLowerCase().includes(q))
      }
      return item.name.toLowerCase().includes(q) || item.ministry.toLowerCase().includes(q)
    })
    return sortBy === '공포일자순' ? [...rows].reverse() : rows
  }, [appliedKeyword, activeListTab, sortBy, filterLawType, filterMinistry, isVietnamese])

  const selectedLaw = useMemo(
    () => lawCatalog.find((item) => item.id === selectedLawId) || lawCatalog[0],
    [selectedLawId],
  )

  const sidebarLaws = useMemo(() => {
    const q = filterKeyword.trim().toLowerCase()
    if (!q) return lawCatalog
    return lawCatalog.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        translateLawName(item.name, isVietnamese).toLowerCase().includes(q),
    )
  }, [filterKeyword, isVietnamese])

  const inlineMatchCount = useMemo(() => {
    const q = inlineFindText.trim().toLowerCase()
    if (!q) return 0
    const translatedArts = selectedLaw.articles.map((a) => translateArticle(a, isVietnamese))
    const fullStr = JSON.stringify(translatedArts).toLowerCase()
    return fullStr.split(q).length - 1
  }, [inlineFindText, selectedLaw, isVietnamese])

  const scrollToArticleId = (id) => {
    setTocCollapsed(false)
    const el = document.getElementById(`detail-${id}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleCopySelectedOrAll = () => {
    const pickedIds = Object.keys(checkedArticles).filter((k) => checkedArticles[k])
    if (pickedIds.length > 0) {
      const pickedText = selectedLaw.articles
        .filter((a) => pickedIds.includes(a.id))
        .map((a) => {
          const tArt = translateArticle(a, isVietnamese)
          return `${tArt.no}${tArt.title ? `(${tArt.title})` : ''} ${tArt.content}`
        })
        .join('\n\n')
      navigator.clipboard?.writeText(pickedText).catch(() => {})
      notify(
        isVietnamese
          ? `Đã sao chép ${pickedIds.length} điều khoản.`
          : `선택한 ${pickedIds.length}개 조문을 복사했습니다.`,
      )
      return
    }
    navigator.clipboard?.writeText(readerRef.current?.innerText || '').catch(() => {})
    notify(isVietnamese ? 'Đã sao chép toàn bộ nội dung.' : '법령 본문 전체를 복사했습니다.')
  }

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      notify(isVietnamese ? 'Trình duyệt không hỗ trợ đọc giọng nói.' : '이 브라우저는 음성지원을 지원하지 않습니다.')
      return
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel()
      notify(isVietnamese ? 'Đã dừng đọc.' : '음성 읽기를 중지했습니다.')
      return
    }
    const utterance = new SpeechSynthesisUtterance(readerRef.current?.innerText || '')
    utterance.lang = isVietnamese ? 'vi-VN' : 'ko-KR'
    window.speechSynthesis.speak(utterance)
    notify(isVietnamese ? 'Đang đọc nội dung văn bản...' : '법령 본문을 음성으로 읽습니다.')
  }

  const triggerFileDownload = () => {
    if (!saveModal) return
    const ext = saveFormat.toLowerCase()
    const mime =
      ext === 'html'
        ? 'text/html;charset=utf-8'
        : ext === 'csv'
          ? 'text/csv;charset=utf-8'
          : 'text/plain;charset=utf-8'
    const payload =
      ext === 'html'
        ? `<!doctype html><html lang="${isVietnamese ? 'vi' : 'ko'}"><meta charset="utf-8"><title>${saveModal.title}</title><body><pre style="font-family:'Malgun Gothic',sans-serif;white-space:pre-wrap;">${saveModal.content}</pre></body></html>`
        : saveModal.content

    const blob = new Blob([payload], { type: mime })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${saveModal.filename}.${ext}`
    link.click()
    URL.revokeObjectURL(url)
    setSaveModal(null)
    notify(
      isVietnamese
        ? `Đã lưu tệp ${saveModal.filename}.${ext}.`
        : `${saveModal.filename}.${ext} 파일을 저장했습니다.`,
    )
  }

  const appendVirtualKey = (key) => {
    if (kbdTarget === 'home') setHomeQuery((prev) => prev + key)
    else if (kbdTarget === 'list') setListKeyword((prev) => prev + key)
    else if (kbdTarget === 'inline') setInlineFindText((prev) => prev + key)
  }

  const backspaceVirtualKey = () => {
    if (kbdTarget === 'home') setHomeQuery((prev) => prev.slice(0, -1))
    else if (kbdTarget === 'list') setListKeyword((prev) => prev.slice(0, -1))
    else if (kbdTarget === 'inline') setInlineFindText((prev) => prev.slice(0, -1))
  }

  const totalDisplayCount =
    appliedKeyword.trim() || filterLawType !== '전체' || filterMinistry !== '전체'
      ? filteredLaws.length
      : 6345

  const formatLawTitle = (name) => {
    const base = translateLawName(name, isVietnamese)
    if (!hanjaMode || isVietnamese) return base
    return base
      .replace('피해자의 명예회복 등에 관한 법률', '被害者의 名譽回復 等에 관한 法律')
      .replace('시행령', '施行令')
      .replace('특별법', '特別法')
  }

  return (
    <div className="app-shell" style={{ zoom: pageZoom / 100 }}>
      {/* Top Gov Utility Strip */}
      <div className="util-strip">
        <div className="util-strip-inner">
          <div className="gov-banner">
            <span className="kr-badge">KR</span>
            <span>{translateUiText('govBanner', isVietnamese, '이 누리집은 대한민국 공식 전자정부 누리집입니다.')}</span>
          </div>

          <div className="util-right">
            <VietnameseTranslator isVietnamese={isVietnamese} onToggle={toggleLanguage} />
            <button
              type="button"
              className="util-link"
              onClick={() =>
                setInfoModal({
                  title: isVietnamese ? 'Đăng nhập' : '국가법령정보센터 로그인',
                  body: isVietnamese
                    ? 'Đăng nhập bằng định danh số công, chứng thư số hoặc tài khoản thành viên.'
                    : '공공 디지털원패스, 공동·금융인증서 또는 일반 회원 아이디로 로그인할 수 있습니다.',
                })
              }
            >
              {translateUiText('login', isVietnamese, '로그인')}
            </button>
            <button
              type="button"
              className="util-link"
              onClick={() =>
                setInfoModal({
                  title: isVietnamese ? 'Đăng ký tài khoản' : '회원가입 안내',
                  body: isVietnamese
                    ? 'Đăng ký để lưu luật quan tâm, tủ luật cá nhân và đồng bộ lịch sử tìm kiếm.'
                    : '회원가입 후 관심법령 알림, 나만의 법령집, 최근 검색어 동기화 서비스를 이용할 수 있습니다.',
                })
              }
            >
              {translateUiText('signup', isVietnamese, '회원가입')}
            </button>
            <button
              type="button"
              className="util-link"
              onClick={() => {
                setIsVietnamese(false)
                notify('Korean Law Information Center (English)')
              }}
            >
              English
            </button>

            <div className="page-zoom-box" title="화면 전체 배율 조절">
              <button
                type="button"
                className="page-zoom-btn"
                aria-label="화면 축소"
                onClick={() => adjustPageZoom(-10)}
              >
                <Minus size={11} />
              </button>
              <button
                type="button"
                className="page-zoom-val"
                title="100%로 초기화"
                onClick={() => setPageZoom(100)}
              >
                {pageZoom}%
              </button>
              <button
                type="button"
                className="page-zoom-btn"
                aria-label="화면 확대"
                onClick={() => adjustPageZoom(10)}
              >
                <Plus size={11} />
              </button>
              <button
                type="button"
                className="page-zoom-btn"
                title={isFullscreen ? '전체화면 종료' : '전체화면 (Full Screen)'}
                aria-label="전체화면 전환"
                onClick={toggleBrowserFullscreen}
              >
                <Maximize2 size={11} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="site-header">
        <div className="site-header-inner">
          <button
            type="button"
            className="site-logo"
            onClick={() => setScreen('home')}
          >
            <span className="site-logo-emblem">
              <span className="taegeuk-mark" aria-hidden="true" />
              <span className="logo-text-wrap">
                <span className="logo-sub">{translateUiText('ministry', isVietnamese, '법제처')}</span>
                <span className="logo-main">
                  {translateUiText('centerName', isVietnamese, '국가법령정보센터')}
                </span>
              </span>
            </span>
          </button>

          <nav className="site-gnb" aria-label="주요 메뉴">
            <button
              type="button"
              className={`gnb-item ${screen === 'current-laws' || screen === 'law-detail' ? 'active' : ''}`}
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbLaws', isVietnamese, '법령')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbAdmin', isVietnamese, '행정규칙')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbForms', isVietnamese, '별표·서식')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbLocal', isVietnamese, '자치법규')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbRules', isVietnamese, '정관·규정 등')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbCases', isVietnamese, '판례·해석례 등')}
            </button>
            <button
              type="button"
              className="gnb-item"
              onClick={() => goCurrentLaws('')}
            >
              {translateUiText('gnbMore', isVietnamese, '그밖의 법령정보')}
            </button>
            <button
              type="button"
              className="gnb-menu-btn"
              aria-label="전체메뉴"
              onClick={() =>
                setInfoModal({
                  title: isVietnamese ? 'Tất cả danh mục' : '국가법령정보센터 전체메뉴',
                  body: isVietnamese
                    ? 'Luật hiện hành · Lịch sử luật · Quy định hành chính · Luật địa phương · Án lệ · Giải thích pháp luật · Điều ước'
                    : '현행법령 · 연혁법령 · 행정규칙 · 자치법규 · 판례 · 헌재결정례 · 법령해석례 · 조약 · 영문법령',
                })
              }
            >
              <Menu size={20} />
            </button>
          </nav>
        </div>
      </header>

      {/* =========================================================
          SCREEN 1: HOME
         ========================================================= */}
      {screen === 'home' && (
        <main className="home-main">
          <h1 className="home-hero-title">
            <span className="blue-accent">
              {translateUiText('heroPrefix', isVietnamese, '법제처')}
            </span>
            {isVietnamese ? ' ' : '는 우리나라의 모든 '}
            {translateUiText('heroMid', isVietnamese, '')}{' '}
            <span className="blue-accent">
              {translateUiText('heroHighlight', isVietnamese, '법령정보')}
            </span>
            {translateUiText('heroSuffix', isVietnamese, '를 제공합니다.')}
          </h1>

          <form className="home-search-row" onSubmit={handleHomeSearch}>
            <div className="home-search-pill">
              <select
                className="home-scope-select"
                value={searchScope}
                onChange={(e) => setSearchScope(e.target.value)}
                aria-label="검색 대상"
              >
                <option value="법령정보">{translateUiText('scopeAll', isVietnamese, '법령정보')}</option>
                <option value="현행법령">{translateUiText('scopeCurrent', isVietnamese, '현행법령')}</option>
                <option value="행정규칙">{translateUiText('scopeAdmin', isVietnamese, '행정규칙')}</option>
              </select>

              <div className="home-search-input-wrap">
                <input
                  type="text"
                  className="home-search-input"
                  value={homeQuery}
                  onChange={(e) => setHomeQuery(e.target.value)}
                  placeholder={translateUiText('searchPlaceholder', isVietnamese, '검색어를 입력하세요')}
                />
                <button
                  type="button"
                  className="home-kbd-btn"
                  title="한글 가상 키보드"
                  aria-label="입력도구"
                  onClick={() => setKbdTarget((prev) => (prev === 'home' ? null : 'home'))}
                >
                  <Keyboard size={18} />
                </button>
                <button
                  type="submit"
                  className="home-search-btn"
                  aria-label="검색"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="home-detail-btn"
              onClick={() => {
                setShowSearchOptions(true)
                goCurrentLaws(homeQuery)
              }}
            >
              <span>{translateUiText('detailSearch', isVietnamese, '상세검색')}</span>
              <SlidersHorizontal size={16} />
            </button>

            <button
              type="button"
              className="home-ai-btn"
              onClick={() => goCurrentLaws('10ㆍ27법난')}
            >
              {isVietnamese ? (
                <>
                  Tìm kiếm
                  <br />
                  pháp luật AI
                </>
              ) : (
                <>
                  지능형
                  <br />
                  법령검색
                </>
              )}
            </button>
          </form>

          <div className="home-recent-row">
            <span className="recent-label">
              <Clock size={14} /> {translateUiText('recentLabel', isVietnamese, '최근 검색어')}
            </span>
            {recentKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                className="recent-chip"
                onClick={() => goCurrentLaws(kw)}
              >
                {kw === '현행법령' && isVietnamese ? 'Luật hiện hành' : kw}
              </button>
            ))}
          </div>

          <div className="home-quick-icons">
            <button
              type="button"
              className="quick-tile"
              onClick={() => goCurrentLaws('')}
            >
              <span className="quick-circle">
                <Scale size={26} />
              </span>
              <span>{translateUiText('quickCurrent', isVietnamese, '현행법령')}</span>
            </button>

            <button
              type="button"
              className="quick-tile"
              onClick={() => goCurrentLaws('시행령')}
            >
              <span className="quick-circle">
                <FileText size={26} />
              </span>
              <span>{translateUiText('quickAdmin', isVietnamese, '행정규칙')}</span>
            </button>

            <button
              type="button"
              className="quick-tile"
              onClick={() => goCurrentLaws('')}
            >
              <span className="quick-circle">
                <FileText size={26} />
              </span>
              <span>{translateUiText('quickForms', isVietnamese, '별표·서식')}</span>
            </button>

            <button
              type="button"
              className="quick-tile"
              onClick={() => goCurrentLaws('')}
            >
              <span className="quick-circle">
                <FileText size={26} />
              </span>
              <span>{translateUiText('quickLocal', isVietnamese, '자치법규')}</span>
            </button>

            <button
              type="button"
              className="quick-tile"
              onClick={() => goCurrentLaws('')}
            >
              <span className="quick-circle">
                <Scale size={26} />
              </span>
              <span>{translateUiText('quickCases', isVietnamese, '판례')}</span>
            </button>

            {customShortcuts.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quick-tile"
                onClick={() => goCurrentLaws(item.query)}
              >
                <span className="quick-circle">
                  <Star size={24} />
                </span>
                <span>{item.label}</span>
              </button>
            ))}

            <button
              type="button"
              className="quick-tile"
              onClick={() => setShortcutModalOpen(true)}
            >
              <span className="quick-circle outline-tile">
                <FolderPlus size={26} />
              </span>
              <span>
                {isVietnamese ? (
                  <>
                    Thêm
                    <br />
                    lối tắt
                  </>
                ) : (
                  <>
                    바로가기
                    <br />
                    추가
                  </>
                )}
              </span>
            </button>
          </div>
        </main>
      )}

      {/* =========================================================
          SCREEN 2: CURRENT LAWS LIST
         ========================================================= */}
      {screen === 'current-laws' && (
        <main className="list-main">
          <div className="list-title-row">
            <h1 className="list-page-h1">
              {translateUiText('pageTitleCurrent', isVietnamese, '현행법령')}
            </h1>
            <div className="breadcrumb-bar">
              <button
                type="button"
                className="crumb-home-btn"
                aria-label="홈으로"
                onClick={() => setScreen('home')}
              >
                <Home size={15} />
              </button>
              <span className="crumb-sep">&gt;</span>
              <span>{translateUiText('crumbLaws', isVietnamese, '법령')}</span>
              <span className="crumb-sep">&gt;</span>
              <span className="crumb-pill">
                {translateUiText('crumbCurrent', isVietnamese, '현행법령')} <ChevronDown size={12} />
              </span>
            </div>
          </div>

          <section className="list-search-banner">
            <form
              className="list-search-box-row"
              onSubmit={(e) => {
                e.preventDefault()
                setAppliedKeyword(listKeyword)
              }}
            >
              <label className="list-search-label" htmlFor="list-kw-input">
                <span>{translateUiText('keywordLabel', isVietnamese, '검색어')}</span>
                <span className="help-circle">?</span>
              </label>

              <div className="list-search-input-wrap">
                <input
                  id="list-kw-input"
                  type="text"
                  className="list-search-input"
                  value={listKeyword}
                  onChange={(e) => setListKeyword(e.target.value)}
                  placeholder={translateUiText(
                    'keywordInputPlaceholder',
                    isVietnamese,
                    '검색어를 입력하십시오',
                  )}
                />
                <button
                  type="button"
                  className="home-kbd-btn"
                  title="한글 가상 키보드"
                  aria-label="입력기"
                  onClick={() => setKbdTarget((prev) => (prev === 'list' ? null : 'list'))}
                >
                  <Keyboard size={18} />
                </button>
              </div>
            </form>

            <div className="list-opt-toggle">
              <button
                type="button"
                className="opt-pill-btn"
                onClick={() => setShowSearchOptions((v) => !v)}
              >
                <span>
                  {showSearchOptions
                    ? translateUiText('closeOptions', isVietnamese, '검색옵션 닫기')
                    : translateUiText('openOptions', isVietnamese, '검색옵션 열기')}
                </span>
                <ChevronDown size={13} />
              </button>
            </div>

            {showSearchOptions && (
              <div className="search-options-panel">
                <label>
                  <span>{translateUiText('colType', isVietnamese, '법령종류')}</span>
                  <select
                    value={filterLawType}
                    onChange={(e) => setFilterLawType(e.target.value)}
                  >
                    <option value="전체">{isVietnamese ? 'Tất cả' : '전체'}</option>
                    <option value="법률">{translateLawType('법률', isVietnamese)}</option>
                    <option value="대통령령">{translateLawType('대통령령', isVietnamese)}</option>
                  </select>
                </label>

                <label>
                  <span>{translateUiText('colMinistry', isVietnamese, '소관부처')}</span>
                  <select
                    value={filterMinistry}
                    onChange={(e) => setFilterMinistry(e.target.value)}
                  >
                    <option value="전체">{isVietnamese ? 'Tất cả' : '전체'}</option>
                    <option value="문화체육관광부">
                      {translateMinistry('문화체육관광부', isVietnamese)}
                    </option>
                    <option value="경찰청">{translateMinistry('경찰청', isVietnamese)}</option>
                    <option value="소방청">{translateMinistry('소방청', isVietnamese)}</option>
                  </select>
                </label>
              </div>
            )}

            <div className="list-action-btns">
              <button
                type="button"
                className="btn-reset-white"
                onClick={() => {
                  setListKeyword('')
                  setAppliedKeyword('')
                  setFilterLawType('전체')
                  setFilterMinistry('전체')
                }}
              >
                {translateUiText('reset', isVietnamese, '초기화')}
              </button>
              <button
                type="button"
                className="btn-search-navy"
                onClick={() => setAppliedKeyword(listKeyword)}
              >
                {translateUiText('search', isVietnamese, '검색')}
              </button>
            </div>
          </section>

          <div className="list-type-tabs" role="tablist">
            {[
              { id: '법령명', vi: 'Tên luật' },
              { id: '조문내용', vi: 'Nội dung điều' },
              { id: '조문제목', vi: 'Tiêu đề điều' },
              { id: '부칙', vi: 'Điều khoản bổ sung' },
              { id: '제정·개정문', vi: 'Ban hành·Sửa đổi' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeListTab === tab.id}
                className={`list-type-tab ${activeListTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveListTab(tab.id)}
              >
                {isVietnamese ? tab.vi : tab.id}
              </button>
            ))}
          </div>

          <div className="list-toolbar">
            <div className="list-toolbar-left">
              <span className="total-count-text">
                {translateUiText('totalPrefix', isVietnamese, '총')}{' '}
                <span className="total-count-num">{totalDisplayCount.toLocaleString()}</span>
                {translateUiText('totalSuffix', isVietnamese, '건')}
              </span>

              <label className="checkbox-inline">
                <input
                  type="checkbox"
                  checked={includeUpcoming}
                  onChange={(e) => setIncludeUpcoming(e.target.checked)}
                />
                <span>{translateUiText('includeUpcoming', isVietnamese, '예정법령 포함')}</span>
              </label>

              <select
                className="page-size-select"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                aria-label="표시 행 수"
              >
                <option value={15}>{isVietnamese ? '15 dòng' : '15행'}</option>
                <option value={30}>{isVietnamese ? '30 dòng' : '30행'}</option>
                <option value={50}>{isVietnamese ? '50 dòng' : '50행'}</option>
              </select>

              <button
                type="button"
                className="btn-apply-small"
                onClick={() =>
                  notify(
                    isVietnamese
                      ? `Đã áp dụng hiển thị ${pageSize} dòng.`
                      : `${pageSize}행 기준으로 목록을 적용했습니다.`,
                  )
                }
              >
                {translateUiText('apply', isVietnamese, '적용')}
              </button>
            </div>

            <div className="list-toolbar-right">
              <select
                className="history-select-top"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="조회이력 정렬"
              >
                <option value="조회이력">{translateUiText('sortHistory', isVietnamese, '조회이력')}</option>
                <option value="공포일자순">{translateUiText('sortDate', isVietnamese, '공포일자순')}</option>
              </select>

              <button
                type="button"
                className="btn-save-outline"
                onClick={() => {
                  const csvRows = [
                    ['번호', '법령명', '공포일자', '법령종류', '공포번호', '시행일자', '제정·개정구분', '소관부처'].join(','),
                    ...filteredLaws.map((r) =>
                      [
                        r.no,
                        `"${translateLawName(r.name, isVietnamese)}"`,
                        r.promulgated,
                        translateLawType(r.lawType, isVietnamese),
                        r.promulgatedNo,
                        r.effective,
                        translateAmendmentType(r.amendmentType, isVietnamese),
                        `"${translateMinistry(r.ministry, isVietnamese)}"`,
                      ].join(','),
                    ),
                  ].join('\n')
                  setSaveFormat('CSV')
                  setSaveModal({
                    title: isVietnamese ? 'Lưu danh sách luật hiện hành' : '현행법령 목록 저장',
                    filename: '현행법령_검색목록',
                    content: csvRows,
                  })
                }}
              >
                <Download size={14} />
                <span>{translateUiText('save', isVietnamese, '저장')}</span>
              </button>
            </div>
          </div>

          <div className="law-table-wrap">
            <table className="law-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>{translateUiText('colNo', isVietnamese, '번호')}</th>
                  <th>{translateUiText('colName', isVietnamese, '법령명')} ⇵</th>
                  <th style={{ width: 130 }}>{translateUiText('colPromulgated', isVietnamese, '공포일자')} ⇵</th>
                  <th style={{ width: 120 }}>{translateUiText('colType', isVietnamese, '법령종류')} ⇵</th>
                  <th style={{ width: 120 }}>{translateUiText('colPromulgatedNo', isVietnamese, '공포번호')} ⇵</th>
                  <th style={{ width: 130 }}>{translateUiText('colEffective', isVietnamese, '시행일자')} ⇵</th>
                  <th style={{ width: 140 }}>{translateUiText('colAmendment', isVietnamese, '제정·개정구분')} ⇵</th>
                  <th style={{ width: 250 }}>{translateUiText('colMinistry', isVietnamese, '소관부처')} ⇵</th>
                </tr>
              </thead>
              <tbody>
                {filteredLaws.slice(0, pageSize).map((item) => (
                  <tr key={item.id}>
                    <td>{item.no}</td>
                    <td className="law-name-cell">
                      <button
                        type="button"
                        className="law-row-link"
                        onClick={() => openLawDetail(item.id)}
                      >
                        <HighlightText
                          text={translateLawName(item.name, isVietnamese)}
                          keyword={appliedKeyword}
                        />
                      </button>
                    </td>
                    <td>{item.promulgated}</td>
                    <td>{translateLawType(item.lawType, isVietnamese)}</td>
                    <td>{item.promulgatedNo}</td>
                    <td>{item.effective}</td>
                    <td>{translateAmendmentType(item.amendmentType, isVietnamese)}</td>
                    <td>{translateMinistry(item.ministry, isVietnamese)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      )}

      {/* =========================================================
          SCREEN 3: LAW DETAIL WORKBENCH
         ========================================================= */}
      {screen === 'law-detail' && (
        <main className="detail-main">
          <div className="detail-subbar">
            <div className="detail-subbar-left">
              <div className="breadcrumb-bar">
                <button
                  type="button"
                  className="crumb-home-btn"
                  aria-label="홈으로"
                  onClick={() => setScreen('home')}
                >
                  <Home size={15} />
                </button>
                <span className="crumb-sep">&gt;</span>
                <button
                  type="button"
                  style={{
                    border: 0,
                    background: 'transparent',
                    padding: 0,
                    fontSize: 13,
                    color: '#444',
                  }}
                  onClick={() => goCurrentLaws('')}
                >
                  {translateUiText('crumbLaws', isVietnamese, '법령')}
                </button>
                <span className="crumb-sep">&gt;</span>
                <button
                  type="button"
                  className="crumb-pill"
                  onClick={() => goCurrentLaws('')}
                >
                  {translateUiText('crumbCurrent', isVietnamese, '현행법령')} <ChevronDown size={12} />
                </button>
              </div>

              <div className="quick-compare-tabs">
                {[
                  {
                    label: translateUiText('reasonTab', isVietnamese, '제정·개정이유'),
                    body: isVietnamese
                      ? `[${translateLawName(selectedLaw.name, true)}] ${selectedLaw.status}\n\nNhằm phục hồi danh dự cho nạn nhân, giới Phật giáo bị ảnh hưởng bởi Sự kiện 27/10 và quy định cơ sở pháp lý về hỗ trợ y tế, xây dựng nhà tưởng niệm.`
                      : `[${selectedLaw.name}] ${selectedLaw.status}\n\n◇ 제정·개정이유 및 주요내용\n10ㆍ27법난과 관련하여 피해를 입은 사람과 불교계의 명예를 회복시키고 의료지원금 지급 및 기념사업 추진에 관한 법적 근거를 정비하려는 것임.`,
                  },
                  {
                    label: translateUiText('compare3Tab', isVietnamese, '3단비교'),
                    body: isVietnamese
                      ? `Đối chiếu 3 cấp: Luật (${translateLawName(selectedLaw.name, true)}) ↔ Nghị định ↔ Thông tư.`
                      : `[3단비교] 법률 (${selectedLaw.name}) ↔ 시행령 ↔ 시행규칙 조문별 위임 관계를 대조하여 열람할 수 있습니다.`,
                  },
                  {
                    label: translateUiText('compareOldNewTab', isVietnamese, '신구법비교'),
                    body: isVietnamese
                      ? `So sánh quy định cũ và quy định sửa đổi hiện hành (${selectedLaw.promulgated}).`
                      : `[신구법비교] 종전 규정과 현행 개정 규정(${selectedLaw.promulgated})의 변경 조문을 좌·우로 비교합니다.`,
                  },
                  {
                    label: translateUiText('systemChartTab', isVietnamese, '법령체계도'),
                    body: isVietnamese
                      ? `Sơ đồ hệ thống: Hiến pháp → Luật (${translateLawName(selectedLaw.name, true)}) → Nghị định.`
                      : `[법령체계도] 상위법(헌법) → 법률(${selectedLaw.name}) → 대통령령(시행령) 체계 계층도입니다.`,
                  },
                  {
                    label: translateUiText('compareLawTab', isVietnamese, '법령비교'),
                    body: isVietnamese
                      ? `Đối chiếu các điều khoản tương đồng giữa các văn bản pháp luật.`
                      : `[법령비교] 선택한 법령과 타 법령 간 유사 조문을 나란히 비교합니다.`,
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="compare-pill"
                    onClick={() => setInfoModal({ title: item.label, body: item.body })}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-subbar-right">
              <span className="history-label-txt">
                {translateUiText('historyLabel', isVietnamese, '연혁')}
              </span>
              <select
                className="history-select-top"
                value={selectedHistory}
                onChange={(e) => {
                  setSelectedHistory(e.target.value)
                  notify(e.target.value)
                }}
              >
                {(selectedLaw.historyOptions || []).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <div className="detail-zoom-group" title="법령 본문 글자 크기 조절">
                <button
                  type="button"
                  className="page-zoom-btn"
                  aria-label="글자 축소"
                  onClick={() => setArticleFontSize((s) => Math.max(12, s - 1))}
                >
                  <Minus size={11} />
                </button>
                <button
                  type="button"
                  className="page-zoom-val"
                  title="100%로 초기화"
                  onClick={() => setArticleFontSize(14)}
                >
                  {Math.round((articleFontSize / 14) * 100)}%
                </button>
                <button
                  type="button"
                  className="page-zoom-btn"
                  aria-label="글자 확대"
                  onClick={() => setArticleFontSize((s) => Math.min(26, s + 1))}
                >
                  <Plus size={11} />
                </button>
              </div>
            </div>
          </div>

          <div className="detail-workbench">
            {/* Left pane: 결과내검색 */}
            <aside className="result-filter-pane">
              <div className="pane-head-row">
                <span className="pane-title-bold">
                  {translateUiText('filterResultTitle', isVietnamese, '결과내검색')}
                </span>
                <button
                  type="button"
                  className="pane-mini-icon-btn"
                  title="목록으로 돌아가기"
                  aria-label="목록 전환"
                  onClick={() => goCurrentLaws('')}
                >
                  <ChevronsLeft size={13} />
                </button>
              </div>

              <div className="filter-search-box">
                <input
                  type="text"
                  value={filterKeyword}
                  onChange={(e) => setFilterKeyword(e.target.value)}
                  placeholder={translateUiText('filterPlaceholder', isVietnamese, '검색어를 입력하세요.')}
                />
                <button
                  type="button"
                  className="filter-search-btn"
                  aria-label="결과내 검색"
                  onClick={() => notify(isVietnamese ? 'Đã lọc kết quả.' : '결과내 검색을 적용했습니다.')}
                >
                  <Search size={14} />
                </button>
              </div>

              <div className="filter-law-list">
                {sidebarLaws.map((item) => {
                  const isSel = item.id === selectedLaw.id
                  return (
                    <div
                      key={item.id}
                      className={`filter-law-item ${isSel ? 'selected' : ''}`}
                      onClick={() => openLawDetail(item.id)}
                    >
                      <div className="filter-law-top">
                        <button
                          type="button"
                          className="filter-law-name"
                          onClick={(e) => {
                            e.stopPropagation()
                            openLawDetail(item.id)
                          }}
                        >
                          {translateLawName(item.name, isVietnamese)}
                        </button>
                        <input
                          type="checkbox"
                          aria-label={`${item.name} 선택`}
                          checked={!!checkedLaws[item.id]}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            setCheckedLaws((prev) => ({
                              ...prev,
                              [item.id]: e.target.checked,
                            }))
                          }
                        />
                      </div>
                      <div className="filter-law-meta">{item.status}</div>
                    </div>
                  )
                })}
              </div>

              <div className="mini-pagination">
                <div className="page-nums">
                  <button
                    type="button"
                    className="page-num-btn"
                    aria-label="처음"
                    onClick={() => {
                      setCurrentPage(1)
                      setJumpPageInput('1')
                    }}
                  >
                    <ChevronsLeft size={12} />
                  </button>
                  <button
                    type="button"
                    className="page-num-btn"
                    aria-label="이전"
                    onClick={() => {
                      const next = Math.max(1, currentPage - 1)
                      setCurrentPage(next)
                      setJumpPageInput(String(next))
                    }}
                  >
                    <ChevronLeft size={12} />
                  </button>
                  {[1, 2, 3, 4, 5].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`page-num-btn ${currentPage === p ? 'active' : ''}`}
                      onClick={() => {
                        setCurrentPage(p)
                        setJumpPageInput(String(p))
                      }}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="page-num-btn"
                    aria-label="다음"
                    onClick={() => {
                      const next = Math.min(423, currentPage + 1)
                      setCurrentPage(next)
                      setJumpPageInput(String(next))
                    }}
                  >
                    <ChevronRight size={12} />
                  </button>
                  <button
                    type="button"
                    className="page-num-btn"
                    aria-label="끝"
                    onClick={() => {
                      setCurrentPage(423)
                      setJumpPageInput('423')
                    }}
                  >
                    <ChevronsRight size={12} />
                  </button>
                </div>

                <div className="page-jump-row">
                  <input
                    type="text"
                    className="page-jump-input"
                    value={jumpPageInput}
                    onChange={(e) => setJumpPageInput(e.target.value)}
                    aria-label="이동 페이지"
                  />
                  <span>/ 423</span>
                  <button
                    type="button"
                    className="btn-collapse-all"
                    onClick={() => {
                      const num = Math.min(423, Math.max(1, Number(jumpPageInput) || 1))
                      setCurrentPage(num)
                      setJumpPageInput(String(num))
                    }}
                  >
                    {isVietnamese ? 'Đi' : '이동'}
                  </button>
                </div>
              </div>
            </aside>

            {/* Middle pane: 조문 목차 */}
            <nav className="article-toc-pane" aria-label="조문 목차">
              <div className="toc-law-heading">
                {translateLawName(selectedLaw.name, isVietnamese)}
              </div>
              <div className="toc-law-sub">{selectedLaw.status}</div>

              <div className="toc-tree-section">
                <div className="toc-tree-head">
                  <span
                    style={{ cursor: 'pointer' }}
                    onClick={() => setTocCollapsed((v) => !v)}
                  >
                    {tocCollapsed
                      ? `＋ ${translateUiText('bodyTree', isVietnamese, '본문')}`
                      : `− ${translateUiText('bodyTree', isVietnamese, '본문')}`}
                  </span>
                  <button
                    type="button"
                    className="btn-collapse-all"
                    onClick={() => setTocCollapsed((v) => !v)}
                  >
                    {tocCollapsed
                      ? translateUiText('openAllBody', isVietnamese, '본문 전체 열기')
                      : translateUiText('closeAllBody', isVietnamese, '본문 전체 닫기')}
                  </button>
                </div>

                {!tocCollapsed && (
                  <ul className="toc-article-list">
                    {selectedLaw.tocArticles.map((tocItem) => (
                      <li key={tocItem.id}>
                        <button
                          type="button"
                          className="toc-article-link"
                          onClick={() => scrollToArticleId(tocItem.id)}
                        >
                          ▸ {translateTocLabel(tocItem.label, isVietnamese)}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className="toc-book-footer"
                onClick={() => setAddendumOpen((v) => !v)}
              >
                {addendumOpen
                  ? `− ${translateUiText('addendumTree', isVietnamese, '부칙')}`
                  : `＋ ${translateUiText('addendumTree', isVietnamese, '부칙')}`}
                {addendumOpen && (
                  <div style={{ fontWeight: 400, fontSize: 11, color: '#444', marginTop: 6 }}>
                    {isVietnamese
                      ? `Điều khoản bổ sung <${selectedLaw.lawNo}, ${selectedLaw.promulgated}> Có hiệu lực kể từ ngày ban hành.`
                      : `부칙 <${selectedLaw.lawNo}, ${selectedLaw.promulgated}> 이 법은 공포한 날부터 시행한다.`}
                  </div>
                )}
              </div>
            </nav>

            {/* Right pane: 조문 본문 */}
            <section className="article-reader-pane" ref={readerRef}>
              <div className="reader-top-toolbar">
                <button
                  type="button"
                  className={`inline-find-pill ${inlineFindOpen ? 'on' : ''}`}
                  onClick={() => setInlineFindOpen((v) => !v)}
                >
                  <Search size={13} />
                  <span>{translateUiText('findInPage', isVietnamese, '화면내 검색')}</span>
                </button>

                <div className="reader-icon-actions">
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="조문 복사"
                    aria-label="조문 복사"
                    onClick={handleCopySelectedOrAll}
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="음성듣기 (TTS)"
                    aria-label="음성듣기"
                    onClick={handleSpeak}
                  >
                    <Volume2 size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="조문 전체 선택/해제"
                    aria-label="조문 전체 선택"
                    onClick={() => {
                      const hasAny = Object.values(checkedArticles).some(Boolean)
                      if (hasAny) {
                        setCheckedArticles({})
                      } else {
                        const all = {}
                        selectedLaw.articles.forEach((a) => {
                          all[a.id] = true
                        })
                        setCheckedArticles(all)
                      }
                    }}
                  >
                    <FileText size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="공유 링크 복사"
                    aria-label="공유"
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href).catch(() => {})
                      notify(
                        isVietnamese
                          ? 'Đã sao chép liên kết văn bản.'
                          : '법령 공유 주소가 클립보드에 복사되었습니다.',
                      )
                    }}
                  >
                    <Share2 size={14} />
                  </button>
                  <button
                    type="button"
                    className={`tool-sq-btn ${favorites[selectedLaw.id] ? 'on' : ''}`}
                    title="관심법령 등록"
                    aria-label="관심법령"
                    onClick={() => {
                      const next = !favorites[selectedLaw.id]
                      setFavorites((prev) => ({
                        ...prev,
                        [selectedLaw.id]: next,
                      }))
                      notify(
                        next
                          ? isVietnamese
                            ? 'Đã thêm vào luật quan tâm.'
                            : '관심법령에 등록했습니다.'
                          : isVietnamese
                            ? 'Đã bỏ khỏi luật quan tâm.'
                            : '관심법령에서 해제했습니다.',
                      )
                    }}
                  >
                    <Star size={14} />
                  </button>
                  <button
                    type="button"
                    className={`tool-sq-btn ${hanjaMode ? 'on' : ''}`}
                    title="한자 병기 변환"
                    aria-label="한자 변환"
                    onClick={() => setHanjaMode((v) => !v)}
                  >
                    <Languages size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="법령 파일 저장"
                    aria-label="저장"
                    onClick={() => {
                      setSaveFormat('TXT')
                      setSaveModal({
                        title: `${translateLawName(selectedLaw.name, isVietnamese)}`,
                        filename: selectedLaw.shortName,
                        content: `${translateLawName(selectedLaw.name, isVietnamese)}\n${selectedLaw.status}\n${selectedLaw.ministryDetail}\n\n${readerRef.current?.innerText || ''}`,
                      })
                    }}
                  >
                    <Download size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title="문서 인쇄 (Print)"
                    aria-label="인쇄"
                    onClick={() => window.print()}
                  >
                    <Printer size={14} />
                  </button>
                </div>
              </div>

              {inlineFindOpen && (
                <div className="inline-search-strip">
                  <Search size={14} />
                  <input
                    type="text"
                    value={inlineFindText}
                    onChange={(e) => setInlineFindText(e.target.value)}
                    placeholder={
                      isVietnamese
                        ? 'Tìm từ khóa trong nội dung điều khoản...'
                        : '법령 본문 내 단어 검색 (예: 위원회, 의료지원금)'
                    }
                    autoFocus
                  />
                  <span className="match-badge">
                    {inlineMatchCount}
                    {isVietnamese ? ' kết quả' : '건'}
                  </span>
                  <button
                    type="button"
                    className="btn-collapse-all"
                    title="가상 키보드"
                    onClick={() => setKbdTarget((prev) => (prev === 'inline' ? null : 'inline'))}
                  >
                    {isVietnamese ? 'Bàn phím' : '키보드'}
                  </button>
                  <button
                    type="button"
                    className="btn-collapse-all"
                    onClick={() => {
                      setInlineFindText('')
                      setInlineFindOpen(false)
                      setKbdTarget(null)
                    }}
                  >
                    <X size={13} />
                  </button>
                </div>
              )}

              <div className="reader-law-header">
                <h2 className="reader-law-title">
                  {formatLawTitle(selectedLaw.name)}
                  <span className="reader-law-abbr">
                    ({translateUiText('abbrLabel', isVietnamese, '약칭')}:{' '}
                    {translateLawName(selectedLaw.abbr, isVietnamese)})
                  </span>
                </h2>
                <div className="reader-law-status">{selectedLaw.status}</div>
              </div>

              <div className="reader-ministry-line">
                {isVietnamese
                  ? `${translateMinistry(selectedLaw.ministry, true)} · ${selectedLaw.ministryDetail}`
                  : selectedLaw.ministryDetail}
              </div>

              <div style={{ fontSize: articleFontSize }}>
                {selectedLaw.articles.map((rawArt) => {
                  const art = translateArticle(rawArt, isVietnamese)
                  return (
                    <div
                      key={art.id}
                      id={`detail-${art.id}`}
                      className="reader-article-block"
                    >
                      <div className="article-flex-row">
                        <div className="article-side-badges">
                          <button
                            type="button"
                            className="badge-side-btn"
                            title="조문연혁"
                            onClick={() =>
                              setInfoModal({
                                title: `${art.no}${art.title ? `(${art.title})` : ''}`,
                                body: `${translateLawName(selectedLaw.name, isVietnamese)} ${art.no}\n\n• ${selectedLaw.promulgated} ${selectedLaw.amendmentType} (${selectedLaw.lawNo})\n• ${selectedLaw.effective}`,
                              })
                            }
                          >
                            {isVietnamese ? 'LS' : '연'}
                          </button>
                          <button
                            type="button"
                            className="badge-side-btn"
                            title="위임·연관조문"
                            onClick={() =>
                              setInfoModal({
                                title: `${art.no}`,
                                body: `${translateLawName(selectedLaw.name, isVietnamese)} ${art.no}`,
                              })
                            }
                          >
                            {isVietnamese ? 'Lịch sử' : '연혁'}
                          </button>
                        </div>

                        <input
                          type="checkbox"
                          className="article-check"
                          aria-label={`${art.no} 선택`}
                          checked={!!checkedArticles[art.id]}
                          onChange={(e) =>
                            setCheckedArticles((prev) => ({
                              ...prev,
                              [art.id]: e.target.checked,
                            }))
                          }
                        />

                        <div className="article-main-text">
                          <p className="article-lead-line">
                            <span className="article-bold-head">
                              {art.no}
                              {art.title ? `(${art.title})` : ''}
                            </span>
                            <HighlightText text={art.content} keyword={inlineFindText} />
                            {art.note && !isVietnamese && (
                              <span className="article-amend-note">{art.note}</span>
                            )}
                          </p>

                          {art.items && (
                            <ul className="article-ho-list">
                              {art.items.map((ho) => (
                                <li key={ho.no} className="article-ho-item">
                                  <strong>{ho.no}</strong>{' '}
                                  <HighlightText text={ho.text} keyword={inlineFindText} />
                                </li>
                              ))}
                            </ul>
                          )}

                          {art.paragraphs &&
                            art.paragraphs.map((para) => (
                              <div key={para.symbol} className="article-para-block">
                                <p className="article-lead-line">
                                  <HighlightText
                                    text={`${para.symbol} ${para.text}`}
                                    keyword={inlineFindText}
                                  />
                                  {para.note && !isVietnamese && (
                                    <span className="article-amend-note">{para.note}</span>
                                  )}
                                </p>
                                {para.items && (
                                  <ul className="article-ho-list">
                                    {para.items.map((ho) => (
                                      <li key={ho.no} className="article-ho-item">
                                        {ho.no}{' '}
                                        <HighlightText text={ho.text} keyword={inlineFindText} />
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>
        </main>
      )}

      {/* Virtual Korean Keyboard */}
      {kbdTarget && (
        <div className="kbd-floating" role="dialog" aria-label="한글 가상 키보드">
          <div className="modal-header" style={{ marginBottom: 6, paddingBottom: 6 }}>
            <h3>{isVietnamese ? 'Bàn phím tiếng Hàn' : '한글·법령 입력기'}</h3>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setKbdTarget(null)}
              aria-label="닫기"
            >
              <X size={16} />
            </button>
          </div>
          <div className="kbd-keys-grid">
            {KOREAN_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                className={`kbd-key ${k.length > 2 ? 'wide' : ''}`}
                onClick={() => appendVirtualKey(k)}
              >
                {k}
              </button>
            ))}
            <button
              type="button"
              className="kbd-key wide"
              onClick={() => appendVirtualKey(' ')}
            >
              {isVietnamese ? 'Dấu cách' : '띄어쓰기'}
            </button>
            <button
              type="button"
              className="kbd-key wide"
              onClick={backspaceVirtualKey}
            >
              {isVietnamese ? '← Xóa' : '← 지우기'}
            </button>
          </div>
        </div>
      )}

      {/* Save File Modal */}
      {saveModal && (
        <div className="modal-overlay" onClick={() => setSaveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{saveModal.title}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSaveModal(null)}
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 13, color: '#555' }}>
              {isVietnamese ? 'Chọn định dạng tệp cần lưu:' : '저장할 문서 형식을 선택하십시오.'}
            </p>
            <div className="format-selector-grid">
              {['HWP', 'PDF', 'DOC', 'TXT', 'HTML', 'CSV'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  className={`format-choice-btn ${saveFormat === fmt ? 'active' : ''}`}
                  onClick={() => setSaveFormat(fmt)}
                >
                  {fmt}
                </button>
              ))}
            </div>
            <div className="modal-footer-btns">
              <button
                type="button"
                className="btn-reset-white"
                onClick={() => setSaveModal(null)}
              >
                {isVietnamese ? 'Hủy' : '취소'}
              </button>
              <button
                type="button"
                className="btn-search-navy"
                onClick={triggerFileDownload}
              >
                {isVietnamese ? 'Tải xuống' : '다운로드'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Shortcut Modal */}
      {shortcutModalOpen && (
        <div className="modal-overlay" onClick={() => setShortcutModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{translateUiText('quickAdd', isVietnamese, '바로가기 추가')}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setShortcutModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form
              className="modal-form-grid"
              onSubmit={(e) => {
                e.preventDefault()
                if (!newShortcutLabel.trim()) return
                setCustomShortcuts((prev) => [
                  ...prev,
                  {
                    id: Date.now(),
                    label: newShortcutLabel.trim(),
                    query: newShortcutQuery.trim(),
                  },
                ])
                setNewShortcutLabel('')
                setNewShortcutQuery('')
                setShortcutModalOpen(false)
              }}
            >
              <label className="modal-field">
                <span>{isVietnamese ? 'Tên lối tắt' : '바로가기 이름'}</span>
                <input
                  type="text"
                  value={newShortcutLabel}
                  onChange={(e) => setNewShortcutLabel(e.target.value)}
                  placeholder="예: 10ㆍ27법난법"
                  required
                />
              </label>
              <label className="modal-field">
                <span>{isVietnamese ? 'Từ khóa tìm kiếm (tùy chọn)' : '연결 검색어 (선택)'}</span>
                <input
                  type="text"
                  value={newShortcutQuery}
                  onChange={(e) => setNewShortcutQuery(e.target.value)}
                  placeholder="예: 10ㆍ27법난"
                />
              </label>
              <div className="modal-footer-btns">
                <button
                  type="button"
                  className="btn-reset-white"
                  onClick={() => setShortcutModalOpen(false)}
                >
                  {isVietnamese ? 'Hủy' : '취소'}
                </button>
                <button type="submit" className="btn-search-navy">
                  {isVietnamese ? 'Thêm' : '추가'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Info / Comparison Modal */}
      {infoModal && (
        <div className="modal-overlay" onClick={() => setInfoModal(null)}>
          <div className="modal-card wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{infoModal.title}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setInfoModal(null)}
              >
                <X size={18} />
              </button>
            </div>
            <pre
              style={{
                margin: 0,
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit',
                fontSize: 13,
                lineHeight: 1.7,
                color: '#222',
              }}
            >
              {infoModal.body}
            </pre>
            <div className="modal-footer-btns">
              <button
                type="button"
                className="btn-search-navy"
                onClick={() => setInfoModal(null)}
              >
                {isVietnamese ? 'Đóng' : '닫기'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  )
}