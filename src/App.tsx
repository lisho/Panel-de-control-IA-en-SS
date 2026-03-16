import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Cpu, 
  Wrench, 
  Menu, 
  X, 
  ExternalLink,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Settings
} from 'lucide-react';
import { courseBlocks as defaultBlocks, aiModels as defaultModels, aiTools as defaultTools } from './data';
import { CourseBlock, AIModel, AITool } from './types';
import AdminView from './Admin';

type Tab = 'dashboard' | 'contents' | 'models' | 'tools' | 'admin';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [blocks, setBlocks] = useState<CourseBlock[]>(() => {
    const saved = localStorage.getItem('app_blocks');
    return saved ? JSON.parse(saved) : defaultBlocks;
  });
  const [models, setModels] = useState<AIModel[]>(() => {
    const saved = localStorage.getItem('app_models');
    return saved ? JSON.parse(saved) : defaultModels;
  });
  const [tools, setTools] = useState<AITool[]>(() => {
    const saved = localStorage.getItem('app_tools');
    return saved ? JSON.parse(saved) : defaultTools;
  });

  React.useEffect(() => {
    localStorage.setItem('app_blocks', JSON.stringify(blocks));
  }, [blocks]);
  React.useEffect(() => {
    localStorage.setItem('app_models', JSON.stringify(models));
  }, [models]);
  React.useEffect(() => {
    localStorage.setItem('app_tools', JSON.stringify(tools));
  }, [tools]);

  const navItems = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard },
    { id: 'contents', label: 'Contenidos del Curso', icon: BookOpen },
    { id: 'models', label: 'Modelos de IA', icon: Cpu },
    { id: 'tools', label: 'Herramientas', icon: Wrench },
    { id: 'admin', label: 'Administración', icon: Settings },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'contents':
        return <ContentsView blocks={blocks} />;
      case 'models':
        return <ModelsView models={models} />;
      case 'tools':
        return <ToolsView tools={tools} />;
      case 'admin':
        return <AdminView blocks={blocks} setBlocks={setBlocks} models={models} setModels={setModels} tools={tools} setTools={setTools} />;
      default:
        return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-2 text-indigo-700 font-semibold">
          <GraduationCap size={24} />
          <span>IA en Servicios Sociales</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md hover:bg-slate-100 text-slate-600"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isMobileMenuOpen || typeof window !== 'undefined' && window.innerWidth >= 768) && (
          <motion.aside 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className={`
              fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-10
              ${isMobileMenuOpen ? 'block' : 'hidden md:flex'}
            `}
          >
            <div className="p-6 hidden md:flex items-center gap-3 text-indigo-700">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <GraduationCap size={28} />
              </div>
              <h1 className="font-bold text-lg leading-tight">IA en Servicios<br/>Sociales</h1>
            </div>
            
            <nav className="flex-1 px-4 py-6 md:py-2 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as Tab);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                      ${isActive 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
                    `}
                  >
                    <Icon size={20} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            
            <div className="p-4 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-500">
                <p className="font-medium text-slate-700 mb-1">Curso de Formación</p>
                <p>Incorporación de IA a los Servicios Sociales locales</p>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-6xl mx-auto w-full overflow-x-hidden">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
}

function DashboardView({ setActiveTab }: { setActiveTab: (tab: Tab) => void }) {
  return (
    <div className="space-y-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Bienvenido al Panel de Control</h2>
        <p className="text-slate-600 text-lg max-w-3xl">
          Este espacio centraliza todos los recursos, modelos y herramientas abordados en el curso de 
          Incorporación de Inteligencia Artificial a los Servicios Sociales locales.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Contenidos" 
          description="Explora los 4 bloques temáticos del curso."
          icon={BookOpen}
          color="bg-blue-50 text-blue-700"
          iconColor="text-blue-600"
          onClick={() => setActiveTab('contents')}
        />
        <DashboardCard 
          title="Modelos de IA" 
          description="Conoce las diferencias entre GPT-4, Gemini, Claude y más."
          icon={Cpu}
          color="bg-emerald-50 text-emerald-700"
          iconColor="text-emerald-600"
          onClick={() => setActiveTab('models')}
        />
        <DashboardCard 
          title="Herramientas" 
          description="Accede directamente a las plataformas prácticas."
          icon={Wrench}
          color="bg-amber-50 text-amber-700"
          iconColor="text-amber-600"
          onClick={() => setActiveTab('tools')}
        />
      </div>

      <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h3 className="text-xl font-semibold mb-4">Objetivos del Curso</h3>
        <ul className="space-y-3 text-slate-600">
          <li className="flex items-start gap-3">
            <div className="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1"><ChevronRight size={14} /></div>
            <span>Comprender los fundamentos de la Inteligencia Artificial y su evolución reciente.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1"><ChevronRight size={14} /></div>
            <span>Identificar casos de uso prácticos de la IA Generativa en el trabajo diario de los servicios sociales.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1"><ChevronRight size={14} /></div>
            <span>Aprender a interactuar eficazmente con modelos de lenguaje (Prompt Engineering).</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 bg-indigo-100 text-indigo-600 rounded-full p-1"><ChevronRight size={14} /></div>
            <span>Conocer el marco ético y legal para garantizar la privacidad y los derechos de los ciudadanos.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function DashboardCard({ title, description, icon: Icon, color, iconColor, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className="text-left bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
        <Icon size={24} className={iconColor} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </button>
  );
}

function ContentsView({ blocks }: { blocks: CourseBlock[] }) {
  const [expandedBlock, setExpandedBlock] = useState<string | null>(blocks.length > 0 ? blocks[0].id : null);

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Contenidos del Curso</h2>
        <p className="text-slate-600 text-lg">Temario estructurado por bloques de aprendizaje.</p>
      </header>

      <div className="space-y-4">
        {blocks.map((block, idx) => (
          <div 
            key={block.id} 
            className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
              expandedBlock === block.id ? 'border-indigo-300 shadow-md' : 'border-slate-200 shadow-sm hover:border-slate-300'
            }`}
          >
            <button
              onClick={() => setExpandedBlock(expandedBlock === block.id ? null : block.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Bloque {idx + 1}: {block.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{block.description}</p>
              </div>
              <div className={`p-2 rounded-full transition-transform duration-200 ${expandedBlock === block.id ? 'bg-indigo-50 text-indigo-600 rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                <ChevronDown size={20} />
              </div>
            </button>
            
            <AnimatePresence>
              {expandedBlock === block.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50">
                    <h4 className="text-sm font-medium text-slate-700 mb-3 uppercase tracking-wider">Contenidos</h4>
                    <ul className="space-y-2">
                      {block.contents.map((content, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold mt-0.5">
                            {idx + 1}
                          </div>
                          <span className="text-sm">{content}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModelsView({ models }: { models: AIModel[] }) {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Modelos de IA</h2>
        <p className="text-slate-600 text-lg">Principales modelos fundacionales y sus características.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {models.map((model, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                {model.logoUrl && (
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100">
                    <img src={model.logoUrl} alt={model.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900">{model.name}</h3>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                {model.provider}
              </span>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Tipo de Modelo</p>
                <p className="text-sm font-medium text-indigo-600 bg-indigo-50 inline-block px-2 py-1 rounded-md">
                  {model.type}
                </p>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Casos de Uso en SS.SS.</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {model.useCase}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolsView({ tools }: { tools: AITool[] }) {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Herramientas Prácticas</h2>
        <p className="text-slate-600 text-lg">Plataformas y aplicaciones accesibles para el trabajo diario.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tools.map((tool, idx) => (
          <a 
            key={idx} 
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                {tool.logoUrl && (
                  <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100">
                    <img src={tool.logoUrl} alt={tool.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{tool.name}</h3>
              </div>
              <ExternalLink size={18} className="text-slate-400 group-hover:text-indigo-500" />
            </div>
            
            <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 mb-3 w-fit">
              {tool.category}
            </span>
            
            <div className="space-y-4 flex-grow">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Uso General</h4>
                <p className="text-sm text-slate-600">
                  {tool.description}
                </p>
              </div>
              
              {tool.socialServicesUse && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Uso en SS.SS.</h4>
                  <p className="text-sm text-slate-600">
                    {tool.socialServicesUse}
                  </p>
                </div>
              )}

              {tool.supportedModels && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Modelos Admitidos</h4>
                  <p className="text-sm font-medium text-indigo-600 bg-indigo-50 inline-block px-2 py-1 rounded-md">
                    {tool.supportedModels}
                  </p>
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
