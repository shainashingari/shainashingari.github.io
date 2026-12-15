/* Shaina Shingari portfolio */
window.IMG={"contact": "assets/img/contact.webp", "mb_apple": "assets/img/mb-apple.webp", "quicktime": "assets/img/quicktime.webp", "tldr": "assets/img/tldr.webp", "safari_win": "assets/img/safari-win.webp", "breakdown": "assets/img/breakdown.webp", "blankdoc": "assets/img/blankdoc.webp", "folder": "assets/img/folder.webp", "trashcan": "assets/img/trashcan.webp", "dock_finder": "assets/img/dock-finder.webp", "dock_launchpad": "assets/img/dock-launchpad.webp", "dock_safari": "assets/img/dock-safari.webp", "dock_messages": "assets/img/dock-messages.webp", "dock_mail": "assets/img/dock-mail.webp", "dock_maps": "assets/img/dock-maps.webp", "dock_photos": "assets/img/dock-photos.webp", "dock_facetime": "assets/img/dock-facetime.webp", "dock_calendar": "assets/img/dock-calendar.webp", "dock_contacts": "assets/img/dock-contacts.webp", "dock_reminders": "assets/img/dock-reminders.webp", "dock_notes": "assets/img/dock-notes.webp", "dock_tv": "assets/img/dock-tv.webp", "dock_music": "assets/img/dock-music.webp", "dock_podcasts": "assets/img/dock-podcasts.webp", "dock_appstore": "assets/img/dock-appstore.webp", "dock_settings": "assets/img/dock-settings.webp", "dock_folder": "assets/img/dock-folder.webp", "dock_trash": "assets/img/dock-trash.webp"};window.IMGLIFT={"trashcan": -7, "blankdoc": -5, "tldr": -5, "safari_win": -1, "breakdown": -2};window.IMGH={"folder": 56, "trashcan": 66, "blankdoc": 60, "tldr": 60, "safari_win": 52, "breakdown": 54};
const {
  useState,
  useRef,
  useEffect,
  useCallback
} = React;

