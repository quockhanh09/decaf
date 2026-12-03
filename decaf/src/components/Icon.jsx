export function Icon({ name, size = 16 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true' }
  switch (name) {
    case 'search':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" /></svg>)
    case 'minus':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" strokeLinecap="round" /></svg>)
    case 'plus':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>)
    case 'save':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 3h11l3 3v15H5z" strokeLinejoin="round" /><path d="M8 3v6h7V3M8 21v-7h8v7" strokeLinejoin="round" /></svg>)
    case 'copy':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" strokeLinecap="round" /></svg>)
    case 'voice':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9v6h4l5 4V5L8 9z" strokeLinejoin="round" /><path d="M17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13" strokeLinecap="round" /></svg>)
    case 'braille':
      return (<svg {...p} fill="currentColor"><circle cx="8" cy="6" r="1.6" /><circle cx="8" cy="12" r="1.6" /><circle cx="8" cy="18" r="1.6" /><circle cx="16" cy="6" r="1.6" /><circle cx="16" cy="12" r="1.6" /><circle cx="16" cy="18" r="1.6" /></svg>)
    case 'share':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>)
    case 'star':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="m12 3 2.7 5.7 6.3.9-4.5 4.4 1 6.2L12 17.8 6.5 20.2l1-6.2L3 9.6l6.3-.9z" strokeLinejoin="round" /></svg>)
    case 'hanja':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" /></svg>)
    case 'download':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" strokeLinecap="round" strokeLinejoin="round" /></svg>)
    case 'file':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2h8l4 4v16H6z" strokeLinejoin="round" /><path d="M14 2v4h4" strokeLinejoin="round" /></svg>)
    case 'print':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 8V3h10v5M7 18H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" strokeLinejoin="round" /><rect x="7" y="14" width="10" height="7" /></svg>)
    case 'chevron':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>)
    case 'close':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /></svg>)
    case 'up':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 15 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>)
    case 'down':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>)
    case 'list':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" strokeLinecap="round" /></svg>)
    case 'home':
      return (<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 11 9-8 9 8" strokeLinejoin="round" /><path d="M5 10v10h14V10" strokeLinejoin="round" /></svg>)
    default:
      return null
  }
}