import { useState, useEffect, useRef } from 'react';
import { useLocation, useParams } from 'wouter';
import { useDocuments } from '@/hooks/use-documents';
import { AppDocument, TextBlock } from '@/lib/types';
import { Download, Image as ImageIcon, Copy, Type, Settings2, ArrowLeft, Check, AlignLeft, AlignCenter, AlignRight, AlignJustify, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { motion, AnimatePresence } from 'framer-motion';
import { HexColorPicker } from 'react-colorful';

const FONTS = ['Inter', 'Outfit', 'Playfair Display', 'JetBrains Mono', 'Georgia', 'Arial'];

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { getDocument, updateDocument } = useDocuments();
  const [doc, setDoc] = useState<AppDocument | null>(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  
  const [activeTab, setActiveTab] = useState<'style' | 'content'>('style');
  const [showColorPicker, setShowColorPicker] = useState<'text' | 'bg' | null>(null);

  useEffect(() => {
    if (id) {
      const found = getDocument(id);
      if (found) setDoc(found);
      else setLocation('/history');
    }
  }, [id]);

  // Debounced auto-save
  useEffect(() => {
    if (!doc) return;
    setIsSaving(true);
    const timer = setTimeout(() => {
      updateDocument(doc.id, doc);
      setIsSaving(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [doc]);

  if (!doc) return (
    <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  );

  const handleStyleChange = (key: keyof AppDocument['styles'], value: any) => {
    setDoc(prev => prev ? { ...prev, styles: { ...prev.styles, [key]: value } } : null);
  };

  const handleBlockEdit = (blockId: string, newText: string) => {
    setDoc(prev => {
      if (!prev) return null;
      return {
        ...prev,
        structuredContent: prev.structuredContent.map(b => 
          b.id === blockId ? { ...b, text: newText } : b
        )
      };
    });
  };

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(''), 3000);
  };

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    triggerToast('Generating PDF...');
    const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${doc.title}.pdf`);
    triggerToast('PDF Downloaded!');
  };

  const handleExportImage = async () => {
    if (!previewRef.current) return;
    triggerToast('Generating Image...');
    const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
    const link = document.createElement('a');
    link.download = `${doc.title}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    triggerToast('Image Downloaded!');
  };

  const handleCopyText = () => {
    const plainText = doc.structuredContent.map(b => b.text).join('\n\n');
    navigator.clipboard.writeText(plainText);
    triggerToast('Copied to clipboard!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-[calc(100vh-8rem)] flex flex-col -m-6 md:-m-10"
    >
      {/* Topbar */}
      <div className="h-[72px] glass-panel border-b border-white/[0.06] flex items-center justify-between px-6 shrink-0 z-30">
        <div className="flex items-center gap-4">
          <button onClick={() => setLocation('/history')} className="p-2.5 hover:bg-white/[0.05] rounded-full text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-white/10" />
          <input 
            value={doc.title}
            onChange={(e) => setDoc(prev => prev ? { ...prev, title: e.target.value } : null)}
            className="bg-transparent font-bold text-xl focus:outline-none focus:ring-2 ring-primary/50 rounded-lg px-3 py-1 w-64 text-foreground transition-all hover:bg-white/[0.02]"
          />
          <div className="text-xs font-semibold tracking-wide uppercase text-muted-foreground flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.05] px-3 py-1.5 rounded-full ml-2">
            {isSaving ? (
              <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving</>
            ) : (
              <><Check className="w-3.5 h-3.5 text-emerald-400" /> Saved</>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {showToast && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: 20 }}
                className="text-sm font-bold text-emerald-400 mr-4 bg-emerald-400/10 px-4 py-1.5 rounded-full"
              >
                {showToast}
              </motion.div>
            )}
          </AnimatePresence>
          <button onClick={handleCopyText} className="p-2.5 bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] rounded-full text-muted-foreground hover:text-foreground transition-colors tooltip-trigger" title="Copy Text">
            <Copy className="w-4 h-4" />
          </button>
          <button onClick={handleExportImage} className="p-2.5 bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] rounded-full text-muted-foreground hover:text-foreground transition-colors tooltip-trigger" title="Export Image">
            <ImageIcon className="w-4 h-4" />
          </button>
          <button onClick={handleExportPDF} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-full font-bold shadow-[0_4px_15px_-3px_rgba(124,92,252,0.5)] transition-all hover:-translate-y-0.5">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative bg-black/40">
        {/* Editor / Preview Area */}
        <div className="flex-1 overflow-y-auto p-10 flex justify-center custom-scrollbar">
          <div 
            ref={previewRef}
            className="w-full max-w-[850px] min-h-[1100px] shadow-[0_0_50px_rgba(0,0,0,0.5)] relative transition-all duration-300"
            style={{
              backgroundColor: doc.styles.backgroundColor,
              color: doc.styles.textColor,
              fontFamily: doc.styles.fontFamily,
              lineHeight: doc.styles.lineHeight,
              letterSpacing: `${doc.styles.letterSpacing}px`,
              textAlign: doc.styles.alignment,
              padding: '80px 100px',
              // Paper texture overlay using CSS
              backgroundImage: doc.styles.backgroundColor === '#ffffff' ? `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")` : 'none'
            }}
          >
            {/* Watermark */}
            {doc.styles.watermark && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.03] z-0">
                <span className="text-[150px] font-black uppercase rotate-[-45deg] whitespace-nowrap tracking-widest">
                  {doc.styles.watermark}
                </span>
              </div>
            )}

            {/* Header */}
            {doc.styles.header && (
              <div className="absolute top-10 left-24 right-24 text-sm opacity-40 border-b border-current pb-3 font-medium uppercase tracking-wider">
                {doc.styles.header}
              </div>
            )}

            {/* Content Blocks */}
            <div className="relative z-10 space-y-6 outline-none">
              {doc.structuredContent.map((block) => {
                if (block.type === 'separator') return <div key={block.id} className="h-8" />;
                
                let fontSize = doc.styles.fontSize;
                let fontWeight = 'normal';
                let tag: any = 'p';

                if (block.type === 'heading') {
                  fontSize = doc.styles.headingSize;
                  fontWeight = 'bold';
                  tag = 'h1';
                } else if (block.type === 'subheading') {
                  fontSize = doc.styles.subheadingSize;
                  fontWeight = '600';
                  tag = 'h2';
                }

                return (
                  <div
                    key={block.id}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleBlockEdit(block.id, e.currentTarget.textContent || '')}
                    className="outline-none focus:ring-2 ring-primary/30 rounded-lg -mx-4 px-4 py-1 transition-all hover:bg-black/[0.02]"
                    style={{ fontSize: `${fontSize}px`, fontWeight }}
                  >
                    {block.text}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            {doc.styles.footer && (
              <div className="absolute bottom-10 left-24 right-24 text-sm opacity-40 border-t border-current pt-3 text-center font-medium uppercase tracking-wider">
                {doc.styles.footer}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Settings Panel */}
        <div className="w-[320px] glass-panel shrink-0 flex flex-col relative z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.2)]">
          <div className="flex p-3 bg-black/20">
            <div className="flex bg-white/[0.03] p-1 rounded-xl w-full border border-white/[0.05]">
              <button 
                onClick={() => setActiveTab('style')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'style' ? 'bg-white/10 text-white shadow-sm' : 'text-muted-foreground hover:text-white'}`}
              >
                <Settings2 className="w-4 h-4" /> Styling
              </button>
              <button 
                onClick={() => setActiveTab('content')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'content' ? 'bg-white/10 text-white shadow-sm' : 'text-muted-foreground hover:text-white'}`}
              >
                <Type className="w-4 h-4" /> Content
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            {activeTab === 'style' ? (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="space-y-5">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Typography</label>
                  
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Font Family</span>
                    <div className="relative">
                      <select 
                        value={doc.styles.fontFamily}
                        onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ring-primary/50 appearance-none font-medium"
                      >
                        {FONTS.map(f => <option key={f} value={f} className="bg-background text-foreground" style={{fontFamily: f}}>{f}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Base Size</span><span className="text-xs font-mono font-bold text-primary">{doc.styles.fontSize}px</span></div>
                    <input type="range" min="10" max="32" value={doc.styles.fontSize} onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Line Height</span><span className="text-xs font-mono font-bold text-primary">{doc.styles.lineHeight}</span></div>
                    <input type="range" min="1" max="3" step="0.1" value={doc.styles.lineHeight} onChange={(e) => handleStyleChange('lineHeight', parseFloat(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" />
                  </div>
                </div>

                <div className="space-y-5">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Colors</label>
                  
                  <div className="flex items-center justify-between bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl">
                    <span className="text-sm font-medium">Text Color</span>
                    <div className="relative flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground uppercase">{doc.styles.textColor}</span>
                      <button onClick={() => setShowColorPicker(showColorPicker === 'text' ? null : 'text')} className="w-8 h-8 rounded-full border-2 border-white/20 shadow-sm" style={{backgroundColor: doc.styles.textColor}} />
                      {showColorPicker === 'text' && (
                        <div className="absolute right-0 top-12 z-50">
                          <div className="fixed inset-0" onClick={() => setShowColorPicker(null)} />
                          <div className="relative z-10 glass p-2 rounded-2xl"><HexColorPicker color={doc.styles.textColor} onChange={(color) => handleStyleChange('textColor', color)} /></div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl">
                    <span className="text-sm font-medium">Background</span>
                    <div className="relative flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground uppercase">{doc.styles.backgroundColor}</span>
                      <button onClick={() => setShowColorPicker(showColorPicker === 'bg' ? null : 'bg')} className="w-8 h-8 rounded-full border-2 border-white/20 shadow-sm" style={{backgroundColor: doc.styles.backgroundColor}} />
                      {showColorPicker === 'bg' && (
                        <div className="absolute right-0 top-12 z-50">
                          <div className="fixed inset-0" onClick={() => setShowColorPicker(null)} />
                          <div className="relative z-10 glass p-2 rounded-2xl"><HexColorPicker color={doc.styles.backgroundColor} onChange={(color) => handleStyleChange('backgroundColor', color)} /></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Alignment</label>
                  <div className="flex bg-white/[0.03] border border-white/10 rounded-xl p-1">
                    {[
                      { v: 'left', i: AlignLeft },
                      { v: 'center', i: AlignCenter },
                      { v: 'right', i: AlignRight },
                      { v: 'justify', i: AlignJustify },
                    ].map(align => (
                      <button 
                        key={align.v}
                        onClick={() => handleStyleChange('alignment', align.v)}
                        className={`flex-1 flex justify-center py-2.5 rounded-lg transition-colors ${doc.styles.alignment === align.v ? 'bg-primary/20 text-primary shadow-sm' : 'text-muted-foreground hover:text-white'}`}
                      >
                        <align.i className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="space-y-5">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Hierarchy Sizes</label>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Heading Size</span><span className="text-xs font-mono font-bold text-primary">{doc.styles.headingSize}px</span></div>
                    <input type="range" min="20" max="72" value={doc.styles.headingSize} onChange={(e) => handleStyleChange('headingSize', parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Subheading Size</span><span className="text-xs font-mono font-bold text-primary">{doc.styles.subheadingSize}px</span></div>
                    <input type="range" min="16" max="48" value={doc.styles.subheadingSize} onChange={(e) => handleStyleChange('subheadingSize', parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" />
                  </div>
                </div>

                <div className="space-y-5">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Document Add-ons</label>
                  
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Header Text</span>
                    <input 
                      value={doc.styles.header || ''}
                      onChange={(e) => handleStyleChange('header', e.target.value)}
                      placeholder="e.g. Confidential Draft"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ring-primary/50 transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="text-sm font-medium">Footer Text</span>
                    <input 
                      value={doc.styles.footer || ''}
                      onChange={(e) => handleStyleChange('footer', e.target.value)}
                      placeholder="e.g. Page 1"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ring-primary/50 transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="text-sm font-medium">Watermark Text</span>
                    <input 
                      value={doc.styles.watermark || ''}
                      onChange={(e) => handleStyleChange('watermark', e.target.value)}
                      placeholder="e.g. DRAFT"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ring-primary/50 transition-all placeholder:text-white/20 uppercase"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
