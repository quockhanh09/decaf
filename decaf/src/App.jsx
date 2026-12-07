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
  translateLegalMetadata,
  translateMinistry,
  translateTocLabel,
  translateUiText,
} from './components/VietnameseTranslator.jsx'
import { lawCatalog } from './data/law.js'
import './App.css'

const INPUT_KEYS = [
  'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g',
  'h', 'i', 'k', 'l', 'm', 'n', 'o', 'ô', 'ơ', 'p',
  'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y',
  'Sự kiện 27/10', 'Luật', 'Nghị định',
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
  const [isVietnamese, setIsVietnamese] = useState(true)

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
  const [recentKeywords, setRecentKeywords] = useState(['Sự kiện 27/10', 'Luật hiện hành'])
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
    notify(next ? 'Đã chuyển sang giao diện tiếng Việt.' : 'Switched to English.')
  }

  const toggleBrowserFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
        notify(isVietnamese ? 'Đã bật chế độ toàn màn hình.' : 'Full-screen mode enabled.')
      } else {
        await document.exitFullscreen()
        notify(isVietnamese ? 'Đã thoát chế độ toàn màn hình.' : 'Full-screen mode disabled.')
      }
    } catch {
      notify(isVietnamese ? 'Nhấn F11 để bật toàn màn hình.' : 'Press F11 to use full-screen mode.')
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
          : `Copied ${pickedIds.length} selected article(s).`,
      )
      return
    }
    navigator.clipboard?.writeText(readerRef.current?.innerText || '').catch(() => {})
    notify(isVietnamese ? 'Đã sao chép toàn bộ nội dung.' : 'Copied the complete document.')
  }

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      notify(isVietnamese ? 'Trình duyệt không hỗ trợ đọc giọng nói.' : 'This browser does not support text-to-speech.')
      return
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel()
      notify(isVietnamese ? 'Đã dừng đọc.' : 'Stopped reading.')
      return
    }
    const utterance = new SpeechSynthesisUtterance(readerRef.current?.innerText || '')
    utterance.lang = isVietnamese ? 'vi-VN' : 'en-US'
    window.speechSynthesis.speak(utterance)
    notify(isVietnamese ? 'Đang đọc nội dung văn bản...' : 'Reading the document aloud...')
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
        ? `<!doctype html><html lang="${isVietnamese ? 'vi' : 'en'}"><meta charset="utf-8"><title>${saveModal.title}</title><body><pre style="font-family:system-ui,sans-serif;white-space:pre-wrap;">${saveModal.content}</pre></body></html>`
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
        : `Saved ${saveModal.filename}.${ext}.`,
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
            <span>{translateUiText('govBanner', isVietnamese)}</span>
          </div>

          <div className="util-right">
            <VietnameseTranslator isVietnamese={isVietnamese} onToggle={toggleLanguage} />
            <button
              type="button"
              className="util-link"
              onClick={() =>
                setInfoModal({
                  title: isVietnamese ? 'Đăng nhập' : 'National Law Information Center sign-in',
                  body: isVietnamese
                    ? 'Đăng nhập bằng định danh số công, chứng thư số hoặc tài khoản thành viên.'
                    : 'Sign in with Digital OnePass, a public or banking certificate, or a member account.',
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
                  title: isVietnamese ? 'Đăng ký tài khoản' : 'Create an account',
                  body: isVietnamese
                    ? 'Đăng ký để lưu luật quan tâm, tủ luật cá nhân và đồng bộ lịch sử tìm kiếm.'
                    : 'Create an account to save favorite laws, build a personal collection, and sync search history.',
                })
              }
            >
              {translateUiText('signup', isVietnamese, '회원가입')}
            </button>
            <div className="page-zoom-box" title={isVietnamese ? 'Điều chỉnh tỷ lệ trang' : 'Adjust page zoom'}>
              <button
                type="button"
                className="page-zoom-btn"
                aria-label={isVietnamese ? 'Thu nhỏ trang' : 'Zoom out'}
                onClick={() => adjustPageZoom(-10)}
              >
                <Minus size={11} />
              </button>
              <button
                type="button"
                className="page-zoom-val"
                title={isVietnamese ? 'Đặt lại tỷ lệ 100%' : 'Reset zoom to 100%'}
                onClick={() => setPageZoom(100)}
              >
                {pageZoom}%
              </button>
              <button
                type="button"
                className="page-zoom-btn"
                aria-label={isVietnamese ? 'Phóng to trang' : 'Zoom in'}
                onClick={() => adjustPageZoom(10)}
              >
                <Plus size={11} />
              </button>
              <button
                type="button"
                className="page-zoom-btn"
                title={isVietnamese
                  ? isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'
                  : isFullscreen ? 'Exit full screen' : 'Full screen'}
                aria-label={isVietnamese ? 'Chuyển toàn màn hình' : 'Toggle full screen'}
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
                <span className="logo-sub">{translateUiText('ministry', isVietnamese)}</span>
                <span className="logo-main">
                  {translateUiText('centerName', isVietnamese)}
                </span>
              </span>
            </span>
          </button>

          <nav className="site-gnb" aria-label={isVietnamese ? 'Menu chính' : 'Main navigation'}>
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
              aria-label={isVietnamese ? 'Tất cả danh mục' : 'All categories'}
              onClick={() =>
                setInfoModal({
                  title: isVietnamese ? 'Tất cả danh mục' : 'All categories',
                  body: isVietnamese
                    ? 'Luật hiện hành · Lịch sử luật · Quy định hành chính · Luật địa phương · Án lệ · Giải thích pháp luật · Điều ước'
                    : 'Current laws · Historical laws · Administrative rules · Local regulations · Cases · Legal interpretations · Treaties · English legislation',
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
            {' '}
            {translateUiText('heroMid', isVietnamese)}{' '}
            <span className="blue-accent">
              {translateUiText('heroHighlight', isVietnamese)}
            </span>
            {translateUiText('heroSuffix', isVietnamese)}
          </h1>

          <form className="home-search-row" onSubmit={handleHomeSearch}>
            <div className="home-search-pill">
              <select
                className="home-scope-select"
                value={searchScope}
                onChange={(e) => setSearchScope(e.target.value)}
                aria-label={isVietnamese ? 'Phạm vi tìm kiếm' : 'Search scope'}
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
                  title={isVietnamese ? 'Bàn phím tiếng Việt' : 'Vietnamese keyboard'}
                  aria-label={isVietnamese ? 'Công cụ nhập' : 'Input tools'}
                  onClick={() => setKbdTarget((prev) => (prev === 'home' ? null : 'home'))}
                >
                  <Keyboard size={18} />
                </button>
                <button
                  type="submit"
                  className="home-search-btn"
                  aria-label={isVietnamese ? 'Tìm kiếm' : 'Search'}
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
              onClick={() => goCurrentLaws('Sự kiện 27/10')}
            >
              {isVietnamese ? (
                <>
                  Tìm kiếm
                  <br />
                  pháp luật AI
                </>
              ) : (
                <>
                  AI legal
                  <br />
                  search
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
                {kw === '현행법령' ? translateUiText('scopeCurrent', isVietnamese) : kw}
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
              onClick={() => goCurrentLaws(isVietnamese ? 'Nghị định' : 'Decree')}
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
                    Add
                    <br />
                    shortcut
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
                aria-label={isVietnamese ? 'Về trang chủ' : 'Go home'}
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
                  title={isVietnamese ? 'Bàn phím tiếng Việt' : 'Vietnamese keyboard'}
                  aria-label={isVietnamese ? 'Công cụ nhập' : 'Input tools'}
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
                    <option value="전체">{isVietnamese ? 'Tất cả' : 'All'}</option>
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
                    <option value="전체">{isVietnamese ? 'Tất cả' : 'All'}</option>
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
              { id: '법령명', vi: 'Tên luật', en: 'Law name' },
              { id: '조문내용', vi: 'Nội dung điều', en: 'Article content' },
              { id: '조문제목', vi: 'Tiêu đề điều', en: 'Article title' },
              { id: '부칙', vi: 'Điều khoản bổ sung', en: 'Supplementary provisions' },
              { id: '제정·개정문', vi: 'Ban hành·Sửa đổi', en: 'Enactment & amendment' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeListTab === tab.id}
                className={`list-type-tab ${activeListTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveListTab(tab.id)}
              >
                {isVietnamese ? tab.vi : tab.en}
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
                aria-label={isVietnamese ? 'Số dòng hiển thị' : 'Rows per page'}
              >
                <option value={15}>{isVietnamese ? '15 dòng' : '15 rows'}</option>
                <option value={30}>{isVietnamese ? '30 dòng' : '30 rows'}</option>
                <option value={50}>{isVietnamese ? '50 dòng' : '50 rows'}</option>
              </select>

              <button
                type="button"
                className="btn-apply-small"
                onClick={() =>
                  notify(
                    isVietnamese
                      ? `Đã áp dụng hiển thị ${pageSize} dòng.`
                      : `Applied a ${pageSize}-row page size.`,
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
                aria-label={isVietnamese ? 'Sắp xếp lịch sử' : 'Sort by history'}
              >
                <option value="조회이력">{translateUiText('sortHistory', isVietnamese, '조회이력')}</option>
                <option value="공포일자순">{translateUiText('sortDate', isVietnamese, '공포일자순')}</option>
              </select>

              <button
                type="button"
                className="btn-save-outline"
                onClick={() => {
                  const csvRows = [
                    (isVietnamese
                      ? ['STT', 'Tên văn bản', 'Ngày ban hành', 'Loại văn bản', 'Số ban hành', 'Ngày hiệu lực', 'Phân loại sửa đổi', 'Cơ quan chủ quản']
                      : ['No.', 'Document title', 'Promulgated', 'Type', 'Number', 'Effective date', 'Amendment type', 'Agency']
                    ).join(','),
                    ...filteredLaws.map((r) =>
                      [
                        r.no,
                        `"${translateLawName(r.name, isVietnamese)}"`,
                        r.promulgated,
                        translateLawType(r.lawType, isVietnamese),
                        translateLegalMetadata(r.promulgatedNo, isVietnamese),
                        r.effective,
                        translateAmendmentType(r.amendmentType, isVietnamese),
                        `"${translateMinistry(r.ministry, isVietnamese)}"`,
                      ].join(','),
                    ),
                  ].join('\n')
                  setSaveFormat('CSV')
                  setSaveModal({
                    title: isVietnamese ? 'Lưu danh sách luật hiện hành' : 'Save current legislation list',
                    filename: isVietnamese ? 'danh-sach-luat-hien-hanh' : 'current-legislation-list',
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
                    <td>{translateLegalMetadata(item.promulgatedNo, isVietnamese)}</td>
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
                  aria-label={isVietnamese ? 'Về trang chủ' : 'Go home'}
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
                      ? `[${translateLawName(selectedLaw.name, true)}] ${translateLegalMetadata(selectedLaw.status, true)}\n\nNhằm phục hồi danh dự cho nạn nhân và quy định cơ sở pháp lý cho các chương trình hỗ trợ liên quan.`
                      : `[${translateLawName(selectedLaw.name, false)}] ${translateLegalMetadata(selectedLaw.status, false)}\n\nReason for enactment/amendment\nEstablishes the legal basis for restoring victims' honor and related public support programs.`,
                  },
                  {
                    label: translateUiText('compare3Tab', isVietnamese, '3단비교'),
                    body: isVietnamese
                      ? `Đối chiếu 3 cấp: Luật (${translateLawName(selectedLaw.name, true)}) ↔ Nghị định ↔ Thông tư.`
                      : `Three-level comparison: Act (${translateLawName(selectedLaw.name, false)}) ↔ Enforcement decree ↔ Enforcement rules.`,
                  },
                  {
                    label: translateUiText('compareOldNewTab', isVietnamese, '신구법비교'),
                    body: isVietnamese
                      ? `So sánh quy định cũ và quy định sửa đổi hiện hành (${selectedLaw.promulgated}).`
                      : `Compare previous provisions with the current amended provisions (${selectedLaw.promulgated}) side by side.`,
                  },
                  {
                    label: translateUiText('systemChartTab', isVietnamese, '법령체계도'),
                    body: isVietnamese
                      ? `Sơ đồ hệ thống: Hiến pháp → Luật (${translateLawName(selectedLaw.name, true)}) → Nghị định.`
                      : `Legislative hierarchy: Constitution → Act (${translateLawName(selectedLaw.name, false)}) → Presidential decree.`,
                  },
                  {
                    label: translateUiText('compareLawTab', isVietnamese, '법령비교'),
                    body: isVietnamese
                      ? `Đối chiếu các điều khoản tương đồng giữa các văn bản pháp luật.`
                      : 'Compare similar provisions between the selected legislation and other documents.',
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
                  notify(translateLegalMetadata(e.target.value, isVietnamese))
                }}
              >
                {(selectedLaw.historyOptions || []).map((opt) => (
                  <option key={opt} value={opt}>
                    {translateLegalMetadata(opt, isVietnamese)}
                  </option>
                ))}
              </select>

              <div className="detail-zoom-group" title={isVietnamese ? 'Điều chỉnh cỡ chữ nội dung' : 'Adjust document font size'}>
                <button
                  type="button"
                  className="page-zoom-btn"
                  aria-label={isVietnamese ? 'Giảm cỡ chữ' : 'Decrease font size'}
                  onClick={() => setArticleFontSize((s) => Math.max(12, s - 1))}
                >
                  <Minus size={11} />
                </button>
                <button
                  type="button"
                  className="page-zoom-val"
                  title={isVietnamese ? 'Đặt lại cỡ chữ 100%' : 'Reset font size to 100%'}
                  onClick={() => setArticleFontSize(14)}
                >
                  {Math.round((articleFontSize / 14) * 100)}%
                </button>
                <button
                  type="button"
                  className="page-zoom-btn"
                  aria-label={isVietnamese ? 'Tăng cỡ chữ' : 'Increase font size'}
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
                  title={isVietnamese ? 'Quay lại danh sách' : 'Back to list'}
                  aria-label={isVietnamese ? 'Chuyển danh sách' : 'Toggle list'}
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
                  aria-label={isVietnamese ? 'Tìm trong kết quả' : 'Search within results'}
                  onClick={() => notify(isVietnamese ? 'Đã lọc kết quả.' : 'Search filter applied.')}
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
                          aria-label={`${isVietnamese ? 'Chọn' : 'Select'} ${translateLawName(item.name, isVietnamese)}`}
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
                      <div className="filter-law-meta">{translateLegalMetadata(item.status, isVietnamese)}</div>
                    </div>
                  )
                })}
              </div>

              <div className="mini-pagination">
                <div className="page-nums">
                  <button
                    type="button"
                    className="page-num-btn"
                    aria-label={isVietnamese ? 'Trang đầu' : 'First page'}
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
                    aria-label={isVietnamese ? 'Trang trước' : 'Previous page'}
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
                    aria-label={isVietnamese ? 'Trang sau' : 'Next page'}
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
                    aria-label={isVietnamese ? 'Trang cuối' : 'Last page'}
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
                    aria-label={isVietnamese ? 'Nhập số trang' : 'Page to go to'}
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
                    {isVietnamese ? 'Đi' : 'Go'}
                  </button>
                </div>
              </div>
            </aside>

            {/* Middle pane: 조문 목차 */}
            <nav className="article-toc-pane" aria-label={isVietnamese ? 'Mục lục điều khoản' : 'Article table of contents'}>
              <div className="toc-law-heading">
                {translateLawName(selectedLaw.name, isVietnamese)}
              </div>
              <div className="toc-law-sub">{translateLegalMetadata(selectedLaw.status, isVietnamese)}</div>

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
                      ? `Điều khoản bổ sung <${translateLegalMetadata(selectedLaw.lawNo, true)}, ${selectedLaw.promulgated}> Có hiệu lực kể từ ngày ban hành.`
                      : `Supplementary provisions <${translateLegalMetadata(selectedLaw.lawNo, false)}, ${selectedLaw.promulgated}> This law takes effect on the date of promulgation.`}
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
                    title={isVietnamese ? 'Sao chép điều khoản' : 'Copy article'}
                    aria-label={isVietnamese ? 'Sao chép điều khoản' : 'Copy article'}
                    onClick={handleCopySelectedOrAll}
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title={isVietnamese ? 'Đọc bằng giọng nói' : 'Read aloud'}
                    aria-label={isVietnamese ? 'Đọc bằng giọng nói' : 'Read aloud'}
                    onClick={handleSpeak}
                  >
                    <Volume2 size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title={isVietnamese ? 'Chọn/Bỏ chọn toàn bộ điều khoản' : 'Select/deselect all articles'}
                    aria-label={isVietnamese ? 'Chọn toàn bộ điều khoản' : 'Select all articles'}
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
                    title={isVietnamese ? 'Sao chép liên kết chia sẻ' : 'Copy share link'}
                    aria-label={isVietnamese ? 'Chia sẻ' : 'Share'}
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href).catch(() => {})
                      notify(
                        isVietnamese
                          ? 'Đã sao chép liên kết văn bản.'
                          : 'Document link copied to the clipboard.',
                      )
                    }}
                  >
                    <Share2 size={14} />
                  </button>
                  <button
                    type="button"
                    className={`tool-sq-btn ${favorites[selectedLaw.id] ? 'on' : ''}`}
                    title={isVietnamese ? 'Lưu luật quan tâm' : 'Save as favorite'}
                    aria-label={isVietnamese ? 'Luật quan tâm' : 'Favorite law'}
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
                            : 'Added to favorite laws.'
                          : isVietnamese
                            ? 'Đã bỏ khỏi luật quan tâm.'
                            : 'Removed from favorite laws.',
                      )
                    }}
                  >
                    <Star size={14} />
                  </button>
                  <button
                    type="button"
                    className={`tool-sq-btn ${hanjaMode ? 'on' : ''}`}
                    title={isVietnamese ? 'Hiển thị dạng nguyên văn' : 'Show source form'}
                    aria-label={isVietnamese ? 'Dạng nguyên văn' : 'Source form'}
                    onClick={() => setHanjaMode((v) => !v)}
                  >
                    <Languages size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title={isVietnamese ? 'Lưu văn bản' : 'Save document'}
                    aria-label={isVietnamese ? 'Lưu' : 'Save'}
                    onClick={() => {
                      setSaveFormat('TXT')
                      setSaveModal({
                        title: `${translateLawName(selectedLaw.name, isVietnamese)}`,
                        filename: translateLawName(selectedLaw.shortName, isVietnamese),
                        content: `${translateLawName(selectedLaw.name, isVietnamese)}\n${translateLegalMetadata(selectedLaw.status, isVietnamese)}\n${translateLegalMetadata(selectedLaw.ministryDetail, isVietnamese)}\n\n${readerRef.current?.innerText || ''}`,
                      })
                    }}
                  >
                    <Download size={14} />
                  </button>
                  <button
                    type="button"
                    className="tool-sq-btn"
                    title={isVietnamese ? 'In tài liệu' : 'Print document'}
                    aria-label={isVietnamese ? 'In' : 'Print'}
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
                        : 'Search for a term in the document...'
                    }
                    autoFocus
                  />
                  <span className="match-badge">
                    {inlineMatchCount}
                    {isVietnamese ? ' kết quả' : ' matches'}
                  </span>
                  <button
                    type="button"
                    className="btn-collapse-all"
                    title={isVietnamese ? 'Bàn phím ảo' : 'Virtual keyboard'}
                    onClick={() => setKbdTarget((prev) => (prev === 'inline' ? null : 'inline'))}
                  >
                    {isVietnamese ? 'Bàn phím' : 'Keyboard'}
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
                <div className="reader-law-status">{translateLegalMetadata(selectedLaw.status, isVietnamese)}</div>
              </div>

              <div className="reader-ministry-line">
                {isVietnamese
                  ? `${translateMinistry(selectedLaw.ministry, true)} · ${translateLegalMetadata(selectedLaw.ministryDetail, true)}`
                  : `${translateMinistry(selectedLaw.ministry, false)} · ${translateLegalMetadata(selectedLaw.ministryDetail, false)}`}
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
                            title={isVietnamese ? 'Thông tin lịch sử điều khoản' : 'Article history'}
                            onClick={() =>
                              setInfoModal({
                                title: `${art.no}${art.title ? `(${art.title})` : ''}`,
                                body: `${translateLawName(selectedLaw.name, isVietnamese)} ${art.no}\n\n• ${selectedLaw.promulgated} ${translateAmendmentType(selectedLaw.amendmentType, isVietnamese)} (${translateLegalMetadata(selectedLaw.lawNo, isVietnamese)})\n• ${selectedLaw.effective}`,
                              })
                            }
                          >
                            {isVietnamese ? 'LS' : 'History'}
                          </button>
                          <button
                            type="button"
                            className="badge-side-btn"
                            title={isVietnamese ? 'Điều khoản liên quan' : 'Related provisions'}
                            onClick={() =>
                              setInfoModal({
                                title: `${art.no}`,
                                body: `${translateLawName(selectedLaw.name, isVietnamese)} ${art.no}`,
                              })
                            }
                          >
                            {isVietnamese ? 'Liên quan' : 'Related'}
                          </button>
                        </div>

                        <input
                          type="checkbox"
                          className="article-check"
                          aria-label={`${isVietnamese ? 'Chọn' : 'Select'} ${art.no}`}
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

      {/* Virtual Vietnamese Keyboard */}
      {kbdTarget && (
        <div className="kbd-floating" role="dialog" aria-label={isVietnamese ? 'Bàn phím tiếng Việt' : 'Vietnamese keyboard'}>
          <div className="modal-header" style={{ marginBottom: 6, paddingBottom: 6 }}>
            <h3>{isVietnamese ? 'Bàn phím tiếng Việt' : 'Vietnamese keyboard'}</h3>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setKbdTarget(null)}
              aria-label={isVietnamese ? 'Đóng' : 'Close'}
            >
              <X size={16} />
            </button>
          </div>
          <div className="kbd-keys-grid">
            {INPUT_KEYS.map((k) => (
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
              {isVietnamese ? 'Dấu cách' : 'Space'}
            </button>
            <button
              type="button"
              className="kbd-key wide"
              onClick={backspaceVirtualKey}
            >
              {isVietnamese ? '← Xóa' : '← Delete'}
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
              {isVietnamese ? 'Chọn định dạng tệp cần lưu:' : 'Select a file format:'}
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
                {isVietnamese ? 'Hủy' : 'Cancel'}
              </button>
              <button
                type="button"
                className="btn-search-navy"
                onClick={triggerFileDownload}
              >
                {isVietnamese ? 'Tải xuống' : 'Download'}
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
                <span>{isVietnamese ? 'Tên lối tắt' : 'Shortcut name'}</span>
                <input
                  type="text"
                  value={newShortcutLabel}
                  onChange={(e) => setNewShortcutLabel(e.target.value)}
                  placeholder={isVietnamese ? 'Ví dụ: Luật Sự kiện 27/10' : 'Example: October 27 Incident Act'}
                  required
                />
              </label>
              <label className="modal-field">
                <span>{isVietnamese ? 'Từ khóa tìm kiếm (tùy chọn)' : 'Search term (optional)'}</span>
                <input
                  type="text"
                  value={newShortcutQuery}
                  onChange={(e) => setNewShortcutQuery(e.target.value)}
                  placeholder={isVietnamese ? 'Ví dụ: Sự kiện 27/10' : 'Example: October 27 Incident'}
                />
              </label>
              <div className="modal-footer-btns">
                <button
                  type="button"
                  className="btn-reset-white"
                  onClick={() => setShortcutModalOpen(false)}
                >
                  {isVietnamese ? 'Hủy' : 'Cancel'}
                </button>
                <button type="submit" className="btn-search-navy">
                  {isVietnamese ? 'Thêm' : 'Add'}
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
                {isVietnamese ? 'Đóng' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  )
}