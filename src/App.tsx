import React, { useState } from 'react';
import { 
  Shield, 
  PlusCircle, 
  Layers, 
  Settings, 
  ChevronRight, 
  Globe, 
  AlertCircle, 
  Clock, 
  CheckCircle2,
  ExternalLink,
  Trash2,
  Copy,
  Zap,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'dashboard' | 'setup' | 'fleet' | 'vault';

interface Domain {
  id: string;
  name: string;
  status: 'active' | 'quarantine';
  quarantineTime?: string;
  updatedAt: string;
}

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
      active 
        ? 'bg-ghost-accent text-white shadow-lg shadow-ghost-accent/20' 
        : 'hover:bg-white/5 text-gray-500 hover:text-gray-200'
    }`}
  >
    <Icon size={18} strokeWidth={active ? 2.5 : 2} />
    <span className="text-xs font-semibold tracking-tight uppercase">
      {label}
    </span>
  </button>
);

const GlassCard = ({ children, className = "", ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => (
  <div className={`glass-card p-6 ${className}`} {...props}>
    {children}
  </div>
);

const HealthMeter = ({ percentage }: { percentage: number }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg className="w-40 h-40 transform -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-white/5"
        />
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="text-ghost-accent"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white tracking-tighter">{percentage}%</span>
        <span className="text-[9px] uppercase tracking-widest text-ghost-muted font-bold">Healthy</span>
      </div>
    </div>
  );
};

// --- Main Views ---

const DashboardView = ({ domains, onAddDomain }: { domains: Domain[], onAddDomain: () => void }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <GlassCard className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-ghost-card to-ghost-bg p-8">
            <HealthMeter percentage={98} />
            <button 
              onClick={onAddDomain}
              className="action-button w-full mt-8 flex items-center justify-center gap-2 group"
            >
              <PlusCircle size={18} className="group-hover:rotate-90 transition-transform" />
              Add New Domain
            </button>
          </GlassCard>
        </div>
        
        <div className="col-span-12 lg:col-span-8">
          <GlassCard className="h-full flex flex-col justify-between border-l-4 border-l-ghost-accent">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Clock className="text-ghost-accent" size={16} />
                <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-ghost-muted">Active Quarantine Monitor</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-5 bg-black/40 border border-white/5 rounded-xl transition-all hover:border-ghost-accent/30 group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-ghost-accent/10 flex items-center justify-center text-ghost-accent group-hover:bg-ghost-accent group-hover:text-white transition-all">
                      <Globe size={18} />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold tracking-tight">sales.outbound-ghost.com</div>
                      <div className="text-[9px] text-ghost-muted uppercase font-bold tracking-widest">Target: Smartlead Node</div>
                    </div>
                  </div>
                  <div className="font-mono text-ghost-accent text-xl font-bold">14:22:04</div>
                </div>
                <div className="px-2">
                  <p className="text-xs text-ghost-muted italic font-light">
                    • 3 active domains currently in delivery warm-up phase (48h safety lockout).
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <div className="flex-1 p-5 bg-black/40 border border-white/5 rounded-xl">
                <div className="text-3xl font-bold text-white tracking-tighter mb-1">{domains.length}</div>
                <div className="text-[9px] uppercase tracking-widest text-ghost-muted font-bold">Infra Assets</div>
              </div>
              <div className="flex-1 p-5 bg-black/40 border border-white/5 rounded-xl">
                <div className="text-3xl font-bold text-white tracking-tighter mb-1">42</div>
                <div className="text-[9px] uppercase tracking-widest text-ghost-muted font-bold">Edge Redirects</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Global Traffic', val: '1.2M', sub: 'Requests / Sec', color: 'text-ghost-accent' },
          { label: 'Infrastructure', val: '99.9%', sub: 'Real-time Uptime', color: 'text-emerald-500' },
          { label: 'Security Layer', val: '128', sub: 'Threats Neutralized', color: 'text-ghost-accent' }
        ].map((item, i) => (
          <GlassCard key={item.label} className="group hover:-translate-y-1">
            <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-ghost-muted mb-4">{item.label}</div>
            <div className={`text-4xl font-bold ${item.color} tracking-tighter mb-1`}>{item.val}</div>
            <div className="text-[10px] text-gray-500 font-medium">{item.sub}</div>
            <div className="mt-6 h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: [0.6, 0.8, 0.4][i] }}
                className={`h-full bg-current ${item.color.replace('text-', 'bg-')} origin-left opacity-30`}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

const FleetView = ({ domains }: { domains: Domain[] }) => (
  <GlassCard className="p-0 border-t-0 overflow-hidden relative">
    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-ghost-accent to-transparent opacity-50" />
    <div className="p-8 border-b border-ghost-border flex items-center justify-between bg-white/[0.01]">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight italic flex items-center gap-2">
          <Layers size={20} className="text-ghost-accent" />
          Domain Fleet
        </h2>
        <p className="text-xs text-ghost-muted mt-1">Real-time status of all distributed sales infrastructure.</p>
      </div>
      <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl backdrop-blur-md">
        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)] animate-pulse" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-500">Systems Nominal</span>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-black/40 text-[9px] tracking-[0.2em] font-bold uppercase text-ghost-muted">
          <tr>
            <th className="px-8 py-5">Subdomain Node</th>
            <th className="px-8 py-5">Integrity</th>
            <th className="px-8 py-5">Performance</th>
            <th className="px-8 py-5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ghost-border font-medium">
          {domains.map((d) => (
            <tr key={d.id} className={`transition-colors group ${
              d.status === 'quarantine' ? 'bg-amber-500/[0.03] hover:bg-amber-500/[0.05]' : 'hover:bg-white/[0.02]'
            }`}>
              <td className="px-8 py-6">
                <div className="flex flex-col">
                  <span className="text-white text-sm font-semibold tracking-tight">{d.name}</span>
                  {d.status === 'quarantine' && d.quarantineTime && (
                    <span className="text-[10px] text-amber-500/60 font-mono mt-1">Cooldown: {d.quarantineTime}</span>
                  )}
                </div>
              </td>
              <td className="px-8 py-6">
                <div className="flex items-center gap-2">
                  {d.status === 'quarantine' ? (
                    <motion.div
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <AlertCircle size={14} className="text-amber-500" />
                    </motion.div>
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-ghost-accent shadow-[0_0_8px_#818cf8]" />
                  )}
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
                    d.status === 'active' ? 'text-ghost-accent' : 'text-amber-500'
                  }`}>
                    {d.status === 'active' ? 'Secured' : 'Quarantine'}
                  </span>
                </div>
              </td>
              <td className="px-8 py-6">
                <div className="flex items-center gap-2 text-ghost-muted text-xs font-mono">
                  <Activity size={14} className={d.status === 'quarantine' ? 'text-amber-500/40' : 'text-emerald-500/40'} />
                  <span>{d.status === 'quarantine' ? 'Waiting' : 'Latency: 2ms'}</span>
                </div>
              </td>
              <td className="px-8 py-6 text-right">
                <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-ghost-muted hover:text-white transition-colors">
                    <Copy size={16} />
                  </button>
                  <button className="p-2 hover:bg-red-500/10 rounded-lg text-ghost-muted hover:text-red-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </GlassCard>
);