/* ---------- data ---------- */
const DOCK = [['finder', 238, true], ['launchpad', 290], ['safari', 343], ['messages', 397], ['mail', 449], ['maps', 503], ['photos', 556, true], ['facetime', 608], ['calendar', 661], ['contacts', 714, true], ['reminders', 767], ['notes', 820], ['tv', 873], ['music', 926], ['podcasts', 979], ['appstore', 1032], ['settings', 1085], ['folder', 1162, true], ['trash', 1215, true]];
const DOCK_LEFT = 209; // dock bar spans 209..1245
const DOCK_W = 1036;
const SIDEBAR_TOP = [['work', 'Work'], ['about', 'About Me'], ['resume', 'Resume'], ['trash', 'Trash']];
const SIDEBAR_PROJ = [["p1", "Brandbook"], ["p2", "Motion"], ["p3", "Website"], ["p4", "Email Designs"]];
const FOLDERS = {
  work: {
    title: 'Work',
    sub: 'Recent Projects',
    items: [{
      id: 'p2',
      icon: 'folder',
      label: ['Motion Graphics'],
      x: 253,
      y: 115,
      go: 'p2'
    }, {
      id: 'p3',
      icon: 'folder',
      label: ['Website Design'],
      x: 441,
      y: 115,
      go: 'p3'
    }, {
      id: 'p1',
      icon: 'folder',
      label: ['Brandbook Design'],
      x: 341,
      y: 239,
      go: 'p1'
    }, {
      id: 'p4',
      icon: 'folder',
      label: ['Email Designs'],
      x: 561,
      y: 255,
      go: 'p4'
    }]
  },
  p1: {
    title: 'Brandbook Design',
    sub: 'Nagaland tourism brand identity, 2026',
    items: [
      { icon: 'folder', label: ['Brand manual.pdf'], x: 262, y: 118, view: 'manual' },
      { icon: 'safari_win', label: ['Flipbook.html'], x: 420, y: 112, href: 'https://heyzine.com/flip-book/3a9dd423e7.html#page/1' },
      { icon: 'quicktime', label: ['Nagaland TVC.mov'], x: 566, y: 150, view: 'tvc' },
      { icon: 'tldr', label: ['About the project.txt'], x: 396, y: 232, view: 'p1txt' }
    ]
  },
  p2: {
    title: 'Motion Graphics',
    sub: '2D animated explainer videos',
    items: [
      { icon: 'quicktime', label: ['RFID tags.mov'], x: 270, y: 115, view: 'rfid' },
      { icon: 'tldr', label: ['RFID tags.txt'], x: 290, y: 238, view: 'rfidtxt' },
      { icon: 'quicktime', label: ['Mental health stigma.mov'], x: 515, y: 132, view: 'stigma' },
      { icon: 'tldr', label: ['Mental health stigma.txt'], x: 530, y: 254, view: 'stigmatxt' }
    ]
  },
  p3: {
    title: 'Website Design',
    sub: 'Mukha Dakshin, an interactive website on South Indian masks',
    items: [
      { icon: 'safari_win', label: ['mukha-dakshin.html'], x: 497, y: 149, view: 'mukha' },
      { icon: 'tldr', label: ['About the project.txt'], x: 310, y: 195, view: 'p3txt' }
    ]
  },
  p4: {
    title: 'Email Designs',
    sub: 'Email marketing design playbook',
    items: [
      { icon: 'folder', label: ['Email designs.fig'], x: 251, y: 111, href: 'https://www.figma.com/slides/a7lZqKH82tWFH3h2SzHdoe/Email-Playbook?t=koWi1chox9tHwOpQ-6' },
      { icon: 'tldr', label: ['About the project.txt'], x: 430, y: 150, view: 'p4txt' }
    ]
  },
  trash: {
    title: 'Trash',
    sub: "I said, don't look!",
    items: [
      { icon: 'blankdoc', label: ['bali trip itinerary.txt'], x: 244, y: 109 },
      { icon: 'breakdown', label: ['crashout.png'], x: 362, y: 157 },
      { icon: 'tldr', label: ['finalfinal.pdf'], x: 473, y: 109 },
      { icon: 'tldr', label: ['oldportfolio.pdf'], x: 590, y: 119 }
    ]
  }
};
/* ---------- files that open in their own window ---------- */
const VIEWS = {
  manual: { kind: 'manual', title: 'Nagaland brand manual.pdf', w: 680, h: 546 },
  tvc: { kind: 'video', title: 'Nagaland TVC.mov', w: 736, h: 414, src: 'media/nagaland-tvc.mp4', poster: 'projects/nagaland-tvc.jpg' },
  rfid: { kind: 'video', title: 'RFID tags.mov', w: 736, h: 414, src: 'media/rfid-explainer.mp4', poster: 'projects/rfid-explainer.jpg' },
  stigma: { kind: 'video', title: 'Mental health stigma.mov', w: 736, h: 414, src: 'media/mental-health-stigma.mp4', poster: 'projects/mental-health-stigma.jpg' },
  mukha: { kind: 'site', title: 'Mukha Dakshin: Masks of South India', src: 'mukha-dakshin/index.html' },
  p1txt: { kind: 'text', title: 'About the project.txt', text: ["This brandbook design project creates a complete tourism brand identity for Nagaland, India, from logo design to brand guidelines.", "Most people know the state for ten days in December, during the Hornbill Festival. The brand strategy is about the other fifty-one weeks of the year, and the people you meet in them.", "The logo brings mithun horns, the Naga hills and community into one emblem. Shawl red, rice cream and hearth black, custom icons, typography and a pattern inspired by Naga shawls carry the visual identity across signage, stationery, merchandise, outdoor advertising, social media and a TV commercial.", "The result is an 88-page brand manual with one idea at its heart: some places are better shared.", "Student project. Not an official Government of Nagaland publication."] },
  rfidtxt: { kind: 'text', title: 'RFID tags.txt', text: ["How do you count hundreds of clothes in seconds?", "This 42-second motion graphics explainer video shows how RFID tags work. One small red tag travels from the clothing rail to the warehouse, where a reader picks up hundreds of items without anyone counting by hand.", "Flat illustration and 2D animation turn radio frequency identification into something anyone can follow."] },
  stigmatxt: { kind: 'text', title: 'Mental health stigma.txt', text: ["It starts with three words: “I feel sad.”", "This animated explainer video is about mental health stigma and how it isolates people. Simple character animation and colour carry the story, from grey crowds to a friend who says “I’m here.”", "The motion graphics keep one message clear for mental health awareness: mental health is health."] },
  p4txt: { kind: 'text', title: 'About the project.txt', text: ["An email playbook in Figma that collects my email design work.", "I’ve designed marketing emails for brands such as Brick, MrBeast Store and 5trip.", "The work spans brands across different categories, including wellbeing, lifestyle and accessories, CBD and technology."] },
  p3txt: { kind: 'text', title: 'About the project.txt', text: ["Mukha Dakshin is an interactive website design project about the ritual and theatre masks of South India, from Kathakali to Yakshagana.", "The website turns research into something you can play with. Explore fourteen masks in a grid or list, rotate one in 3D, then take a minigame that matches your traits to a mask.", "The visual design uses temple red, warm yellow and bold typography, styled like a game interface.", "Creative direction, art direction and web development with Denora Menezes."] }
};
const RESUME_URL = ''; // paste the resume PDF link here when ready
const TODO = [["get into freelance", true], ["be fluent in at least 1 software", true], ["travel somewhere new every year", false], ["move to the UK", false], ["learn to cook", false], ["convince my parents to get a dog", false], ["get through college without dropping out", false], ["meet Drake", false]];
// phone layout: [fraction of width, fraction of height]
const MOBILE_DESK = { p1: [0.15, 0.645], p2: [0.38, 0.645], p3: [0.62, 0.645], p4: [0.85, 0.645], about: [0.26, 0.79], resume: [0.5, 0.79], trash: [0.74, 0.79] };
const DESK = [
// id, icon, label, centre x (px @1521 wide), centre y (px @799 tall)
['p2', 'folder', 'Motion Graphics', 1358, 161], ['p1', 'folder', 'Brandbook Design', 1278, 267], ['p3', 'folder', 'Website Design', 1353, 431], ['p4', 'folder', 'Email Designs', 1288, 549], ['trash', 'trashcan', "Don’t Look", 1430, 603], ['resume', 'resumedoc', 'Resume.pdf', 147, 485], ['about', 'folder', 'About Me', 300, 596]];

