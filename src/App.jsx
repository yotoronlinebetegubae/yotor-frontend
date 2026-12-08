import { Component, useEffect } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Home, About, Programs, Learning, Register, Contact } from './pages.jsx';

// ማንኛውም ገጽ ቢሰበር ባዶ ማያ ከማሳየት ይልቅ ስህተቱን በግልጽ ያሳያል
class Boundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { console.error('Page error:', err); }
  render() {
    if (!this.state.err) return this.props.children;
    return (<section className="s"><div className="wrap">
      <h2>ገጹን ማሳየት አልተቻለም</h2>
      <p>እባክዎ ገጹን ያድሱ። ችግሩ ከቀጠለ ከታች ያለውን መልእክት ይላኩልን፦</p>
      <pre style={{ whiteSpace: 'pre-wrap', background: 'var(--card)', padding: 16, borderRadius: 10 }}>{String(this.state.err?.stack || this.state.err)}</pre>
    </div></section>);
  }
}

const links = [['/about', 'ስለ እኛ'], ['/programs', 'ትምህርቶች'], ['/learning', 'የትምህርት ሥርዓት'], ['/contact', 'አድራሻ']];

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (<>
    <header className="nav"><div className="wrap">
      <Link className="brand" to="/"><img src="/logo.png" alt="" />ዮቶር ቤተ ጉባዔ</Link>
      <nav>
        {links.map(([to, t]) => <NavLink key={to} to={to} className="h">{t}</NavLink>)}
        <Link className="btn" to="/register">ተመዝገብ</Link>
      </nav>
    </div></header>
    <main>
      <Boundary key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<section className="s"><div className="wrap"><h2>ገጹ አልተገኘም</h2><Link to="/">ወደ መነሻ ገጽ ተመለስ</Link></div></section>} />
      </Routes>
      </Boundary>
    </main>
    <footer>
      <div className="wrap fgrid">
        <div><b>ዮቶር ቤተ ጉባዔ መንፈሳዊ ማኅበር</b><br />በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሥርዓት የሚመራ</div>
        <div>{links.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}<Link to="/register">ምዝገባ</Link></div>
      </div>
      <p>© {new Date().getFullYear()} Yotor Bete Gubae Spiritual Association</p>
    </footer>
  </>);
}
