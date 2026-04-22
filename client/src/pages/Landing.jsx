import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, BookOpen, Building2, Users, Search, Bot, Star, 
  ShieldAlert, Cpu, Heart, Share2, MessageSquare, ChevronRight,
  GraduationCap, TrendingUp, Compass, Award
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navbar - Sticky with Blur */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl leading-none">
              B
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block text-text-primary">BatchWise</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
            <a href="#problem" className="hover:text-primary transition-colors">The Problem</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <Link to="/login" className="font-medium text-text-secondary hover:text-primary transition-colors">
              Login
            </Link>
            <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-all shadow-sm hover:shadow-primary/20">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary mb-6">
              <span className="flex w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              The Central Campus Brain
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.1] mb-6">
              Stop letting campus knowledge <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent relative">graduate.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3"/></svg>
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary mb-10 leading-relaxed max-w-xl">
              BatchWise centralizes interview experiences, study materials, and candid feedback. The definitive platform for seniors to pass the baton, anonymously or loud and proud.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
              <Link to="/register" className="btn-primary text-base px-8 py-3.5 flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                Join Your Campus <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="bg-white border text-text-primary border-border text-base px-8 py-3.5 flex items-center justify-center gap-2 rounded-lg hover:bg-slate-50 transition-colors font-medium">
                Explore Platform
              </Link>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-text-muted font-medium border-t border-border w-full pt-6">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> 10k+ Posts</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary"></div> 50+ Campuses</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-400"></div> 1M+ Insights</div>
            </div>
          </div>

          <div className="relative hidden lg:block perspective-1000">
            {/* Mock Post Card */}
            <div className="animate-float rotate-y-[-5deg] rotate-x-[5deg] bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-border p-5 max-w-md ml-auto relative">
              <div className="absolute -left-6 top-6 bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-rose-200 flex items-center gap-1">
                <ShieldAlert size={12}/> Anonymous
              </div>
              <div className="absolute -right-4 -top-4 bg-primary text-white w-12 h-12 flex items-center justify-center rounded-full text-xs font-bold shadow-lg border-2 border-white transform rotate-12">
                +42<br/>Karma
              </div>
              <div className="flex gap-3 mb-4 mt-2">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">A</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-text-primary text-sm">Anonymous Senior</span>
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold tracking-wide">BATCH '24</span>
                  </div>
                  <span className="text-xs text-text-muted mt-0.5 block">Amazon SDE-1 Interview Experience</span>
                </div>
              </div>
              <h4 className="font-bold text-text-primary mb-2">How I cracked Amazon without CP.</h4>
              <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
                I focused entirely on standard LeetCode patterns and system design basics. In the cultural fit round, the key was strictly framing answers using the STAR format. Remember, they care more about...
              </p>
              <div className="flex gap-2 mb-4">
                <span className="badge bg-slate-100 text-slate-600">Company: Amazon</span>
                <span className="badge bg-slate-100 text-slate-600">Interviews</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 text-text-muted text-xs font-medium"><Heart size={14}/> 124</div>
                  <div className="flex items-center gap-1.5 text-text-muted text-xs font-medium"><MessageSquare size={14}/> 32</div>
                </div>
                <div className="flex items-center gap-1 text-primary text-xs font-semibold cursor-pointer">Read Full <ChevronRight size={14}/></div>
              </div>
            </div>
            
            {/* Background elements to make mock stand out */}
            <div className="absolute -z-10 top-1/2 left-[10%] w-64 h-64 bg-accent/20 rounded-full blur-[80px]"></div>
          </div>
        </div>
      </section>

      {/* Problem Section (Targeted at TPOs / Admins / Students) */}
      <section id="problem" className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">The Knowledge Decay Problem</h2>
            <p className="text-text-secondary text-lg">Every year, your most experienced students graduate, taking everything they learned with them.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-background border border-border">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 mb-5"><GraduationCap size={24}/></div>
              <h3 className="text-xl font-bold text-text-primary mb-2 text-balance">Lost Experiences</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Seniors face hundreds of interviews, learn what works, and graduate. Juniors start completely from scratch next year.</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-5"><Users size={24}/></div>
              <h3 className="text-xl font-bold text-text-primary mb-2 text-balance">Siloed Advice</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Valuable insights are trapped in private WhatsApp groups or exist purely via word-of-mouth among close peer circles.</p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-primary mb-5"><TrendingUp size={24}/></div>
              <h3 className="text-xl font-bold text-text-primary mb-2 text-balance">Repeated Mistakes</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Without an institutional memory, students repeat the same resume mistakes and fall for the same interview traps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Flow */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Dead Simple Workflow</h2>
            <p className="text-text-secondary">Designed for busy students and streamlined community building.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0"></div>
            
            {[
              { num: "01", title: "Join Workspace", desc: "Sign up via college email to access your exclusive campus hub.", icon: <Building2 size={24} /> },
              { num: "02", title: "Find Community", desc: "Filter by batch, branch, or specific clubs.", icon: <Search size={24} /> },
              { num: "03", title: "Read & Share", desc: "Post anonymously, upvote, or share resources.", icon: <Share2 size={24} /> },
              { num: "04", title: "Earn Karma", desc: "Climb the leaderboard by helping peers.", icon: <Award size={24} /> },
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4">
                <div className="w-16 h-16 bg-white border border-border text-primary font-bold text-xl rounded-full flex items-center justify-center mb-4 shadow-sm">
                  {step.icon}
                </div>
                <div className="text-sm font-bold text-primary mb-1">Step {step.num}</div>
                <h4 className="font-bold text-text-primary mb-2">{step.title}</h4>
                <p className="text-sm text-text-secondary px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-text-primary mb-4">Everything an engineering campus needs.</h2>
              <p className="text-text-secondary text-lg">Far beyond a generic forum.</p>
            </div>
            <Link to="/register" className="btn-secondary whitespace-nowrap">View All Features</Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Building2/>, color: "text-blue-500 bg-blue-50", title: "Specific Company Pages", desc: "Every company visiting your campus gets its own page containing past interview patterns and salary structures." },
              { icon: <ShieldAlert/>, color: "text-rose-500 bg-rose-50", title: "100% Anonymous Posting", desc: "Share salary numbers, tough PPO feedback, or ask \"dumb\" questions without any fear of judgement." },
              { icon: <Users/>, color: "text-purple-500 bg-purple-50", title: "Clubs & Communities", desc: "Dedicated streams for the coding club, robotics society, or the 2026 Graduating Batch." },
              { icon: <Bot/>, color: "text-emerald-500 bg-emerald-50", title: "BatchWise AI", desc: "An integrated AI trained to summarize long posts and extract key interview questions instantly." },
              { icon: <Search/>, color: "text-indigo-500 bg-indigo-50", title: "Deep Searchability", desc: "Filter by tag, company, batch year, or sort by strictly \"Highest Karma\" to find gold." },
              { icon: <Award/>, color: "text-amber-500 bg-amber-50", title: "Karma System", desc: "Quality control built in. Help others, gain reputation. Toxic posts are downvoted into oblivion." },
            ].map((feature, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all bg-background">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Coverage Pill Row */}
      <section className="py-16 bg-background overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
           <p className="text-sm font-semibold text-text-muted uppercase tracking-wider">Trusted by students placed at top firms</p>
        </div>
        <div className="w-full flex space-x-6 overflow-hidden">
           <div className="flex space-x-6 animate-marquee whitespace-nowrap px-4 opacity-70 hover:opacity-100 transition-opacity">
              {['Amazon', 'Microsoft', 'Google', 'TCS Digital', 'Infosys', 'Deloitte', 'Atlassian', 'Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Adobe', 'Cisco'].map((company, i) => (
                <div key={i} className="px-6 py-3 bg-surface border border-border rounded-full text-text-secondary font-semibold text-sm shadow-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-300"></span> {company}
                </div>
              ))}
              {/* Duplicate for infinite effect */}
              {['Amazon', 'Microsoft', 'Google', 'TCS Digital', 'Infosys', 'Deloitte', 'Atlassian', 'Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Adobe', 'Cisco'].map((company, i) => (
                <div key={`dup-${i}`} className="px-6 py-3 bg-surface border border-border rounded-full text-text-secondary font-semibold text-sm shadow-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-300"></span> {company}
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Loved by Campuses</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm flex flex-col justify-between">
               <div>
                  <div className="flex text-amber-400 mb-4"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
                  <p className="text-text-primary italic text-sm leading-relaxed mb-6">"I completely bombed my first few OA rounds. I found an anonymous post on BatchWise that mapped out the exact DP patterns asked. SDE-1 secured."</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-primary text-sm">RK</div>
                 <div>
                   <div className="font-bold text-sm">Rahul K.</div>
                   <div className="text-xs text-text-muted">Batch '25 • Placed Student</div>
                 </div>
               </div>
            </div>
            
            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm flex flex-col justify-between">
               <div>
                  <div className="flex text-amber-400 mb-4"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
                  <p className="text-text-primary italic text-sm leading-relaxed mb-6">"As an introverted senior, I didn't want to brag in groups. The anonymous feature lets me just drop my Amazon notes and go. Gained 500 karma overnight."</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-slate-100 border border-border rounded-full flex items-center justify-center"><ShieldAlert size={16} className="text-slate-400"/></div>
                 <div>
                   <div className="font-bold text-sm">Anonymous</div>
                   <div className="text-xs text-text-muted">Batch '24 • Top Contributor</div>
                 </div>
               </div>
            </div>

            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm flex flex-col justify-between">
               <div>
                  <div className="flex text-amber-400 mb-4"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
                  <p className="text-text-primary italic text-sm leading-relaxed mb-6">"We used to manually compile placement statistics PDFs. Now, students self-serve knowledge on BatchWise. Our overall placement metrics have visibly improved."</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center font-bold text-rose-600 text-sm">SP</div>
                 <div>
                   <div className="font-bold text-sm">Dr. S. Patel</div>
                   <div className="text-xs text-text-muted">Training & Placement Officer</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-dark"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10 blur-sm pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mt-20"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to leave a legacy?</h2>
           <p className="text-indigo-100 text-lg md:text-xl mb-10 max-w-2xl">
             Join thousands of students building the ultimate open-source knowledge base for their engineering campuses.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/register" className="bg-white text-primary text-lg px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-xl shadow-black/10 flex items-center justify-center gap-2">
                Create Account <ArrowRight size={20} />
              </Link>
           </div>
           <p className="text-indigo-200/60 text-sm mt-6">Free forever for students. No credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-xl leading-none">B</div>
              <span className="font-bold text-xl tracking-tight text-white">BatchWise</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The modern way for engineering campuses to share, preserve, and search placement experiences.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/explore" className="hover:text-white transition-colors">Explore</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">For Colleges</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Content Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Twitter (X)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-10 mt-10 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center text-slate-500">
          <p>© {new Date().getFullYear()} BatchWise Hub. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <span className="flex items-center gap-1">Built with <Heart size={12} className="text-rose-500"/> for students</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