/* ---------- helpers ---------- */
const img = k => window.IMG[k];
function useVW() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const f = () => setW(window.innerWidth);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return w;
}
function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const d = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
  const t = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  });
  return /*#__PURE__*/React.createElement("span", {
    className: "clock"
  }, d, " ", t);
}
function DocIcon({
  size = 59
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 59 59"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "dg",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#fff"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#f1f1f1"
  })), /*#__PURE__*/React.createElement("filter", {
    id: "ds",
    x: "-20%",
    y: "-20%",
    width: "140%",
    height: "140%"
  }, /*#__PURE__*/React.createElement("feDropShadow", {
    dx: "0",
    dy: "1",
    stdDeviation: "1.2",
    floodColor: "#000",
    floodOpacity: ".18"
  }))), /*#__PURE__*/React.createElement("path", {
    filter: "url(#ds)",
    d: "M9 4 H35 L48 17 V54 a2 2 0 0 1 -2 2 H11 a2 2 0 0 1 -2 -2 Z",
    fill: "url(#dg)",
    stroke: "#e4e4e4",
    strokeWidth: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M35 4 V15 a2 2 0 0 0 2 2 H48 Z",
    fill: "#e9e9e9",
    stroke: "#dcdcdc",
    strokeWidth: ".6"
  }));
}
function openUrl(u) {
  const a = document.createElement('a');
  a.href = u;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function Icon({
  name,
  size,
  alt = ''
}) {
  if (name === 'resumedoc') return /*#__PURE__*/React.createElement(DocIcon, null);
  const h = window.IMGH && window.IMGH[name];
  return /*#__PURE__*/React.createElement("img", {
    src: img(name),
    draggable: false,
    alt: alt,
    loading: "lazy",
    decoding: "async",
    style: {
      display: 'block',
      height: h || undefined,
      transform: window.IMGLIFT[name] ? `translateY(${window.IMGLIFT[name]}px)` : undefined
    }
  });
}

/* ---------- draggable window frame ---------- */
function useDrag(initial, onFocus) {
  const [pos, setPos] = useState(initial);
  const drag = useRef(null);
  const down = e => {
    if (e.target.closest('[data-nodrag]')) return;
    onFocus && onFocus();
    drag.current = {
      sx: e.clientX,
      sy: e.clientY,
      ox: pos.x,
      oy: pos.y
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = e => {
    if (!drag.current) return;
    setPos({
      x: drag.current.ox + e.clientX - drag.current.sx,
      y: drag.current.oy + e.clientY - drag.current.sy
    });
  };
  const up = () => {
    drag.current = null;
  };
  return [pos, {
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up
  }];
}

/* ---------- drag helper for icons / files ---------- */
function useIconDrag(scale = 1, bounds = 'viewport') {
  const [off, setOff] = useState({
    x: 0,
    y: 0
  });
  const [drag, setDrag] = useState(false);
  const st = useRef(null);
  const moved = useRef(false);
  const down = e => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const pr = bounds === 'parent' ? el.parentElement.getBoundingClientRect() : {
      left: 0,
      top: 30,
      right: window.innerWidth,
      bottom: window.innerHeight
    };
    st.current = {
      sx: e.clientX,
      sy: e.clientY,
      ox: off.x,
      oy: off.y,
      r,
      pr
    };
    moved.current = false;
    el.setPointerCapture(e.pointerId);
  };
  const move = e => {
    const s = st.current;
    if (!s) return;
    let dx = e.clientX - s.sx,
      dy = e.clientY - s.sy;
    if (!moved.current) {
      if (Math.hypot(dx, dy) < 4) return;
      moved.current = true;
      setDrag(true);
    }
    dx = Math.min(Math.max(dx, s.pr.left - s.r.left), s.pr.right - s.r.right);
    dy = Math.min(Math.max(dy, s.pr.top - s.r.top), s.pr.bottom - s.r.bottom);
    setOff({
      x: s.ox + dx / scale,
      y: s.oy + dy / scale
    });
  };
  const up = () => {
    st.current = null;
    setDrag(false);
  };
  return {
    off,
    drag,
    moved,
    bind: {
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up
    }
  };
}
function FItem({
  it,
  st,
  scale,
  onDouble
}) {
  const d = useIconDrag(scale, 'parent');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ibox"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    alt: it.label.join('') + (it.icon === 'folder' ? ' folder' : ' file icon')
  })), /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, it.label.map((t, j) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: j
  }, j > 0 && /*#__PURE__*/React.createElement("br", null), t))));
  const style = {
    ...st,
    translate: `${d.off.x}px ${d.off.y}px`,
    zIndex: d.drag ? 50 : undefined,
    cursor: d.drag ? 'grabbing' : 'default'
  };
  const props = {
    className: 'fitem',
    style,
    ...d.bind
  };
  if (it.href) return /*#__PURE__*/React.createElement("a", {
    ...props,
    href: it.href,
    target: "_blank",
    rel: "noreferrer",
    onClick: e => {
      if (d.moved.current) e.preventDefault();
    },
    draggable: false
  }, inner);
  return /*#__PURE__*/React.createElement("div", {
    ...props,
    role: onDouble ? "button" : undefined,
    tabIndex: onDouble ? 0 : undefined,
    onKeyDown: onDouble ? e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDouble();
      }
    } : undefined,
    onClick: () => {
      if (!d.moved.current && onDouble) onDouble();
    }
  }, inner);
}
function DeskIcon({
  id,
  ic,
  label,
  cx,
  cy,
  ky,
  top,
  onOpen
}) {
  const d = useIconDrag(1, 'viewport');
  return /*#__PURE__*/React.createElement("div", {
    className: "dicon",
    style: {
      left: `calc(${cx / 1521 * 100}% + ${d.off.x}px)`,
      top: (top != null ? top : cy * ky) + d.off.y,
      zIndex: d.drag ? 60 : 5,
      cursor: d.drag ? 'grabbing' : 'default'
    },
    "data-tip": "1",
    role: "button",
    tabIndex: 0,
    "aria-label": 'Open ' + label,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onOpen(id);
      }
    },
    ...d.bind,
    onClick: () => {
      if (!d.moved.current) onOpen(id);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ibox big"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    alt: ic === 'trashcan' ? 'Trash' : label + (ic === 'folder' ? ' folder' : ' document')
  })), /*#__PURE__*/React.createElement("div", {
    className: "dlabel"
  }, label));
}

