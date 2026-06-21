import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Globe, Sun, Moon, Plane, BarChart3, 
  Map, Briefcase, TrendingUp, Info, ChevronRight,
  ShieldCheck, Zap, Layers, Users
} from 'lucide-react';

const App = () => {
  // State Management
  const [lang, setLang] = useState('en'); // 'en' or 'zh'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Content Dictionary (Expanded based on TP1.docx)
  const content = {
    en: {
      title: "Strategic Management of Multinational Corporations",
      subtitle: "Term Project: EVA Air (長榮航空)",
      course: "Strategic Management of Multinational Corporations (EMI)",
      advisor: "Prof. Shihmin Lo, Ph.D.",
      dept: "Department of International Business Studies, NCNU",
      nav: {
        overview: "Overview",
        pestel: "PESTEL Analysis",
        lifecycle: "Industry Life Cycle",
        financials: "Financials 2025",
        summary: "4P Framework"
      },
      pestel: {
        title: "Macro Analysis - PESTEL",
        description: "Focusing on the critical external factors impacting EVA Air's strategic landscape.",
        items: [
          { 
            category: "Political", 
            title: "Geopolitical Tensions & Regulations", 
            text: "Ongoing conflicts in regions such as Ukraine and the Middle East disrupt global aviation routes. These situations often lead to longer flight paths, increased fuel consumption, and reduced passenger willingness to travel. Additionally, EVA Air must comply with stringent safety and public health regulations set by Taiwan's authorities and international aviation organizations, limiting operational flexibility and increasing compliance costs." 
          },
          { 
            category: "Economic", 
            title: "Fuel, Forex, & Demand Shifts", 
            text: "Changes in global oil prices, combined with high interest rates and economic uncertainty, significantly influence operating expenses and profitability. As a global carrier, EVA Air is highly exposed to foreign exchange fluctuations. Furthermore, the industry is transitioning from the pandemic-era surge in air cargo demand back toward passenger-focused revenue, though demand remains volatile." 
          },
          { 
            category: "Social", 
            title: "Travel Recovery & Safety Expectations", 
            text: "International travel demand is rebounding rapidly post-pandemic, particularly in the Asia-Pacific region, creating pressure on airline capacity and operations. Passengers now prioritize hygiene and safety standards more than ever, making these factors essential for maintaining brand trust and competitiveness." 
          }
        ]
      },
      lifecycle: {
        title: "Industry Life Cycle",
        stage: "Late Maturity + Post-Pandemic Recovery",
        points: [
          "Growth Stage (1990s-2010s): High growth driven by globalization, rising middle class in Asia, and expansion of international routes. EVA Air introduced innovations like premium economy class.",
          "Maturity Stage (Pre-COVID): Characterized by slower growth, intense competition on service and price, and relatively thin profit margins.",
          "Disruption & Recovery (COVID → Post-COVID): Massive demand collapse forced a shift to cargo operations. Post-2022 recovery is driven by 'revenge travel' and supply chain demands.",
          "Current Position: EVA Air is in a hybrid 'Recovery + selective growth' stage. It leverages a stable revenue base, a strong brand known for service and safety, and a strategic focus on efficiency, cargo, and premium services."
        ]
      },
      financials: {
        title: "2025 Performance Data",
        revenue: "NT$ 220.33B",
        profit: "NT$ 26.15B",
        eps: "NT$ 4.84",
        passengers: "13.33M",
        segments: {
          passenger: "Passenger (NT$ 140.34B)",
          cargo: "Cargo (NT$ 54.76B)"
        },
        details: {
          passengerDetails: "-3.2% YoY. Growth constrained by intense competition and fare pressure in the passenger market.",
          cargoDetails: "+5% YoY (Volume +7%). A key growth driver fueled by AI, semiconductor demand, and high-performance computing shipments."
        }
      },
      footer: {
        version: "v1.2.1 (TP1 Detailed Content)",
        copyright: "© 2024 SMMC Term Project. Academic Use Only.",
        members: "Group Members: [Student IDs & Names]"
      }
    },
    zh: {
      title: "跨國企業策略管理",
      subtitle: "期末專案：長榮航空 (EVA Air)",
      course: "跨國企業策略管理 (全英文授課)",
      advisor: "羅士閔 博士",
      dept: "國立暨南國際大學 國際企業學系",
      nav: {
        overview: "概覽",
        pestel: "PESTEL 分析",
        lifecycle: "產業生命週期",
        financials: "2025 財務績效",
        summary: "4P 策略框架"
      },
      pestel: {
        title: "宏觀環境分析 - PESTEL",
        description: "聚焦影響長榮航空策略佈局的最關鍵外部因素。",
        items: [
          { 
            category: "政治", 
            title: "地緣政治緊張與法規規範", 
            text: "烏克蘭與中東等地區的持續衝突擾亂了全球航空路線。這些情況通常導致飛行路徑延長、燃油消耗增加，並降低旅客的出行意願。此外，長榮航空必須遵守台灣當局和國際航空組織制定的嚴格安全和公共衛生法規，這限制了營運彈性並增加了合規成本。" 
          },
          { 
            category: "經濟", 
            title: "燃油、匯率與需求轉移", 
            text: "全球油價波動，加上高利率和經濟不確定性，顯著影響營運費用和整體獲利能力。作為一家全球性航空公司，長榮航空高度暴露於外匯波動風險中。此外，產業正從疫情期間空運需求激增的狀態，轉型回歸以客運為主的營收模式，但需求仍具波動性。" 
          },
          { 
            category: "社會", 
            title: "旅遊復甦與安全期望", 
            text: "疫情後國際旅遊需求快速反彈，尤其是在亞太地區，這對航空公司的運能和營運造成壓力。旅客比以往任何時候都更加重視衛生和安全標準，這使得這些因素成為維持品牌信任和競爭力的關鍵。" 
          }
        ]
      },
      lifecycle: {
        title: "產業生命週期",
        stage: "成熟期晚期 + 疫後復甦",
        points: [
          "成長期 (1990-2010年代)：受全球化、亞洲中產階級崛起及國際航線擴張推動的高成長。長榮航空推出了豪華經濟艙等創新服務。",
          "成熟期 (疫情前)：特徵為成長放緩、服務與價格競爭激烈，以及相對微薄的利潤空間。",
          "中斷與復甦 (疫情 → 疫後)：需求急劇崩潰迫使重心轉向貨運。2022年後的復甦主要由「報復性旅遊」和供應鏈需求驅動。",
          "目前定位：長榮航空處於混合的「復甦 + 選擇性成長」階段。憑藉穩定的營收基礎、以服務和安全聞名的強大品牌，以及對效率、貨運和優質服務的策略聚焦。"
        ]
      },
      financials: {
        title: "2025 年度績效指標",
        revenue: "新台幣 2203.3 億",
        profit: "新台幣 261.5 億",
        eps: "4.84 元",
        passengers: "1333 萬人次",
        segments: {
          passenger: "客運業務 (NT$ 1403.4 億)",
          cargo: "貨運業務 (NT$ 547.6 億)"
        },
        details: {
          passengerDetails: "年減 3.2%。由於客運市場競爭激烈和票價壓力，成長受到限制。",
          cargoDetails: "年增 5% (運量成長 7%)。受惠於人工智慧、半導體需求及高效能運算設備的出貨，成為關鍵成長動能。"
        }
      },
      footer: {
        version: "版本 v1.2.1 (TP1 詳細內容)",
        copyright: "© 2024 SMMC 期末報告。僅限學術使用。",
        members: "小組成員：[學號與姓名]"
      }
    }
  };

  const t = content[lang];

  // Theme Logic
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // UI Components
  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#005F29] text-white transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out shadow-2xl`}>
      <div className="p-6 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-2">
          <Plane className="rotate-45 text-[#EA5400]" />
          <span className="font-bold tracking-wider">EVA AIR SPA</span>
        </div>
        <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
      </div>
      <nav className="mt-6 space-y-2 px-4">
        {Object.entries(t.nav).map(([key, label]) => (
          <button
            key={key}
            onClick={() => { setActiveTab(key); setIsMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === key ? 'bg-[#EA5400] text-white' : 'hover:bg-white/10'}`}
          >
            {key === 'overview' && <Info size={18} />}
            {key === 'pestel' && <Globe size={18} />}
            {key === 'lifecycle' && <TrendingUp size={18} />}
            {key === 'financials' && <BarChart3 size={18} />}
            {key === 'summary' && <ShieldCheck size={18} />}
            {label}
          </button>
        ))}
      </nav>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Header */}
      <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md flex items-center justify-between px-4 h-16 ${isDarkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <Menu size={24} className="text-[#009A42]" />
          </button>
          <div className="hidden sm:block">
            <h1 className="font-bold text-sm text-[#009A42] uppercase tracking-tighter">EVA AIR Strategic Management</h1>
            <p className="text-[10px] opacity-60">SMMC Term Project 2024</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium border rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border-[#009A42] text-[#009A42]"
          >
            <Globe size={14} />
            {lang === 'en' ? '繁中' : 'EN'}
          </button>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 text-slate-500 hover:text-[#EA5400] transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <Sidebar />

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-8 pb-32 animate-in fade-in duration-700">
        
        {activeTab === 'overview' && (
          <section className="space-y-8">
            <div className="relative overflow-hidden rounded-3xl bg-[#005F29] p-8 md:p-12 text-white">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.subtitle}</h2>
                <p className="text-lg opacity-90 max-w-2xl">{t.course}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2 text-sm">
                    {t.advisor}
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2 text-sm">
                    {t.dept}
                  </div>
                </div>
              </div>
              <Plane className="absolute -bottom-10 -right-10 w-64 h-64 opacity-10 rotate-12" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-[#009A42]">
                  <Users size={20} /> Group Objective
                </h3>
                <p className="text-sm leading-relaxed opacity-80">
                  Analyzing EVA Air's strategic positioning within the global aviation landscape, focusing on sustainability, digital transformation, and competitive resilience.
                </p>
              </div>
              <div className="p-6 rounded-2xl border dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-[#EA5400]">
                  <Layers size={20} /> Strategic Scope
                </h3>
                <p className="text-sm leading-relaxed opacity-80">
                  Coverage includes TP1 (Macro/Industry), TP2 (Internal Resource-Based View), and TP3 (Corporate/Vertical Integration).
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'pestel' && (
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6 dark:border-slate-700">
              <div>
                <h2 className="text-3xl font-bold">{t.pestel.title}</h2>
                <p className="opacity-60 mt-2">{t.pestel.description}</p>
              </div>
              <div className="flex gap-2">
                <span className="bg-[#009A42]/10 text-[#009A42] text-[10px] px-2 py-1 rounded font-bold uppercase">External</span>
                <span className="bg-[#EA5400]/10 text-[#EA5400] text-[10px] px-2 py-1 rounded font-bold uppercase">Macro</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.pestel.items.map((item, idx) => (
                <div key={idx} className="group p-6 rounded-2xl border hover:border-[#009A42] transition-all bg-white dark:bg-slate-800 dark:border-slate-700 shadow-sm hover:shadow-md flex flex-col h-full">
                  <div className="text-[10px] font-bold text-[#EA5400] mb-2 uppercase tracking-widest">{item.category}</div>
                  <h4 className="font-bold mb-3 group-hover:text-[#009A42] transition-colors">{item.title}</h4>
                  <p className="text-sm opacity-70 leading-relaxed flex-grow">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'lifecycle' && (
          <section className="space-y-8">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#009A42] to-[#005F29] text-white">
              <h2 className="text-2xl font-bold mb-2">{t.lifecycle.title}</h2>
              <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-medium mb-6">
                {t.lifecycle.stage}
              </div>
              <div className="space-y-4">
                {t.lifecycle.points.map((p, i) => (
                  <div key={i} className="flex items-start gap-4 bg-black/10 p-4 rounded-xl">
                    <ChevronRight className="mt-1 flex-shrink-0 text-[#EA5400]" size={18} />
                    <p className="text-sm opacity-90 leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-6 border rounded-2xl dark:border-slate-700 bg-white dark:bg-slate-800">
               <h3 className="font-bold mb-4">Market Characteristics</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Growth", value: "Hybrid / Recovery" },
                    { label: "Competitors", value: "Global Carriers" },
                    { label: "Margins", value: "Thin (Cost Focus)" },
                    { label: "Product", value: "Service / Safety Focus" }
                  ].map((stat, i) => (
                    <div key={i} className="text-center p-4 border rounded-xl dark:border-slate-700">
                      <div className="text-[10px] opacity-60 uppercase mb-1">{stat.label}</div>
                      <div className="font-bold text-[#009A42]">{stat.value}</div>
                    </div>
                  ))}
               </div>
            </div>
          </section>
        )}

        {activeTab === 'financials' && (
          <section className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                 { icon: <TrendingUp />, label: "Revenue", val: t.financials.revenue, color: "text-[#009A42]" },
                 { icon: <Zap />, label: "Net Profit", val: t.financials.profit, color: "text-[#EA5400]" },
                 { icon: <Briefcase />, label: "EPS", val: t.financials.eps, color: "text-[#009A42]" },
                 { icon: <Users />, label: "PAX", val: t.financials.passengers, color: "text-blue-500" },
               ].map((item, i) => (
                 <div key={i} className="p-6 rounded-2xl border dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm flex flex-col items-center justify-center text-center">
                    <div className={`p-3 rounded-full bg-slate-50 dark:bg-slate-900 mb-4 ${item.color}`}>
                      {item.icon}
                    </div>
                    <div className="text-xs opacity-50 mb-1">{item.label}</div>
                    <div className="text-lg font-black tracking-tight">{item.val}</div>
                 </div>
               ))}
            </div>

            <div className="p-8 border rounded-3xl dark:border-slate-700 bg-white dark:bg-slate-800">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Map size={24} className="text-[#009A42]" /> Segment Analysis (2025)
              </h3>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{t.financials.segments.passenger}</span>
                    <span className="text-[#EA5400] font-bold">-3.2% YoY</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                    <div className="bg-[#009A42] h-full w-[72%]" />
                  </div>
                  <p className="text-xs opacity-70 mt-2">{t.financials.details.passengerDetails}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{t.financials.segments.cargo}</span>
                    <span className="text-[#009A42] font-bold">+5% YoY</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                    <div className="bg-[#EA5400] h-full w-[28%]" />
                  </div>
                  <p className="text-xs opacity-70 mt-2">{t.financials.details.cargoDetails}</p>
                </div>
              </div>
              <p className="mt-8 text-xs italic opacity-50 border-t pt-4 dark:border-slate-700">
                Source: Extracted from provided TP1 document (EVA Air 2025 Key Numbers). Load Factor: 77.8%.
              </p>
            </div>
          </section>
        )}

        {activeTab === 'summary' && (
           <section className="space-y-8 text-center py-12">
             <div className="max-w-2xl mx-auto space-y-4">
                <ShieldCheck size={64} className="mx-auto text-[#009A42] mb-4" />
                <h2 className="text-3xl font-bold italic">“Sharing the World, Flying Together”</h2>
                <p className="opacity-70 text-lg">
                  Concluding the external macro-analysis (TP1) to set the stage for TP2: Internal Resource-Based View and the VRIN Framework.
                </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
               {['Position', 'Priority', 'Posture', 'Profit'].map((p) => (
                 <div key={p} className="p-6 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
                   <span className="font-bold text-lg text-[#009A42] mb-2">{p}</span>
                   <span className="text-xs opacity-70">Pending final TP1 conclusion</span>
                 </div>
               ))}
             </div>
           </section>
        )}

      </main>

      {/* Footer */}
      <footer className={`fixed bottom-0 w-full border-t py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-medium tracking-tight uppercase z-30 transition-colors ${isDarkMode ? 'bg-slate-900/90 border-slate-700 text-slate-400' : 'bg-white/90 border-slate-200 text-slate-500'}`}>
        <div className="flex flex-col items-center sm:items-start">
          <p>{t.footer.version}</p>
          <p className="text-[#EA5400]">{t.footer.copyright}</p>
        </div>
        <div className="text-center sm:text-right text-[#009A42]">
          <p className="font-bold">{t.footer.members}</p>
          <p>National Chi Nan University</p>
        </div>
      </footer>
    </div>
  );
};

export default App;