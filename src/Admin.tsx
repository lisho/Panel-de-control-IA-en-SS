import React, { useState, useRef } from 'react';
import { CourseBlock, AIModel, AITool } from './types';
import { Edit2, Trash2, Plus, Save, X, Sparkles, Loader2, GripVertical } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';

interface AdminProps {
  blocks: CourseBlock[];
  setBlocks: (blocks: CourseBlock[]) => void;
  models: AIModel[];
  setModels: (models: AIModel[]) => void;
  tools: AITool[];
  setTools: (tools: AITool[]) => void;
}

export default function AdminView({ blocks, setBlocks, models, setModels, tools, setTools }: AdminProps) {
  const [adminTab, setAdminTab] = useState<'blocks' | 'models' | 'tools'>('blocks');

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Administración</h2>
        <p className="text-slate-600 text-lg">Gestiona el contenido y el orden de los elementos de la plataforma.</p>
      </header>
      
      <div className="flex gap-2 mb-6 border-b border-slate-200 pb-2 overflow-x-auto">
        <button 
          onClick={() => setAdminTab('blocks')} 
          className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap ${adminTab === 'blocks' ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          Bloques del Curso
        </button>
        <button 
          onClick={() => setAdminTab('models')} 
          className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap ${adminTab === 'models' ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          Modelos de IA
        </button>
        <button 
          onClick={() => setAdminTab('tools')} 
          className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap ${adminTab === 'tools' ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          Herramientas
        </button>
      </div>

      {adminTab === 'blocks' && <AdminBlocks blocks={blocks} setBlocks={setBlocks} />}
      {adminTab === 'models' && <AdminModels models={models} setModels={setModels} />}
      {adminTab === 'tools' && <AdminTools tools={tools} setTools={setTools} />}
    </div>
  );
}

function AdminBlocks({ blocks, setBlocks }: { blocks: CourseBlock[], setBlocks: (b: CourseBlock[]) => void }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<CourseBlock>>({});
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleSort = () => {
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      const _blocks = [...blocks];
      const dragged = _blocks.splice(dragItem.current, 1)[0];
      _blocks.splice(dragOverItem.current, 0, dragged);
      setBlocks(_blocks);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const handleSave = () => {
    if (editingId === 'new') {
      setBlocks([{ ...editForm, id: `block-${Date.now()}` } as CourseBlock, ...blocks]);
    } else {
      setBlocks(blocks.map(b => b.id === editingId ? { ...b, ...editForm } as CourseBlock : b));
    }
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Seguro que quieres eliminar este bloque?')) {
      setBlocks(blocks.filter(b => b.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button 
          onClick={() => { setEditingId('new'); setEditForm({ title: '', description: '', contents: [] }); }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} /> Nuevo Bloque
        </button>
      </div>

      {editingId === 'new' && (
        <div className="bg-white p-4 rounded-xl border border-indigo-300 shadow-sm w-full space-y-3">
          <h3 className="font-bold text-lg">Nuevo Bloque</h3>
          <input 
            className="w-full border p-2 rounded" 
            value={editForm.title || ''} 
            onChange={e => setEditForm({...editForm, title: e.target.value})}
            placeholder="Título del bloque"
          />
          <textarea 
            className="w-full border p-2 rounded" 
            value={editForm.description || ''} 
            onChange={e => setEditForm({...editForm, description: e.target.value})}
            placeholder="Descripción"
          />
          <textarea 
            className="w-full border p-2 rounded" 
            value={(editForm.contents || []).join('\n')} 
            onChange={e => setEditForm({...editForm, contents: e.target.value.split('\n').filter(s => s.trim())})}
            placeholder="Contenidos (uno por línea)"
            rows={4}
          />
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 text-white px-3 py-1 rounded flex items-center gap-1"><Save size={16}/> Guardar</button>
            <button onClick={() => setEditingId(null)} className="bg-slate-200 text-slate-700 px-3 py-1 rounded flex items-center gap-1"><X size={16}/> Cancelar</button>
          </div>
        </div>
      )}

      {blocks.map((block, idx) => (
        <div 
          key={block.id} 
          draggable={editingId !== block.id}
          onDragStart={() => (dragItem.current = idx)}
          onDragEnter={() => (dragOverItem.current = idx)}
          onDragEnd={handleSort}
          onDragOver={(e) => e.preventDefault()}
          className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between ${editingId !== block.id ? 'cursor-move hover:border-indigo-300' : ''}`}
        >
          {editingId === block.id ? (
            <div className="w-full space-y-3">
              <input 
                className="w-full border p-2 rounded" 
                value={editForm.title || ''} 
                onChange={e => setEditForm({...editForm, title: e.target.value})}
                placeholder="Título del bloque"
              />
              <textarea 
                className="w-full border p-2 rounded" 
                value={editForm.description || ''} 
                onChange={e => setEditForm({...editForm, description: e.target.value})}
                placeholder="Descripción"
              />
              <textarea 
                className="w-full border p-2 rounded" 
                value={(editForm.contents || []).join('\n')} 
                onChange={e => setEditForm({...editForm, contents: e.target.value.split('\n').filter(s => s.trim())})}
                placeholder="Contenidos (uno por línea)"
                rows={4}
              />
              <div className="flex gap-2">
                <button onClick={handleSave} className="bg-emerald-600 text-white px-3 py-1 rounded flex items-center gap-1"><Save size={16}/> Guardar</button>
                <button onClick={() => setEditingId(null)} className="bg-slate-200 text-slate-700 px-3 py-1 rounded flex items-center gap-1"><X size={16}/> Cancelar</button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 flex-1">
                <GripVertical className="text-slate-400" />
                <div>
                  <h3 className="font-bold text-lg">Bloque {idx + 1}: {block.title}</h3>
                  <p className="text-slate-600 text-sm">{block.description}</p>
                  <p className="text-slate-400 text-xs mt-1">{block.contents.length} contenidos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => { setEditingId(block.id); setEditForm(block); }} className="p-2 text-blue-500 hover:bg-blue-50 rounded"><Edit2 size={20}/></button>
                <button onClick={() => handleDelete(block.id)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={20}/></button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function AdminModels({ models, setModels }: { models: AIModel[], setModels: (m: AIModel[]) => void }) {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<AIModel>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleSort = () => {
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      const _models = [...models];
      const dragged = _models.splice(dragItem.current, 1)[0];
      _models.splice(dragOverItem.current, 0, dragged);
      setModels(_models);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const handleAIGenerate = async () => {
    if (!editForm.name) {
      alert("Por favor, introduce primero el nombre del modelo.");
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Proporciona información para el modelo de IA llamado "${editForm.name}". Enfoca el caso de uso (useCase) en su aplicación para servicios sociales locales. El idioma debe ser español.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              provider: { type: Type.STRING, description: "Empresa creadora del modelo (ej. Google, OpenAI)" },
              type: { type: Type.STRING, description: "Tipo de modelo (ej. LLM (Texto), Multimodal)" },
              useCase: { type: Type.STRING, description: "Caso de uso práctico en servicios sociales" },
              logoUrl: { type: Type.STRING, description: "URL de un logo oficial o favicon del modelo/empresa" }
            }
          }
        }
      });
      if (response.text) {
        const data = JSON.parse(response.text);
        setEditForm(prev => ({ 
          ...prev, 
          provider: prev.provider || data.provider,
          type: prev.type || data.type,
          useCase: prev.useCase || data.useCase,
          logoUrl: prev.logoUrl || data.logoUrl
        }));
      }
    } catch (error) {
      console.error("Error generating AI content:", error);
      alert("Hubo un error al generar el contenido con IA.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (editingIdx === -1) {
      setModels([editForm as AIModel, ...models]);
    } else if (editingIdx !== null) {
      const newModels = [...models];
      newModels[editingIdx] = editForm as AIModel;
      setModels(newModels);
    }
    setEditingIdx(null);
  };

  const handleDelete = (idx: number) => {
    if (confirm('¿Seguro que quieres eliminar este modelo?')) {
      setModels(models.filter((_, i) => i !== idx));
    }
  };

  const renderForm = () => (
    <div className="w-full space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="flex gap-2">
          <input className="border p-2 rounded flex-1" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Nombre del Modelo" />
          <button 
            onClick={handleAIGenerate} 
            disabled={isGenerating || !editForm.name}
            className="bg-indigo-100 text-indigo-700 px-3 rounded hover:bg-indigo-200 disabled:opacity-50 flex items-center gap-1 transition-colors"
            title="Autocompletar campos vacíos con IA"
          >
            {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            <span className="hidden lg:inline text-sm font-medium">IA</span>
          </button>
        </div>
        <input className="border p-2 rounded" value={editForm.provider || ''} onChange={e => setEditForm({...editForm, provider: e.target.value})} placeholder="Proveedor" />
        <input className="border p-2 rounded" value={editForm.type || ''} onChange={e => setEditForm({...editForm, type: e.target.value})} placeholder="Tipo" />
        <input className="border p-2 rounded md:col-span-2" value={editForm.logoUrl || ''} onChange={e => setEditForm({...editForm, logoUrl: e.target.value})} placeholder="URL del Logo (opcional)" />
      </div>
      <textarea className="w-full border p-2 rounded" value={editForm.useCase || ''} onChange={e => setEditForm({...editForm, useCase: e.target.value})} placeholder="Caso de uso" />
      <div className="flex gap-2">
        <button onClick={handleSave} className="bg-emerald-600 text-white px-3 py-1 rounded flex items-center gap-1"><Save size={16}/> Guardar</button>
        <button onClick={() => setEditingIdx(null)} className="bg-slate-200 text-slate-700 px-3 py-1 rounded flex items-center gap-1"><X size={16}/> Cancelar</button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button 
          onClick={() => { setEditingIdx(-1); setEditForm({ name: '', type: '', provider: '', useCase: '', logoUrl: '' }); }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} /> Nuevo Modelo
        </button>
      </div>

      {editingIdx === -1 && (
        <div className="bg-white p-4 rounded-xl border border-indigo-300 shadow-sm w-full space-y-3">
          <h3 className="font-bold text-lg mb-2">Nuevo Modelo</h3>
          {renderForm()}
        </div>
      )}

      {models.map((model, idx) => (
        <div 
          key={idx} 
          draggable={editingIdx !== idx}
          onDragStart={() => (dragItem.current = idx)}
          onDragEnter={() => (dragOverItem.current = idx)}
          onDragEnd={handleSort}
          onDragOver={(e) => e.preventDefault()}
          className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between ${editingIdx !== idx ? 'cursor-move hover:border-indigo-300' : ''}`}
        >
          {editingIdx === idx && editingIdx !== -1 ? renderForm() : (
            <>
              <div className="flex items-center gap-3 flex-1">
                <GripVertical className="text-slate-400" />
                {model.logoUrl && (
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
                    <img src={model.logoUrl} alt={model.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-lg">{model.name} <span className="text-sm font-normal text-slate-500">({model.provider})</span></h3>
                  <p className="text-slate-600 text-sm">{model.useCase}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => { setEditingIdx(idx); setEditForm(model); }} className="p-2 text-blue-500 hover:bg-blue-50 rounded"><Edit2 size={20}/></button>
                <button onClick={() => handleDelete(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={20}/></button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function AdminTools({ tools, setTools }: { tools: AITool[], setTools: (t: AITool[]) => void }) {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<AITool>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleSort = () => {
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      const _tools = [...tools];
      const dragged = _tools.splice(dragItem.current, 1)[0];
      _tools.splice(dragOverItem.current, 0, dragged);
      setTools(_tools);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const handleAIGenerate = async () => {
    if (!editForm.name) {
      alert("Por favor, introduce primero el nombre de la herramienta.");
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Proporciona información para la herramienta de IA llamada "${editForm.name}". El idioma debe ser español.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING, description: "Categoría de la herramienta (ej. Chatbot, Productividad)" },
              description: { type: Type.STRING, description: "Descripción de su utilidad general" },
              socialServicesUse: { type: Type.STRING, description: "Casos de uso específicos en servicios sociales locales" },
              supportedModels: { type: Type.STRING, description: "Modelos de IA subyacentes que admite o utiliza (ej. GPT-4, Claude 3, Gemini)" },
              link: { type: Type.STRING, description: "URL oficial de la herramienta" },
              logoUrl: { type: Type.STRING, description: "URL de un logo oficial o favicon de la herramienta" }
            }
          }
        }
      });
      if (response.text) {
        const data = JSON.parse(response.text);
        setEditForm(prev => ({ 
          ...prev, 
          category: prev.category || data.category,
          description: prev.description || data.description,
          socialServicesUse: prev.socialServicesUse || data.socialServicesUse,
          supportedModels: prev.supportedModels || data.supportedModels,
          link: prev.link || data.link,
          logoUrl: prev.logoUrl || data.logoUrl
        }));
      }
    } catch (error) {
      console.error("Error generating AI content:", error);
      alert("Hubo un error al generar el contenido con IA.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (editingIdx === -1) {
      setTools([editForm as AITool, ...tools]);
    } else if (editingIdx !== null) {
      const newTools = [...tools];
      newTools[editingIdx] = editForm as AITool;
      setTools(newTools);
    }
    setEditingIdx(null);
  };

  const handleDelete = (idx: number) => {
    if (confirm('¿Seguro que quieres eliminar esta herramienta?')) {
      setTools(tools.filter((_, i) => i !== idx));
    }
  };

  const renderForm = () => (
    <div className="w-full space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="flex gap-2">
          <input className="border p-2 rounded flex-1" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Nombre de la Herramienta" />
          <button 
            onClick={handleAIGenerate} 
            disabled={isGenerating || !editForm.name}
            className="bg-indigo-100 text-indigo-700 px-3 rounded hover:bg-indigo-200 disabled:opacity-50 flex items-center gap-1 transition-colors"
            title="Autocompletar campos vacíos con IA"
          >
            {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            <span className="hidden lg:inline text-sm font-medium">IA</span>
          </button>
        </div>
        <input className="border p-2 rounded" value={editForm.category || ''} onChange={e => setEditForm({...editForm, category: e.target.value})} placeholder="Categoría" />
        <input className="border p-2 rounded" value={editForm.supportedModels || ''} onChange={e => setEditForm({...editForm, supportedModels: e.target.value})} placeholder="Modelos Admitidos (ej. GPT-4, Gemini)" />
        <input className="border p-2 rounded" value={editForm.logoUrl || ''} onChange={e => setEditForm({...editForm, logoUrl: e.target.value})} placeholder="URL del Logo (opcional)" />
        <input className="border p-2 rounded" value={editForm.link || ''} onChange={e => setEditForm({...editForm, link: e.target.value})} placeholder="URL (Enlace)" />
      </div>
      <textarea className="w-full border p-2 rounded" value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} placeholder="Descripción General" />
      <textarea className="w-full border p-2 rounded" value={editForm.socialServicesUse || ''} onChange={e => setEditForm({...editForm, socialServicesUse: e.target.value})} placeholder="Casos de Uso en Servicios Sociales" />
      <div className="flex gap-2">
        <button onClick={handleSave} className="bg-emerald-600 text-white px-3 py-1 rounded flex items-center gap-1"><Save size={16}/> Guardar</button>
        <button onClick={() => setEditingIdx(null)} className="bg-slate-200 text-slate-700 px-3 py-1 rounded flex items-center gap-1"><X size={16}/> Cancelar</button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button 
          onClick={() => { setEditingIdx(-1); setEditForm({ name: '', category: '', description: '', socialServicesUse: '', supportedModels: '', link: '' }); }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} /> Nueva Herramienta
        </button>
      </div>

      {editingIdx === -1 && (
        <div className="bg-white p-4 rounded-xl border border-indigo-300 shadow-sm w-full space-y-3">
          <h3 className="font-bold text-lg mb-2">Nueva Herramienta</h3>
          {renderForm()}
        </div>
      )}

      {tools.map((tool, idx) => (
        <div 
          key={idx} 
          draggable={editingIdx !== idx}
          onDragStart={() => (dragItem.current = idx)}
          onDragEnter={() => (dragOverItem.current = idx)}
          onDragEnd={handleSort}
          onDragOver={(e) => e.preventDefault()}
          className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between ${editingIdx !== idx ? 'cursor-move hover:border-indigo-300' : ''}`}
        >
          {editingIdx === idx && editingIdx !== -1 ? renderForm() : (
            <>
              <div className="flex items-center gap-3 flex-1">
                <GripVertical className="text-slate-400" />
                {tool.logoUrl && (
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
                    <img src={tool.logoUrl} alt={tool.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-lg">{tool.name} <span className="text-sm font-normal text-slate-500">({tool.category})</span></h3>
                  <p className="text-slate-600 text-sm mt-1"><span className="font-semibold">Uso General:</span> {tool.description}</p>
                  {tool.socialServicesUse && <p className="text-slate-600 text-sm mt-1"><span className="font-semibold">Uso en SS.SS.:</span> {tool.socialServicesUse}</p>}
                  {tool.supportedModels && <p className="text-slate-500 text-xs mt-1"><span className="font-semibold">Modelos:</span> {tool.supportedModels}</p>}
                  <a href={tool.link} target="_blank" rel="noreferrer" className="text-indigo-500 text-xs hover:underline mt-1 inline-block">{tool.link}</a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => { setEditingIdx(idx); setEditForm(tool); }} className="p-2 text-blue-500 hover:bg-blue-50 rounded"><Edit2 size={20}/></button>
                <button onClick={() => handleDelete(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={20}/></button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