/* ---------- hero text: per-letter proximity weight on hover (+ optional load bounce) ---------- */
function Prox({
  text,
  className,
  stroke = 4.6,
  margin = 2.8,
  bounce = false,
  R = 150
}) {
  const letters = text.split('');
  const els = useRef([]);
  const mouse = useRef(null);
  const cur = useRef(letters.map(() => 0));
  useEffect(() => {
    let raf;
    const loop = () => {
      const m = mouse.current;
      els.current.forEach((el, i) => {
        if (!el) return;
        let t = 0;
        if (m && letters[i] !== ' ') {
          const r = el.getBoundingClientRect();
          const dx = m.x - (r.left + r.width / 2),
            dy = (m.y - (r.top + r.height / 2)) * 0.6;
          const d = Math.hypot(dx, dy);
          t = d < R ? Math.pow(1 - d / R, 1.4) : 0;
        }
        const c = cur.current[i] += (t - cur.current[i]) * 0.16;
        if (c < 0.005 && t === 0) {
          if (el.style.webkitTextStrokeWidth) {
            el.style.webkitTextStrokeWidth = '';
            el.style.marginInline = '';
          }
          return;
        }
        el.style.webkitTextStrokeWidth = (c * stroke).toFixed(2) + 'px';
        el.style.marginInline = (c * margin).toFixed(2) + 'px';
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    onMouseMove: e => {
      mouse.current = {
        x: e.clientX,
        y: e.clientY
      };
    },
    onMouseLeave: () => {
      mouse.current = null;
    }
  }, letters.map((ch, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: 'px ' + (bounce ? 'lt' : 'lt2'),
    ref: el => els.current[i] = el,
    style: bounce ? {
      animationDelay: `${0.3 + i * 0.07}s`
    } : undefined
  }, ch === ' ' ? '\u00a0' : ch)));
}
function Finder({
  id,
  initial,
  z,
  focus,
  onClose,
  onNav,
  onSide,
  onView,
  scale
}) {
  const data = FOLDERS[id];
  const [pos, handlers] = useDrag(initial, focus);
  return /*#__PURE__*/React.createElement("div", {
    className: "win finder",
    style: {
      left: pos.x,
      top: pos.y,
      zIndex: z,
      transform: `scale(${scale})`
    },
    onPointerDownCapture: focus
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar",
    ...handlers,
    style: {
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lights",
    "data-nodrag": true
  }, /*#__PURE__*/React.createElement("button", {
    className: "dot r",
    onClick: onClose,
    "aria-label": "Close"
  }), /*#__PURE__*/React.createElement("button", {
    className: "dot y",
    "aria-label": "Minimise"
  }), /*#__PURE__*/React.createElement("button", {
    className: "dot g",
    "aria-label": "Zoom"
  })), /*#__PURE__*/React.createElement("div", {
    className: "sb-h",
    style: {
      top: 63
    }
  }, "Favourites"), SIDEBAR_TOP.map(([k, l], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    "data-nodrag": true,
    className: 'sb-i' + (id === k ? ' sel' : ''),
    style: {
      top: 84 + i * 24
    },
    onClick: () => onSide(k)
  }, /*#__PURE__*/React.createElement("span", {
    className: "glyph"
  }), l)), /*#__PURE__*/React.createElement("div", {
    className: "sb-h",
    style: {
      top: 192
    }
  }, "Projects"), SIDEBAR_PROJ.map(([k, l], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    "data-nodrag": true,
    className: 'sb-i' + (id === k ? ' sel' : ''),
    style: {
      top: 214 + i * 24
    },
    onClick: () => onSide(k)
  }, /*#__PURE__*/React.createElement("span", {
    className: "glyph"
  }), l))), /*#__PURE__*/React.createElement("div", {
    className: "main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mh",
    ...handlers
  }, /*#__PURE__*/React.createElement("div", {
    className: "mt"
  }, data.title), /*#__PURE__*/React.createElement("div", {
    className: "ms"
  }, data.sub)), /*#__PURE__*/React.createElement("div", {
    className: "mb",
    key: id
  }, data.items.map((it, i) => /*#__PURE__*/React.createElement(FItem, {
    key: i,
    it: it,
    scale: scale,
    st: {
      left: it.x - 150,
      top: it.y - 53 - 26
    },
    onDouble: it.go ? () => onNav(it.go) : it.view ? () => onView(it.view) : undefined
  })))));
}

