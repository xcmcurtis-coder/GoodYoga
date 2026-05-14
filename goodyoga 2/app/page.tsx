import { ArrowRight, Play, Check, Calendar, Dumbbell, Waves } from 'lucide-react'

const classes = [
  ['07:00','Power Flow','45 min • athletic yoga'],
  ['12:30','Core + Mobility','30 min • lunch reset'],
  ['18:00','Strength Yoga','50 min • sweat + stretch'],
  ['20:15','Slow Recovery','35 min • downshift'],
]

const library = [
  {title:'Power Flow', desc:'Dynamic vinyasa built for strength, stamina and focus.', icon:<Dumbbell/>},
  {title:'Mobility Reset', desc:'Hip, shoulder and spine sessions for better movement.', icon:<Waves/>},
  {title:'Sport Recovery', desc:'Low-impact classes for runners, lifters and busy bodies.', icon:<Calendar/>},
]

export default function Home(){
  return <main>
    <nav className="nav"><div className="container nav-inner"><a className="brand" href="#">GoodYoga</a><div className="links"><a href="#studio">Studio</a><a href="#classes">Classes</a><a href="#pricing">Membership</a><a href="#retreats">Retreats</a></div><a className="btn dark" href="#pricing">Start trial</a></div></nav>

    <section className="hero"><div className="container hero-grid"><div><div className="eyebrow">Minimal sporty yoga studio</div><h1>Feel good. Move well.</h1><p className="large">Yoga for people who like clean design, strong sessions and simple routines. Stream classes, join live flows, and build a movement ritual that actually fits your life.</p><div className="hero-actions"><a className="btn lime" href="#pricing">Start 7-day trial <ArrowRight size={16}/></a><a className="btn" href="#classes"><Play size={16}/> View classes</a></div></div><div className="hero-card"><div className="orb"/><div className="pose">◒</div><div><div className="eyebrow" style={{color:'#d9ff3f'}}>Today’s focus</div><h2 style={{fontSize:54,letterSpacing:'-.06em',lineHeight:.9,margin:'14px 0'}}>Strength, breath, recovery.</h2><div className="metric-row"><div className="metric"><strong>120+</strong><span>classes</span></div><div className="metric"><strong>15</strong><span>programs</span></div><div className="metric"><strong>24/7</strong><span>access</span></div></div></div></div></div></section>

    <section id="studio" className="section"><div className="container"><div className="section-head"><h2>Online studio, built like training.</h2><p className="muted">Choose a flow by time, level, goal or body focus.</p></div><div className="cards">{library.map((item)=><div className="card" key={item.title}><div className="tag">{item.icon} Studio</div><h3>{item.title}</h3><p className="muted">{item.desc}</p><a className="btn" href="#pricing">Explore</a></div>)}</div></div></section>

    <section id="classes" className="section"><div className="container split"><div className="panel"><div className="eyebrow">Live weekly classes</div><h2>Train calm. Stay consistent.</h2><p className="large">A simple weekly schedule combining athletic yoga, mobility, core strength and deep recovery.</p><a className="btn dark" href="#contact">Book intro call</a></div><div className="schedule">{classes.map(([time,name,meta])=><div className="class-row" key={name}><strong>{time}</strong><div><b>{name}</b><br/><span className="muted">{meta}</span></div><a className="btn" href="#pricing">Join</a></div>)}</div></div></section>

    <section id="pricing" className="section"><div className="container"><div className="section-head"><h2>Memberships.</h2><p className="muted">Stripe-ready pricing sections. Connect payments when you deploy.</p></div><div className="cards"><div className="price"><div className="tag">Starter</div><h3>Drop-in</h3><div className="amount">£12</div><p className="muted">Single live class access.</p><p><Check size={16}/> One live session</p><p><Check size={16}/> Replay for 48 hours</p><a className="btn" href="#contact">Choose</a></div><div className="price featured"><div className="tag" style={{borderColor:'rgba(255,255,255,.25)'}}>Best value</div><h3>Monthly</h3><div className="amount">£29</div><p>Unlimited library + live weekly classes.</p><p><Check size={16}/> Full video library</p><p><Check size={16}/> Weekly live classes</p><p><Check size={16}/> Programs + challenges</p><a className="btn lime" href="#contact">Start trial</a></div><div className="price"><div className="tag">Premium</div><h3>Annual</h3><div className="amount">£249</div><p className="muted">Best for consistent practice.</p><p><Check size={16}/> 2 months free</p><p><Check size={16}/> Retreat early access</p><a className="btn" href="#contact">Choose</a></div></div></div></section>

    <section id="retreats" className="section"><div className="container split"><div className="panel" style={{background:'#111',color:'#fff'}}><div className="eyebrow" style={{color:'#d9ff3f'}}>Retreats</div><h2>Sporty escapes. Soft recovery.</h2><p className="large" style={{color:'#ddd'}}>Weekend retreats with movement, breathwork, clean food and space to reset.</p></div><div className="cards" style={{gridTemplateColumns:'1fr'}}><div className="card"><span className="tag">Coming soon</span><h3>GoodYoga Reset Weekend</h3><p className="muted">A two-night UK retreat designed around morning power flows, evening recovery and simple luxury.</p><a className="btn" href="#contact">Join waitlist</a></div></div></div></section>

    <section id="contact" className="section"><div className="container"><div className="section-head"><h2>Ready to launch GoodYoga?</h2><p className="muted">Replace this form with Formspree, Netlify Forms, or your CRM.</p></div><form className="panel" action="mailto:hello@goodyoga.co" method="post"><div className="split"><input required placeholder="Name" style={input}/><input required placeholder="Email" style={input}/></div><textarea placeholder="What are you looking for?" rows={5} style={{...input,width:'100%',marginTop:14}}/><button className="btn dark" style={{marginTop:14}}>Send message</button></form></div></section>

    <footer className="footer"><div className="container footer-grid"><div><div className="brand">GoodYoga</div><p className="muted">Minimal sporty yoga for modern movement.</p></div><div className="links" style={{display:'flex'}}><a href="#studio">Studio</a><a href="#pricing">Membership</a><a href="#contact">Contact</a></div></div></footer>
  </main>
}
const input={border:'1px solid #deded5',borderRadius:18,padding:'18px 20px',fontSize:16,background:'#fff',width:'100%'}