const SetupWizard = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-12 flex items-center justify-between px-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setStep(i)}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border transition-all duration-300 ${
              step >= i ? 'bg-ghost-accent border-ghost-accent text-white shadow-lg shadow-ghost-accent/20' : 'border-ghost-border text-ghost-muted'
            }`}>
              {i}
            </div>
            <span className={`text-[9px] uppercase tracking-widest font-bold transition-all ${step === i ? 'text-white' : 'text-ghost-muted'}`}>
              {['Domain', 'Alias', 'Mode', 'Forge'][i-1]}
            </span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <GlassCard className="py-12 px-10 border-t-4 border-t-ghost-accent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-ghost-accent/5 blur-[80px] -mr-16 -mt-16" />
            
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white tracking-tight">Select Root Domain</h3>
                  <p className="text-sm text-ghost-muted mt-2">Choose the primary bridge for deployment.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-ghost-muted ml-1">Connected Domains</label>
                  <select className="w-full bg-ghost-bg border border-ghost-border rounded-xl py-4 px-5 text-white font-semibold appearance-none focus:outline-none focus:border-ghost-accent transition-all ring-ghost-accent/20 focus:ring-4">
                    <option>mysite.com</option>
                    <option>growth-agency.io</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white tracking-tight">Identity Extraction</h3>
                  <p className="text-sm text-ghost-muted mt-2">Manifest the subdomain layer for your campaign.</p>
                </div>
                <div className="flex gap-3">
                  <input 
                    placeholder="E.G. SALES" 
                    className="flex-1 bg-ghost-bg border border-ghost-border rounded-xl py-4 px-5 text-sm font-bold uppercase tracking-widest text-white focus:outline-none focus:border-ghost-accent transition-all"
                  />
                  <button className="bg-ghost-accent/10 border border-ghost-accent/20 text-ghost-accent px-6 rounded-xl hover:bg-ghost-accent hover:text-white transition-all">
                    <Zap size={20} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white tracking-tight">Provisioning Protocol</h3>
                  <p className="text-sm text-ghost-muted mt-2">Select the security configuration for this alias.</p>
                </div>
                <div className="grid gap-3">
                  <button className="flex flex-col items-start p-5 rounded-xl bg-ghost-accent text-white transition-all group">
                    <span className="font-bold text-lg">Full Deployment Suite</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-70">SPF + DMARC + CNAME Tracking</span>
                  </button>
                  <button className="flex flex-col items-start p-5 rounded-xl bg-ghost-bg border border-ghost-border text-gray-400 hover:bg-white/5 transition-all">
                    <span className="font-bold text-lg text-white">Stealth Redirect</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-50">301 Shadow Protocol only</span>
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center py-4 space-y-8">
                <div className="w-20 h-20 bg-ghost-accent/10 rounded-2xl flex items-center justify-center mx-auto border border-ghost-accent/20 group">
                  <Shield size={32} className="text-ghost-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Forge Readiness</h3>
                  <p className="text-sm text-ghost-muted mt-2 px-10 italic font-light">Commencing multi-layer DNS propagation and SSL automation.</p>
                </div>
                <button 
                  onClick={() => setStep(1)}
                  className="action-button w-full py-4 text-sm tracking-widest uppercase"
                >
                  Initiate Global Deploy
                </button>
              </div>
            )}

            {step < 4 && (
              <div className="mt-10 flex gap-4">
                {step > 1 && (
                  <button 
                    onClick={() => setStep(s => s - 1)}
                    className="flex-1 py-3 px-4 border border-ghost-border rounded-xl text-ghost-muted hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
                  >
                    Back
                  </button>
                )}
                <button 
                  onClick={() => setStep(s => s + 1)}
                  className="flex-[2] py-3 px-4 bg-white text-black rounded-xl font-bold uppercase text-[10px] tracking-widest hover:brightness-90 transition-all"
                >
                  Continue
                </button>
              </div>
            )}
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const mockDomains: Domain[] = [
    { id: '1', name: 'sales.mysite.com', status: 'active', updatedAt: '2h ago' },
    { id: '2', name: 'hq.mysite.com', status: 'active', updatedAt: '5h ago' },
    { id: '3', name: 'outreach.mysite.com', status: 'quarantine', quarantineTime: '14h 22m', updatedAt: '1h ago' },
    { id: '4', name: 'hello.growth-agency.io', status: 'active', updatedAt: '12h ago' },
  ];

  return (
    <div className="flex h-screen bg-ghost-bg ghost-gradient overflow-hidden relative">
      {/* Dynamic Glass Circles for Depth */}
      <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-ghost-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-ghost-accent/3 rounded-full blur-[100px] pointer-events-none" />

      {/* Sidebar Overlay */}
      <div className="fixed inset-0 bg-black/40 pointer-events-none" />

      {/* Sidebar */}
      <aside className="w-64 border-r border-ghost-border bg-black/40 backdrop-blur-3xl relative z-10 flex flex-col p-6">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-8 h-8 rounded-lg bg-ghost-accent flex items-center justify-center text-white shadow-lg shadow-ghost-accent/40">
            <Shield size={18} fill="white" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white italic">GHOST</span>
        </div>

        <nav className="flex-1 space-y-3">
          <SidebarItem 
            icon={Activity} 
            label="Dashboard" 
            active={currentView === 'dashboard'} 
            onClick={() => setCurrentView('dashboard')} 
          />
          <SidebarItem 
            icon={PlusCircle} 
            label="Add Domain" 
            active={currentView === 'setup'} 
            onClick={() => setCurrentView('setup')} 
          />
          <SidebarItem 
            icon={Layers} 
            label="My Domains" 
            active={currentView === 'fleet'} 
            onClick={() => setCurrentView('fleet')} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={currentView === 'vault'} 
            onClick={() => setCurrentView('vault')} 
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-ghost-border px-1">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-ghost-accent/20 border border-ghost-accent/30 flex items-center justify-center text-ghost-accent font-bold text-xs">
                GN
              </div>
              <div>
                <div className="text-[10px] font-bold text-white uppercase tracking-widest leading-none">Ghost Node</div>
                <div className="text-[9px] text-ghost-muted mt-1 font-bold">Standard Tier</div>
              </div>
            </div>
            <button className="secondary-button !py-2 !px-0 w-full text-[10px] uppercase font-bold tracking-widest bg-ghost-accent/5">Upgrade Tier</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 px-8 py-10 lg:px-12">
        <header className="flex justify-between items-start mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-6 bg-ghost-accent" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-ghost-accent">Command Hub</span>
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tight italic">
              {currentView === 'dashboard' ? 'Overview' : 
               currentView === 'setup' ? 'Setup Wizard' : 
               currentView === 'fleet' ? 'My Domains' : 'Settings'}
            </h1>
            <p className="mt-2 text-sm text-ghost-muted max-w-sm">
              {currentView === 'dashboard' && "Monitoring delivery health across all active sales silos."}
              {currentView === 'setup' && "Provisioning one-click secure sales infrastructure aliases."}
              {currentView === 'fleet' && "Deployment status and latency metrics for edge instances."}
              {currentView === 'vault' && "Manage your edge propagation tokens and global credentials."}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-ghost-card border border-ghost-border p-1.5 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-2" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-500 mr-2">Edge Live</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'dashboard' && <DashboardView domains={mockDomains} onAddDomain={() => setCurrentView('setup')} />}
            {currentView === 'fleet' && <FleetView domains={mockDomains} />}
            {currentView === 'setup' && <SetupWizard />}
            {currentView === 'vault' && (
              <div className="max-w-xl mx-auto space-y-6">
                <GlassCard className="border-t-4 border-t-ghost-accent">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-ghost-accent/10 rounded-lg text-ghost-accent">
                      <Globe size={18} />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">Cloudflare Integration</h3>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-widest text-ghost-muted mb-2 block ml-1">API Token</label>
                      <input type="password" value="••••••••••••••••••••" readOnly className="w-full bg-black/60 border border-ghost-border rounded-xl p-4 text-white font-mono text-sm focus:outline-none" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-widest text-ghost-muted mb-2 block ml-1">Zone Identifier</label>
                      <input type="text" value="8f921...821b" readOnly className="w-full bg-black/60 border border-ghost-border rounded-xl p-4 text-white font-mono text-xs focus:outline-none" />
                    </div>
                  </div>
                  <button className="action-button w-full mt-8 uppercase tracking-widest text-xs font-bold">Synchronize Token</button>
                </GlassCard>
                
                <div className="p-6 rounded-xl bg-ghost-accent/5 border border-ghost-accent/10 flex items-start gap-4">
                  <div className="p-2 bg-ghost-accent text-white rounded-lg shrink-0">
                    <Shield size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-tight">Ghost AI Provisioning</h4>
                    <p className="text-xs text-ghost-muted mt-1 leading-relaxed">System-provided OpenAI telemetry is active. Subdomain suggestions and deliverability analysis are handled automatically by our backend Ghost Engine.</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-20 pt-8 border-t border-ghost-border flex justify-between items-center opacity-40">
          <div className="text-[9px] uppercase font-bold tracking-[0.3em] text-ghost-muted">Ghost Sales Infrastructure / Secure Silent Speed</div>
          <div className="text-[9px] font-mono font-bold text-ghost-muted">&copy; 2026 INFRASTRUCTURE_NODES_ACTIVE</div>
        </footer>
      </main>
    </div>
  );
}