function PhIcon({s=26}){return React.createElement("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"#9a9a9a",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:4,width:18,height:16,rx:2.5}),React.createElement("circle",{cx:8.5,cy:9.5,r:1.7}),React.createElement("path",{d:"M21 16l-5-5-9 9"}));}
function Placeholder({label='photo placeholder',style}){return React.createElement("div",{className:"ph",style,role:"img","aria-label":label},React.createElement(PhIcon,null),label);}
function TitleBar({title}){return React.createElement("div",{className:"tbar"},React.createElement("div",{className:"tl"},React.createElement("i"),React.createElement("i"),React.createElement("i")),React.createElement("div",{className:"tt"},title),React.createElement("div",{className:"tr"},React.createElement("i"),React.createElement("i"),React.createElement("i")));}
function MenuIcons(){const c="#252525";const e=React.createElement;return e("div",{className:"mbi"},
 e("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none",stroke:c,strokeWidth:1.5,strokeLinejoin:"round"},e("path",{d:"M8 1.8L13.2 5.4 8 9 2.8 5.4Z"}),e("path",{d:"M8 7L13.2 10.6 8 14.2 2.8 10.6Z"})),
 e("svg",{width:26,height:13,viewBox:"0 0 26 13"},e("rect",{x:.75,y:.75,width:21.5,height:11.5,rx:3,fill:"none",stroke:"#9a9a9a",strokeWidth:1.2}),e("rect",{x:2.4,y:2.4,width:15.5,height:8.2,rx:1.6,fill:c}),e("path",{d:"M23.8 4.6v3.8c.9-.3 1.4-1 1.4-1.9s-.5-1.6-1.4-1.9z",fill:"#9a9a9a"})),
 e("svg",{width:17,height:13,viewBox:"0 0 17 13",fill:c},e("path",{d:"M8.5 2.2c2.6 0 5 1 6.8 2.7l1.2-1.3C14.4 1.6 11.6.4 8.5.4S2.6 1.6.5 3.6l1.2 1.3C3.5 3.2 5.9 2.2 8.5 2.2z"}),e("path",{d:"M8.5 5.6c1.6 0 3.1.6 4.3 1.7l1.2-1.3C12.6 4.6 10.6 3.8 8.5 3.8S4.4 4.6 3 6l1.2 1.3c1.2-1.1 2.7-1.7 4.3-1.7z"}),e("path",{d:"M8.5 9c.7 0 1.3.3 1.8.7l1.2-1.3c-.8-.7-1.9-1.2-3-1.2s-2.2.5-3 1.2l1.2 1.3c.5-.4 1.1-.7 1.8-.7z"}),e("circle",{cx:8.5,cy:11.3,r:1.3})),
 e("svg",{width:15,height:15,viewBox:"0 0 15 15",fill:"none",stroke:c,strokeWidth:1.6,strokeLinecap:"round"},e("circle",{cx:6.2,cy:6.2,r:4.6}),e("path",{d:"M9.6 9.6L13.6 13.6"})),
 e("svg",{width:16,height:15,viewBox:"0 0 16 15"},e("rect",{x:.8,y:.8,width:14.4,height:5.6,rx:2.8,fill:"none",stroke:c,strokeWidth:1.3}),e("circle",{cx:3.7,cy:3.6,r:1.6,fill:c}),e("rect",{x:.2,y:8,width:15.6,height:6.8,rx:3.4,fill:c}),e("circle",{cx:12.3,cy:11.4,r:2,fill:"#fff"})),
 e("svg",{width:17,height:17,viewBox:"0 0 17 17"},e("defs",null,e("linearGradient",{id:"siri",x1:0,y1:0,x2:1,y2:1},e("stop",{offset:0,stopColor:"#3ec5ff"}),e("stop",{offset:.45,stopColor:"#8a5cff"}),e("stop",{offset:1,stopColor:"#ff3d7f"})),e("radialGradient",{id:"siri2",cx:.5,cy:.5,r:.5},e("stop",{offset:.35,stopColor:"#2b2f55",stopOpacity:.9}),e("stop",{offset:1,stopColor:"#2b2f55",stopOpacity:0}))),e("circle",{cx:8.5,cy:8.5,r:8,fill:"url(#siri)"}),e("circle",{cx:8.5,cy:8.5,r:5.5,fill:"url(#siri2)"})));}
function ImgWin({
  initial,
  z,
  focus,
  tb,
  w,
  h,
  onClose,
  children,
  bodyStyle
}) {
  const [pos, handlers] = useDrag(initial, focus);
  return /*#__PURE__*/React.createElement("div", {
    className: "win plain",
    style: {
      left: pos.x,
      top: pos.y,
      zIndex: z,
      width: w
    },
    onPointerDownCapture: focus
  }, /*#__PURE__*/React.createElement("div", {
    className: "tbwrap",
    ...handlers
  }, /*#__PURE__*/React.createElement(TitleBar, {
    title: tb
  }), /*#__PURE__*/React.createElement("button", {
    "data-nodrag": true,
    className: "tb-close",
    onClick: onClose,
    "aria-label": "Close"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      height: h,
      ...bodyStyle
    }
  }, children));
}
// keeps the original positions on desktop; only steps in when a window would fall off a smaller screen
const fit = (x, y, w, sx, sy) => window.innerWidth < 1160 ? window.innerWidth < 700 ? { x: sx, y: sy } : { x: Math.min(x * window.innerWidth / 1160, window.innerWidth - w - 8), y } : { x, y };
function AboutWindows({
  z,
  focus,
  onClose,
  ox,
  oy
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ImgWin, {
    initial: {
      ...fit(ox + 224, oy + 132, 348, 8, 44)
    },
    z: z[0],
    focus: () => focus(0),
    tb: "IMG_0141.heic",
    w: 348,
    h: 324,
    onClose: onClose,
    bodyStyle: {
      borderRadius: '0 0 10px 10px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement('img', { src: "projects/shaina-shingari-graphic-designer-mumbai.jpg", alt: "Portrait of Shaina Shingari, visual communication designer in Mumbai", draggable: false, style: { display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 32%' } })), /*#__PURE__*/React.createElement(ImgWin, {
    initial: {
      ...fit(ox + 467, oy + 337, 352, 16, 330)
    },
    z: z[2],
    focus: () => focus(2),
    tb: "aboutme.txt",
    w: 352,
    h: 351,
    onClose: onClose,
    bodyStyle: {
      background: '#fff',
      borderRadius: '0 0 10px 10px',
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "about-text"
  }, React.createElement("p", null, "Hi! I’m Shaina Shingari, a visual communication designer based in Mumbai, India. I work across branding and visual identity, graphic design, email design, motion graphics and interactive web design."),
  React.createElement("p", null, "I like finding the story inside a brief, then giving it a look people remember."),
  React.createElement("p", null, React.createElement("b", null, "Software"), React.createElement("br"), "Advanced: Figma", React.createElement("br"), "Proficient: Adobe Photoshop, Adobe Illustrator", React.createElement("br"), "Working knowledge: Adobe After Effects", React.createElement("br"), "Workflow: Notion, Miro", React.createElement("br"), "AI: AI-assisted design, prompt writing"),
  React.createElement("p", null, React.createElement("b", null, "Internships and experience"), React.createElement("br"), "Email Design Intern, Optimite", React.createElement("br"), "Jan 2026 to present", React.createElement("br"), React.createElement("br"), "Co-founder and Designer, GRVN", React.createElement("br"), "Aug 2025"),
  React.createElement("p", null, React.createElement("b", null, "Off duty"), React.createElement("br"), "Earphones in, rearranging a layout in my head. Photography, travel, illustration, exhibitions, and collecting typography and packaging I refuse to throw away.")))
  );
}

