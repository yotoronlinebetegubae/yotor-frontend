import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as C from './content.js';

const API = import.meta.env.VITE_API_URL || '';
const post = async (path, body) => {
  const r = await fetch(`${API}/api/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.message || 'ስህተት ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።');
  return j;
};

const Head = ({ title, sub }) => (
  <div className="phead"><div className="wrap"><h1>{title}</h1>{sub && <p>{sub}</p>}</div></div>
);

// ፲፪ ተማሪዎችና በመካከላቸው ነጩ መምህር — ከአርማው ጋር የተያያዘ
function Room() {
  const cols = ['#12305f', '#12305f', '#d9a62e', '#a3242b', '#d9a62e', '#a3242b'];
  const fig = (x, y, fill, k) => (
    <g key={k} transform={`translate(${x},${y})`}><circle r="17" fill={fill} /><path d="M-30 46A30 28 0 0 1 30 46Z" fill={fill} /></g>
  );
  const f = [];
  for (let i = 0; i < 6; i++) { f.push(fig(60 + i * 70, 40 + (i % 2) * 38, cols[i], 'l' + i)); f.push(fig(940 - i * 70, 40 + (i % 2) * 38, cols[5 - i], 'r' + i)); }
  return (
    <svg viewBox="0 0 1000 150" aria-hidden="true">{f}
      <g transform="translate(500,18)"><circle r="20" fill="#fff" /><path d="M-36 66A36 34 0 0 1 36 66Z" fill="#fff" /></g>
    </svg>
  );
}

export function Home() {
  return (<>
    <section className="hero">
      <div className="wrap hgrid">
        <div>
          <h1>እንማር  · እናስተምር · <span>እናገልግል</span></h1>
          <p className="lead">የቤተ ክርስቲያናችንን አራቱን የጥበብ ጉባዔያት — ዜማ፣ አቋቋም፣ ቅኔና መጽሐፍ ቤት — በቀጥታ ከመምህር እየተማራችሁ፣ ባላችሁበት ሆናችሁ ተማሩ። ትምህርቱ በነፃ ነው።</p>
          <Link className="btn" to="/register">ምዝገባ ጀምር</Link> <Link className="btn red" to="/programs">ትምህርቶችን እይ</Link>
          <div className="verse">«ሂዱና አሕዛብን ሁሉ በማስተማር ደቀ መዛሙርት አድርጓቸው» — ማቴ ፳፰፥፲፱</div>
        </div>
        <img className="herologo" src="/logo.png" alt="የዮቶር ቤተ ጉባዔ አርማ" />
      </div>
      <div className="room wrap"><Room /></div>
    </section>

    <section className="pillars"><div className="wrap pgrid">
      <div><h3>እንማር</h3><p>በሥርዓት የተደራጀ ትምህርት ከብቁ መምህራን፤ ከመሰናዶ እስከ ከፍተኛ ደረጃ።</p></div>
      <div><h3>እናስተምር</h3><p>በዕውቀት ብቻ ሳይሆን በሥነ ምግባርና በመንፈሳዊ ሕይወት እየታነጹ ማደግ።</p></div>
      <div><h3>እናገልግል</h3><p>የተማሩትን በአጥቢያ ቤተ ክርስቲያን፣ በሰንበት ትምህርት ቤትና በአገልግሎት ማዋል።</p></div>
    </div></section>

    <section className="s"><div className="wrap">
      <h2>አራቱ ጉባዔያት</h2>
      <p className="sub">ከቅዱስ ያሬድ ጀምሮ ከመምህር ወደ ደቀ መዝሙር በቃልና በተግባር የመጣውን ትምህርት ትውፊቱን ጠብቀን በኦንላይን እናቀርባለን።</p>
      <div className="g2">{C.GUBAE.map(g => (
        <div className="g" key={g.name} style={{ '--c': g.color }}><h3>{g.name}</h3><p>{g.text}</p></div>
      ))}</div>
      <p><Link to="/programs">ሁሉንም ትምህርቶች ይመልከቱ ›</Link></p>
    </div></section>

    <section className="mid"><div className="wrap midgrid">
      <img src="/logo.png" alt="" />
      <div>
        <h2>መምህሩ በተማሪዎቹ መካከል ነው</h2>
        <p>አርማችን ጌታችን ኢየሱስ ክርስቶስ ፲፪ቱን ሐዋርያት በመካከላቸው ሆኖ ያስተማረበትን ሥዕል ያስታውሳል። ስድስቱ በግራ፣ ስድስቱ በቀኝ ሆነው በማሕሌት እንደሚቀባበሉ ተቀምጠዋል፤ ነጩ መምህር በመካከላቸው ነው።</p>
        <p>በቀለበቱ ውስጥ ያሉት ፸፪ መስቀሎች የ፸፪ቱ አርድእት ምሳሌ ናቸው። <Link to="/about" className="gl">የአርማውን ሙሉ ትርጉም ያንብቡ ›</Link></p>
      </div>
    </div></section>

    <section className="s"><div className="wrap">
      <h2>በአራት ቋንቋዎች</h2>
      <p className="sub">ግዕዝ የሥርዓትና የምንጭ ቋንቋ ነው፤ አማርኛ፣ ትግርኛና ኦሮምኛ የማስተማሪያ ቋንቋዎች ናቸው። በሁሉም ቋንቋ የትምህርቱ ጥራት እኩል ነው።</p>
      <div className="langs">{C.LANGS.map(l => <span key={l}>{l}</span>)}</div>
      <div className="free"><h3>ትምህርቱ በነፃ ነው</h3><p>መንፈሳዊ ትምህርት፣ ምክርና የምስክር ወረቀት አይሸጥም። ማኅበሩ የሚተዳደረው በአባላት መዋጮና በበጎ አድራጊዎች ስጦታ ነው።</p></div>
    </div></section>
  </>);
}

export function About() {
  return (<>
    <Head title="ስለ ዮቶር ቤተ ጉባዔ" sub="መንፈሳዊ ማኅበር · በአዲስ አበባ የተመሠረተ · በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሥር የሚተዳደር" />
    <section className="s"><div className="wrap prose">
      <h2>የስሙ መነሻ — ዮቶር</h2>
      <p>«ዮቶር» የምድያም ካህንና የሙሴ አማት የነበረውን ዮቶርን ያመለክታል (ዘጸ ፲፰)። ዮቶር ሙሴ ብቻውን የተሸከመውን የሕዝቡን ሸክም፣ እግዚአብሔርን ከሚፈሩና ከታመኑ አዋቂ ሰዎች ጋር እንዲካፈል በሥርዓት መከረ፤ ሙሴም ምክሩን ተቀብሎ ሠራ።</p>
      <ul>
        <li><b>ማስተማርና መንገድ ማሳየት፦</b> ሥርዓቱንና ሕጉን ማስተማር ዋና ሥራ ነው።</li>
        <li><b>የብቃት መመዘኛ፦</b> እግዚአብሔርን የሚፈሩ፣ የታመኑና አዋቂ ሰዎች ይመረጣሉ።</li>
        <li><b>የሸክም ክፍፍልና ተጠሪነት፦</b> ግልጽ የአደረጃጀትና የተጠሪነት ሰንሰለት አለን።</li>
        <li><b>ምክርን መቀበል፦</b> የምክር መድረክና ራሱን የቻለ የጥራት፣ ሥርዓትና ኦዲት ክፍል አለን።</li>
      </ul>
      <h2>ለምን ተቋቋምን</h2>
      <p>የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ለዘመናት በአራቱ የጥበብና የእውቀት ጉባዔያት ሊቃውንትን አፍርታለች። ይህ ማኅበር የአባቶችን ትምህርት በዘመናዊው የኦንላይን መንገድ ለሁሉም ለማዳረስ፣ እንዲሁም ዘመኑን የዋጀ የመማር ማስተማር፣ የመንፈሳዊ አመራር ጥበብና የምክርና የመመካከር መድረክ በቤተ ክርስቲያን ሥርዓት ውስጥ ለመፍጠር ተቋቁሟል።</p>
      <div className="two"><div className="free"><h3>ርዕይ</h3><p>{C.VISION}</p></div><div className="free"><h3>ተልዕኮ</h3><p>{C.MISSION}</p></div></div>
      <h2>መሠረታዊ እሴቶች</h2>
      <ul>{C.VALUES.map(v => <li key={v}>{v}</li>)}</ul>
      <h2>ዓላማዎቻችን</h2>
      <ol>{C.OBJECTIVES.map(o => <li key={o}>{o}</li>)}</ol>
      <h2>መርሖቻችን</h2>
      <ul>{C.PRINCIPLES.map(v => <li key={v}>{v}</li>)}</ul>
      <h2>ከቤተ ክርስቲያን ጋር ያለን ግንኙነት</h2>
      <ul>
        <li>ማኅበሩ በቤተ ክርስቲያን ሃይማኖት፣ ሥርዓት፣ ቀኖናና ትውፊት ላይ የተመሠረተ ነው፤ በማንኛውም ጉዳይ ለእነዚህ ተገዢ ነው።</li>
        <li>የመንበረ ፓትርያርክ ጠቅላይ ቤተ ክህነት የማኅበራት ምዝገባ፣ ክትትልና ቁጥጥር መምሪያ ሥር ይመዘገባል፤ የትምህርት ይዘቱ ከሊቃውንት ጉባኤ መመሪያ ጋር ይጣጣማል።</li>
        <li>በሃይማኖትና በቀኖና ጉዳይ የመንፈሳዊ አባቱ ውሳኔ ከማንኛውም ሌላ ውሳኔ በላይ ነው።</li>
        <li>ማኅበሩ ቤተ ክርስቲያንን፣ ሀገረ ስብከትን ወይም የክህነት ሥልጣንን አይተካም። ቅዳሴ፣ ጥምቀት፣ ጋብቻ፣ ንስሐ መስጠት ወዘተ በማኅበሩ አይከናወኑም፤ የሊቅነት ወይም የመሪጌታነት ማዕረግም አይሰጥም።</li>
        <li>ተማሪዎች በአጥቢያቸው ቤተ ክርስቲያን አገልግሎትና ምሥጢራት እንዲሳተፉ ይበረታታሉ።</li>
      </ul>
      <h2>አደረጃጀት</h2>
      <div className="org">{C.STRUCTURE.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
      <h2>የአርማው ትርጉም</h2>
      <div className="logorow"><img src="/logo.png" alt="" />
        <ul>
          <li><b>፲፪ ተማሪዎች (፮ በግራ፣ ፮ በቀኝ)፦</b> የ፲፪ቱ ሐዋርያት ምሳሌ፤ ሁለት ወገን ሆነው መቀመጣቸው በማሕሌት የመቀባበልን ሥርዓት ያመለክታል።</li>
          <li><b>ነጩ ሰው (፲፫ኛ)፦</b> መምህራችን ክርስቶስ፤ ነጭ ቀለም የንጽሕናና የመለኮት ብርሃን ምልክት ነው።</li>
          <li><b>የተከፈተ መጽሐፍ፦</b> መጽሐፍ ቤት። <b>ወርቃማ ሞገዶች፦</b> ዜማ ቤት፤ የቅዱስ ያሬድ ዜማ በዘመናዊ የበይነ መረብ ምልክት ወደ ዓለም ይደርሳል። <b>የተማሪዎች አቀማመጥ፦</b> አቋቋም ቤት። <b>ሰምና ወርቅ፦</b> ቅኔ ቤት።</li>
          <li><b>ቀለማት፦</b> ሰማያዊ — የሰማይ ጥልቀትና የእምነት መሠረት፤ ወርቃማ — መለኮታዊ ጥበብ፤ ቀይ — የክርስቶስ ደምና ፍቅር፤ ነጭ — ንጽሕና።</li>
          <li><b>፸፪ ነጫጭ መስቀሎች፦</b> የጌታችን የ፸፪ቱ አርድእት ምሳሌ፤ ማኅበሩ በመስቀል ጥላ ሥር በቤተ ክርስቲያን ሥርዓት የሚመራ መሆኑን ያመለክታሉ።</li>
        </ul></div>
    </div></section>
  </>);
}

export function Programs() {
  return (<>
    <Head title="ትምህርቶችና አገልግሎቶች" sub="ከመሰናዶ እስከ ከፍተኛ ደረጃ፣ በአራት ቋንቋዎች፣ በነፃ" />
    <section className="s"><div className="wrap">
      <h2>አራቱ ጉባዔያት</h2>
      <div className="g2">{C.GUBAE.map(g => (
        <div className="g" key={g.name} style={{ '--c': g.color }}><h3>{g.name}</h3><p>{g.text}</p>
          <ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></div>
      ))}</div>
      <h2 style={{ marginTop: 56 }}>ሌሎች ትምህርቶችና አገልግሎቶች</h2>
      <div className="g3">{C.PROGRAM_GROUPS.filter(g => !/^(ዜማ|ቅኔ|መጽሐፍ)/.test(g.title)).map(g => (
        <div className="g" key={g.title}><h3>{g.title}</h3><ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></div>
      ))}</div>
      <p style={{ marginTop: 32 }}><Link className="btn" to="/register">ምዝገባ ጀምር</Link></p>
    </div></section>
  </>);
}

export function Learning() {
  return (<>
    <Head title="የትምህርት ሥርዓት" sub="ትውፊቱን ሳናፋልስ ዘመኑን የዋጀ የመማር ማስተማር" />
    <section className="s"><div className="wrap prose">
      {C.LEARNING.map(([t, items]) => (<div key={t}><h2>{t}</h2><ul>{items.map(i => <li key={i}>{i}</li>)}</ul></div>))}
    </div></section>
  </>);
}

export function Register() {
  const empty = { role: 'student', fullName: '', contact: '', country: '', parish: '', language: 'አማርኛ', interests: [], isMinor: false, guardianName: '', guardianContact: '', note: '', agreed: false };
  const [f, setF] = useState(empty);
  const [st, setSt] = useState({ busy: false, err: '', ok: '' });
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const toggle = (i) => set('interests', f.interests.includes(i) ? f.interests.filter(x => x !== i) : [...f.interests, i]);

  const submit = async (e) => {
    e.preventDefault();
    if (!f.fullName.trim() || !f.contact.trim()) return setSt({ busy: false, err: 'እባክዎ ሙሉ ስምና ኢሜይል ወይም ስልክ ያስገቡ።', ok: '' });
    if (f.isMinor && (!f.guardianName.trim() || !f.guardianContact.trim())) return setSt({ busy: false, err: 'ከ፲፰ ዓመት በታች ለሆኑ የወላጅ ወይም የአሳዳጊ ስምና ስልክ ያስፈልጋል።', ok: '' });
    if (!f.agreed) return setSt({ busy: false, err: 'ለመቀጠል ደንቡን ለማክበር ያለዎትን ቃል ምልክት ያድርጉ።', ok: '' });
    setSt({ busy: true, err: '', ok: '' });
    try { const r = await post('register', f); setSt({ busy: false, err: '', ok: `${r.message} ዋና ጸሐፊው በቅርቡ ያነጋግርዎታል።` }); setF(empty); }
    catch (x) { setSt({ busy: false, err: x.message, ok: '' }); }
  };

  return (<>
    <Head title="ምዝገባ" sub="ተማሪ፣ መምህር፣ ምክር ፈላጊ ወይም በጎ ፈቃደኛ ለመሆን ይመዝገቡ" />
    <section className="s"><div className="wrap narrow">
      <form className="form" onSubmit={submit} noValidate>
        <label>ለምን ይመዘገባሉ?</label>
        <div className="radios">{C.ROLES.map(([v, t]) => (
          <label key={v} className="chk"><input type="radio" name="role" checked={f.role === v} onChange={() => set('role', v)} /><span>{t}</span></label>))}</div>
        <div className="row2">
          <div><label htmlFor="fn">ሙሉ ስም</label><input id="fn" value={f.fullName} onChange={e => set('fullName', e.target.value)} autoComplete="name" /></div>
          <div><label htmlFor="ct">ኢሜይል ወይም ስልክ</label><input id="ct" value={f.contact} onChange={e => set('contact', e.target.value)} /></div>
          <div><label htmlFor="co">የሚኖሩበት ሀገርና ከተማ</label><input id="co" value={f.country} onChange={e => set('country', e.target.value)} /></div>
          <div><label htmlFor="pa">አጥቢያ ቤተ ክርስቲያን</label><input id="pa" value={f.parish} onChange={e => set('parish', e.target.value)} /></div>
        </div>
        <label htmlFor="lg">የሚማሩበት ቋንቋ</label>
        <select id="lg" value={f.language} onChange={e => set('language', e.target.value)}>{C.LANGS.map(l => <option key={l}>{l}</option>)}</select>

        <label>መጀመር የሚፈልጉት (አንድ ወይም ከዚያ በላይ መምረጥ ይችላሉ)</label>
        {C.PROGRAM_GROUPS.map(g => (
          <fieldset key={g.title}><legend>{g.title}</legend>
            {g.items.map(i => (<label key={i} className="chk"><input type="checkbox" checked={f.interests.includes(i)} onChange={() => toggle(i)} /><span>{i}</span></label>))}
          </fieldset>))}

        <label className="chk"><input type="checkbox" checked={f.isMinor} onChange={e => set('isMinor', e.target.checked)} /><span>ዕድሜዬ ከ፲፰ ዓመት በታች ነው</span></label>
        {f.isMinor && <div className="row2">
          <div><label htmlFor="gn">የወላጅ ወይም የአሳዳጊ ስም</label><input id="gn" value={f.guardianName} onChange={e => set('guardianName', e.target.value)} /></div>
          <div><label htmlFor="gc">የወላጅ ወይም የአሳዳጊ ስልክ</label><input id="gc" value={f.guardianContact} onChange={e => set('guardianContact', e.target.value)} /></div>
        </div>}
        <label htmlFor="nt">ተጨማሪ መግለጫ (አማራጭ)</label>
        <textarea id="nt" rows="3" value={f.note} onChange={e => set('note', e.target.value)} />
        <label className="chk"><input type="checkbox" checked={f.agreed} onChange={e => set('agreed', e.target.checked)} /><span>የማኅበሩን ደንብና የቤተ ክርስቲያንን ሥርዓት ለማክበር ቃል እገባለሁ።</span></label>
        <button className="btn" disabled={st.busy}>{st.busy ? 'በመላክ ላይ…' : 'ምዝገባዬን ላክ'}</button>
        {st.err && <p className="err" role="alert">{st.err}</p>}
        {st.ok && <p className="ok" role="status">{st.ok}</p>}
      </form>
    </div></section>
  </>);
}

export function Contact() {
  const [f, setF] = useState({ name: '', contact: '', subject: '', body: '' });
  const [st, setSt] = useState({ busy: false, err: '', ok: '' });
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.contact.trim() || !f.body.trim()) return setSt({ busy: false, err: 'ስም፣ ማግኛና መልእክት ያስፈልጋሉ።', ok: '' });
    setSt({ busy: true, err: '', ok: '' });
    try { const r = await post('contact', f); setSt({ busy: false, err: '', ok: r.message }); setF({ name: '', contact: '', subject: '', body: '' }); }
    catch (x) { setSt({ busy: false, err: x.message, ok: '' }); }
  };
  return (<>
    <Head title="አግኙን" sub="ለጥያቄ፣ ለመምህርነት ወይም ለድጋፍ ያነጋግሩን" />
    <section className="s"><div className="wrap cgrid">
      <div className="cinfo">
        <div className="free"><h3>ኢሜይል</h3><p>{C.CONTACT.email}</p></div>
        <div className="free"><h3>ስልክ</h3><p>{C.CONTACT.phone}</p></div>
        <div className="free"><h3>ዋና ጽሕፈት ቤት</h3><p>{C.CONTACT.address}</p></div>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <label htmlFor="cn">ስም</label><input id="cn" value={f.name} onChange={e => set('name', e.target.value)} />
        <label htmlFor="cc">ኢሜይል ወይም ስልክ</label><input id="cc" value={f.contact} onChange={e => set('contact', e.target.value)} />
        <label htmlFor="cs">ርዕስ</label><input id="cs" value={f.subject} onChange={e => set('subject', e.target.value)} />
        <label htmlFor="cb">መልእክት</label><textarea id="cb" rows="5" value={f.body} onChange={e => set('body', e.target.value)} />
        <button className="btn" disabled={st.busy}>{st.busy ? 'በመላክ ላይ…' : 'መልእክት ላክ'}</button>
        {st.err && <p className="err" role="alert">{st.err}</p>}
        {st.ok && <p className="ok" role="status">{st.ok}</p>}
      </form>
    </div></section>
  </>);
}