/* ---------- viewer windows (same window frame as About Me) ---------- */
const MANUAL_PAGES = 88;
function Manual() {
  const box = useRef(null);
  const [pg, setPg] = useState(1);
  const go = n => {
    const b = box.current;
    b.scrollTo({ left: (Math.min(MANUAL_PAGES, Math.max(1, n)) - 1) * b.clientWidth, behavior: 'smooth' });
  };
  const key = e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(pg + (e.key === 'ArrowRight' ? 1 : -1)); }
  };
  return React.createElement("div", { className: "man" },
    React.createElement("div", { className: "man-s", ref: box, tabIndex: 0, onKeyDown: key, onScroll: e => setPg(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth) + 1) },
      Array.from({ length: MANUAL_PAGES }, (_, i) => React.createElement("div", { key: i, className: "man-p" },
        Math.abs(i + 1 - pg) < 4 ? React.createElement("img", { src: 'manual/' + String(i + 1).padStart(2, '0') + '.jpg', alt: 'Nagaland brand manual, page ' + (i + 1), draggable: false }) : null))),
    React.createElement("div", { className: "man-b" },
      React.createElement("button", { onClick: () => go(pg - 1), disabled: pg === 1, "aria-label": "Previous page" }, "‹"),
      React.createElement("span", null, pg + ' of ' + MANUAL_PAGES),
      React.createElement("button", { onClick: () => go(pg + 1), disabled: pg === MANUAL_PAGES, "aria-label": "Next page" }, "›")));
}
function ViewWin({ view, z, vw, vh, n, focus, onClose }) {
  const avail = vh - 28 - 44 - (vw < 700 ? 60 : 96);
  let w, h;
  if (view.kind === 'text') { w = Math.min(352, vw - 16); h = 'auto'; }
  else if (view.kind === 'site') { w = Math.min(1240, vw - 24); h = Math.max(260, avail); }
  else {
    const bar = view.kind === 'manual' ? 36 : 0;
    w = Math.min(view.w, vw - 16, (Math.max(200, avail) - bar) * view.w / (view.h - bar));
    h = w * (view.h - bar) / view.w + bar;
  }
  const off = n % 4 * 18;
  const initial = {
    x: Math.max(8, Math.round((vw - w) / 2 + (view.kind === 'site' ? 0 : off))),
    y: view.kind === 'site' ? 40 : Math.max(40, Math.round((vh - 90 - (h === 'auto' ? 420 : h)) / 2) + off)
  };
  let body;
  if (view.kind === 'text') body = React.createElement("div", { className: "about-text txt", style: { maxHeight: vh - 190, overflow: 'auto' } }, view.text.map((t, i) => React.createElement("p", { key: i }, t)));
  else if (view.kind === 'video') body = React.createElement("video", { src: view.src, poster: view.poster, controls: true, autoPlay: true, playsInline: true, preload: "metadata" });
  else if (view.kind === 'site') body = React.createElement("iframe", { src: view.src, title: view.title, allow: "autoplay; fullscreen" });
  else body = React.createElement(Manual, null);
  return React.createElement(ImgWin, { initial, z, focus, tb: view.title, w, h, onClose, bodyStyle: { background: view.kind === 'video' || view.kind === 'site' ? '#000' : '#fff', overflow: 'hidden' } }, body);
}

/* ---------- app ---------- */
function ContactCard({
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "cdim",
    onPointerDown: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "ccard",
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("img", {
    src: img('contact'),
    width: 486,
    height: 311,
    draggable: false,
    alt: ""
  }), /*#__PURE__*/React.createElement("div", {
    className: "ct h"
  }, "Get In Touch"), /*#__PURE__*/React.createElement("div", {
    className: "ct s"
  }, "Let\u2019s build something cool.", /*#__PURE__*/React.createElement("br", null), "Or just talk design. Either works."), /*#__PURE__*/React.createElement("a", {
    className: "cl",
    style: {
      top: 233
    },
    href: "tel:+919311517564",
    "aria-label": "Call Shaina"
  }, "+91 9311517564"), /*#__PURE__*/React.createElement("a", {
    className: "cl",
    style: {
      top: 262
    },
    href: "mailto:shainaxshingari@gmail.com",
    "aria-label": "Email Shaina"
  }, "shainaxshingari@gmail.com")));
}
const PH_N = 14;
const PH_PHOTOS = [["volcano-sunrise", "volcano sunrise"], ["dog-and-plush-toy", "dog and plush toy"], ["concert-confetti", "concert confetti"], ["waffle-breakfast", "waffle breakfast"], ["villa-wall-quote", "villa wall quote"], ["vinyl-record-cafe", "vinyl record cafe"], ["beach-sunset", "beach sunset"], ["rolling-loud-india-2026", "rolling loud india 2026"], ["dog-with-puppies", "dog with puppies"], ["blue-poster-wall", "blue poster wall"], ["empty-plates", "empty plates"], ["forest-garden-seating", "forest garden seating"], ["poolside-barbecue", "poolside barbecue"], ["be-kind-bali-pavement", "be kind bali pavement"]];
const PH_TONES = ['#e6e6e6', '#dcdcdc', '#e8e3dc', '#dee1e4', '#e3dee4', '#dde2dd', '#e2e2e2'];
function PhotoCarousel() {
  const ring = useRef(null);
  const st = useRef({ a: 0, v: 0.12, drag: null, last: 0 });
  const [grab, setGrab] = useState(false);
  const W = 196, R = W / 2 / Math.tan(Math.PI / PH_N);
  useEffect(() => {
    let raf;
    const loop = () => {
      const s = st.current;
      if (!s.drag) {
        s.v += (0.12 - s.v) * 0.025;
        s.a += s.v;
      }
      if (ring.current) ring.current.style.transform = `translateZ(${-R * 0.62}px) rotateY(${s.a}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const down = e => {
    if (e.button !== 0) return;
    const s = st.current;
    s.drag = { x: e.clientX, a: s.a };
    s.last = e.clientX;
    s.v = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrab(true);
  };
  const move = e => {
    const s = st.current;
    if (!s.drag) return;
    s.a = s.drag.a + (e.clientX - s.drag.x) * 0.25;
    s.v = (e.clientX - s.last) * 0.25;
    s.last = e.clientX;
  };
  const up = () => {
    st.current.drag = null;
    setGrab(false);
  };
  const wheel = e => {
    st.current.v += (e.deltaX || e.deltaY) * 0.01;
  };
  return /*#__PURE__*/React.createElement("div", {
    className: 'pcar' + (grab ? ' grab' : ''),
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    onWheel: wheel
  }, /*#__PURE__*/React.createElement("div", {
    className: "pring",
    ref: ring
  }, Array.from({ length: PH_N }, (_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "pcard",
    style: {
      transform: `rotateY(${i * 360 / PH_N}deg) translateZ(${R}px)`
    }
  }, React.createElement('img', { src: 'photos/' + PH_PHOTOS[i][0] + '.jpg', alt: PH_PHOTOS[i][1], draggable: false, style: { display: 'block', width: '100%', height: '100%', objectFit: 'cover' } })))));
}
function PhotosCard({
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "cdim",
    onPointerDown: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "ccard photos",
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(TitleBar, {
    title: "lifedump.photos"
  }), /*#__PURE__*/React.createElement(PhotoCarousel, null), /*#__PURE__*/React.createElement("button", {
    className: "hot ph-close",
    onClick: onClose,
    "aria-label": "Close"
  })));
}
function App() {
  const vw = useVW();
  const [vh, setVh] = useState(window.innerHeight);
  useEffect(() => {
    const f = () => setVh(window.innerHeight);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const [finder, setFinder] = useState(null);
  const [about, setAbout] = useState(null);
  const [views, setViews] = useState([]);
  const [zc, setZc] = useState(10);
  const [fz, setFz] = useState(10);
  const [az, setAz] = useState([10, 10, 10, 10]);
  const [contact, setContact] = useState(false);
  const [photos, setPhotos] = useState(false);
  const [tip, setTip] = useState(null);
  const tipOn = useRef(false);
  const tipT = useRef(0);
  useEffect(() => {
    const mv = e => {
      const t = e.target.closest && e.target.closest('[data-tip]');
      if (t) {
        clearTimeout(tipT.current);
        tipT.current = 0;
        tipOn.current = true;
        setTip({
          x: e.clientX,
          y: e.clientY
        });
      } else if (tipOn.current && !tipT.current) {
        tipT.current = setTimeout(() => {
          tipOn.current = false;
          tipT.current = 0;
          setTip(null);
        }, 380);
      }
    };
    window.addEventListener('mousemove', mv);
    return () => window.removeEventListener('mousemove', mv);
  }, []);
  const k = Math.min(1, Math.max(0.5, vw / 1536));
  const ky = Math.min(1, vh / 730);
  const wscale = Math.min(1, (vw - 12) / 680);
  const dockScale = Math.min(1, vw / 1140);
  const bump = () => {
    setZc(z => z + 1);
    return zc + 1;
  };
  const rnd = (a, b) => Math.round(a + Math.random() * (b - a));
  const openFinder = (id, center) => {
    setAbout(null);
    setFinder(f => {
      if (f) return {
        ...f,
        id
      };
      const maxX = Math.max(6, vw - 680 * wscale - 6);
      const maxY = Math.max(36, vh - 381 * wscale - 90);
      const pos = center ? {
        x: Math.max(6, (vw - 680 * wscale) / 2),
        y: Math.max(36, (vh - 381 * wscale) / 2)
      } : {
        x: Math.min(maxX, vw < 800 ? 6 : rnd(92, 520)),
        y: Math.min(maxY, rnd(184, 250))
      };
      return {
        id,
        pos,
        key: Date.now()
      };
    });
    setFz(bump());
  };
  const openView = id => {
    const z = bump();
    setViews(a => a.some(o => o.id === id) ? a.map(o => o.id === id ? { ...o, z } : o) : [...a, { id, z, n: a.length }]);
  };
  const focusView = id => {
    const z = bump();
    setViews(a => a.map(o => o.id === id ? { ...o, z } : o));
  };
  const openAbout = () => {
    setFinder(null);
    setAbout(a => a ? null : {
      key: Date.now()
    });
    setAz([zc + 1, zc + 2, zc + 3, zc + 4]);
    setZc(z => z + 4);
  };
  const open = id => {
    if (id === 'resume') return RESUME_URL ? openUrl(RESUME_URL) : undefined;
    if (id === 'about') return openAbout();
    if (finder && finder.id === id) {
      setFinder(null);
      return;
    }
    openFinder(id);
  };
  const onSide = k => {
    if (k === 'resume') return RESUME_URL ? openUrl(RESUME_URL) : undefined;
    if (k === 'about') return openAbout();
    openFinder(k);
  };
  const focusAbout = i => {
    setAz(a => a.map((v, j) => j === i ? zc + 1 : v));
    setZc(z => z + 1);
  };

  useEffect(() => {
    const f = e => {
      if (e.key === 'Escape') {
        setContact(false);
        setPhotos(false);
        setFinder(null);
        setAbout(null);
        setViews([]);
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  useEffect(() => {
    if (!finder && !about && !views.length) return;
    const f = e => {
      if (e.target.closest('.win, .dicon, .dockwrap, .menubar, .cdim, .note')) return;
      setFinder(null);
      setAbout(null);
      setViews([]);
    };
    document.addEventListener('pointerdown', f);
    return () => document.removeEventListener('pointerdown', f);
  }, [finder, about, views]);
  const aboutOx = (vw - 1521) / 2 > 0 ? (vw - 1521) / 2 : 0;
  const dimmed = !!(finder || about || views.length);
  const dockAction = n => {
    if (n === 'finder') {
      setContact(false);
      setPhotos(false);
      openFinder('work', true);
    } else if (n === 'contacts') {
      setPhotos(false);
      setContact(true);
    } else if (n === 'photos') {
      setContact(false);
      setPhotos(v => !v);
    } else if (n === 'folder') openFinder('work');else if (n === 'trash') {
      setContact(false);
      setPhotos(false);
      openFinder('trash');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "desktop",
    style: {
      height: vh
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }), /*#__PURE__*/React.createElement("div", {
    className: 'dim' + (dimmed ? ' on' : '')
  }), /*#__PURE__*/React.createElement("div", {
    className: "menubar"
  }, /*#__PURE__*/React.createElement("img", {
    src: img('mb_apple'),
    width: 22,
    height: 22,
    alt: "Apple menu",
    className: "apple"
  }), /*#__PURE__*/React.createElement("a", {
    className: "mb-title",
    href: "#top",
    onClick: e => {
      e.preventDefault();
      setFinder(null);
      setAbout(null);
      setViews([]);
    }
  }, "Shaina Shingari’s Portfolio"), /*#__PURE__*/React.createElement("a", {
    className: "mb-link",
    href: "mailto:shainaxshingari@gmail.com"
  }, "Contact"), /*#__PURE__*/React.createElement("a", {
    className: "mb-link",
    href: "#resume",
    onClick: e => {
      e.preventDefault();
      if (RESUME_URL) openUrl(RESUME_URL);
    }
  }, "Resume"), /*#__PURE__*/React.createElement("div", {
    className: "mb-right"
  }, /*#__PURE__*/React.createElement(MenuIcons, null), /*#__PURE__*/React.createElement(Clock, null))), /*#__PURE__*/React.createElement("div", {
    className: "note",
    style: {
      left: 27 * k,
      top: 58 * ky,
      '--s': Math.min(1, Math.max(0.62, k))
    }
  }, /*#__PURE__*/React.createElement("b", null, "To do:"), /*#__PURE__*/React.createElement("ul", null, TODO.map(([t, d], i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: d ? 'done' : ''
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "hero",
    style: {
      top: Math.round(vh / 2 - (36 + 4 + 68) * Math.min(1, Math.max(0.5, k))),
      transform: `scale(${Math.min(1, Math.max(0.5, k))})`
    }
  }, /*#__PURE__*/React.createElement(Prox, {
    text: "welcome to my",
    className: "hello",
    stroke: 1.1,
    margin: 0.5,
    R: 120
  }), /*#__PURE__*/React.createElement(Prox, {
    text: "portfolio",
    className: "folio",
    bounce: true
  })), DESK.map(([id, ic, label, cx, cy]) => {
    const mob = vw < 700 ? MOBILE_DESK[id] : null;
    return /*#__PURE__*/React.createElement(DeskIcon, {
    key: id,
    id: id,
    ic: ic,
    label: label,
    cx: mob ? mob[0] * 1521 : cx,
    cy: cy,
    top: mob ? Math.round(vh * mob[1]) : null,
    ky: ky,
    onOpen: open
  });
  }), finder && /*#__PURE__*/React.createElement(Finder, {
    key: finder.key,
    id: finder.id,
    initial: finder.pos,
    z: fz,
    scale: wscale,
    focus: () => setFz(bump()),
    onClose: () => setFinder(null),
    onNav: openFinder,
    onSide: onSide,
    onView: openView
  }), views.map(v => React.createElement(ViewWin, {
    key: v.id,
    view: VIEWS[v.id],
    z: v.z,
    vw: vw,
    vh: vh,
    n: v.n,
    focus: () => focusView(v.id),
    onClose: () => setViews(a => a.filter(o => o.id !== v.id))
  })), about && /*#__PURE__*/React.createElement(AboutWindows, {
    key: about.key,
    z: az,
    focus: focusAbout,
    onClose: () => setAbout(null),
    ox: aboutOx,
    oy: 0
  }), contact && /*#__PURE__*/React.createElement(ContactCard, {
    onClose: () => setContact(false)
  }), photos && /*#__PURE__*/React.createElement(PhotosCard, {
    onClose: () => setPhotos(false)
  }), /*#__PURE__*/React.createElement("div", {
    className: "dockwrap",
    style: {
      transform: `translateX(-50%) scale(${dockScale})`
    }
  }, /*#__PURE__*/React.createElement(Dock, {
    onAction: dockAction
  })), tip && /*#__PURE__*/React.createElement("div", {
    className: "tip",
    style: {
      left: tip.x + 7,
      top: tip.y + 7
    }
  }, "open me"));
}
const DOCK_NAMES = { finder: "Finder", launchpad: "Launchpad", safari: "Safari", messages: "Messages", mail: "Mail", maps: "Maps", photos: "Photos", facetime: "FaceTime", calendar: "Calendar", contacts: "Contacts", reminders: "Reminders", notes: "Notes", tv: "Apple TV", music: "Music", podcasts: "Podcasts", appstore: "App Store", settings: "System Settings", folder: "Projects folder", trash: "Trash" };
const APP_ICONS = {
  finder: 1,
  folder: 1,
  trash: 1,
  contacts: 1,
  photos: 1
};
function Dock({
  onAction
}) {
  const [hover, setHover] = useState(-1);
  return /*#__PURE__*/React.createElement("div", {
    className: "dock",
    style: {
      width: DOCK_W
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sep",
    style: {
      left: 1125 - DOCK_LEFT
    }
  }), DOCK.map(([n, x, running], i) => /*#__PURE__*/React.createElement("div", {
    key: n,
    className: "dk",
    "data-app": n,
    "data-tip": APP_ICONS[n] ? '1' : undefined,
    style: {
      left: x - DOCK_LEFT - 24.5
    },
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(-1),
    onClick: () => onAction(n),
    role: "button",
    tabIndex: APP_ICONS[n] ? 0 : -1,
    "aria-label": DOCK_NAMES[n] || n,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onAction(n);
      }
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img('dock_' + n),
    width: 49,
    height: 49,
    draggable: false,
    alt: DOCK_NAMES[n] || n,
    decoding: "async",
    style: {
      transform: hover === i ? 'translateY(-11px) scale(1.306)' : 'none'
    }
  }), running && /*#__PURE__*/React.createElement("i", {
    className: "run"
  }))));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
