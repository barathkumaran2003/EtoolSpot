import { useState } from 'react';
import { Link } from 'wouter';
import { useDocuments } from '@/hooks/use-documents';
import { Search, Trash2, Edit3, Image as ImageIcon, FileAudio, FilePlus, FileText, Video, X } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { pageTransitionVariants } from './dashboard';

export default function History() {
  const { documents, deleteDocument } = useDocuments();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || doc.sourceType === filter;
    return matchesSearch && matchesFilter;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'image': return <ImageIcon className="w-5 h-5 text-blue-400" />;
      case 'pdf': return <FilePlus className="w-5 h-5 text-rose-400" />;
      case 'audio': return <FileAudio className="w-5 h-5 text-amber-400" />;
      case 'video': return <Video className="w-5 h-5 text-purple-400" />;
      default: return <FileText className="w-5 h-5 text-emerald-400" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'image': return 'bg-blue-400/10 text-blue-400';
      case 'pdf': return 'bg-rose-400/10 text-rose-400';
      case 'audio': return 'bg-amber-400/10 text-amber-400';
      case 'video': return 'bg-purple-400/10 text-purple-400';
      default: return 'bg-emerald-400/10 text-emerald-400';
    }
  };

  return (
    <motion.div 
      variants={pageTransitionVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit" 
      className="max-w-7xl mx-auto space-y-10"
    >
      <div className="pt-4">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Document History</h1>
        <p className="text-muted-foreground text-lg">Manage and revisit all your extracted texts.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="relative w-full md:max-w-[400px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-full pl-12 pr-12 py-3.5 focus:outline-none focus:ring-2 ring-primary/50 text-base shadow-sm transition-all"
          />
          <AnimatePresence>
            {search && (
              <motion.button 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <div className="flex bg-white/[0.03] border border-white/[0.05] rounded-full p-1 overflow-x-auto hide-scrollbar shrink-0 shadow-sm w-full md:w-auto">
          {['all', 'image', 'pdf', 'audio', 'manual'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 text-sm font-semibold rounded-full capitalize whitespace-nowrap transition-all duration-300 ${
                filter === f 
                  ? 'bg-primary/20 text-primary shadow-[0_0_10px_rgba(124,92,252,0.1)]' 
                  : 'text-muted-foreground hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredDocs.map((doc) => (
            <motion.div 
              key={doc.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="glass p-7 rounded-[24px] group flex flex-col card-hover"
            >
              <div className="flex justify-between items-start mb-5">
                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.05] flex items-center justify-center shrink-0 shadow-inner">
                    {getIcon(doc.sourceType)}
                  </div>
                  <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getBadgeColor(doc.sourceType)}`}>
                    {doc.sourceType}
                  </div>
                </div>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-4px] group-hover:translate-y-0">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.confirm('Are you sure you want to delete this document?')) {
                        deleteDocument(doc.id);
                      }
                    }}
                    className="p-2.5 bg-destructive/10 text-destructive rounded-xl hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <Link href={`/editor/${doc.id}`}>
                    <button className="p-2.5 bg-primary/20 text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>
              
              <h3 className="font-bold text-xl mb-1.5 truncate text-foreground pr-4" title={doc.title}>{doc.title}</h3>
              <p className="text-xs text-muted-foreground mb-5 font-medium flex items-center gap-1.5">
                {format(new Date(doc.createdAt), 'MMM d, yyyy • h:mm a')}
              </p>
              
              <div className="flex-1 bg-black/20 rounded-[16px] p-5 overflow-hidden relative border border-white/[0.03]">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10 pointer-events-none" />
                <p className="text-sm text-muted-foreground/80 font-mono leading-relaxed line-clamp-4">
                  {doc.rawText || 'No content extracted.'}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredDocs.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="col-span-full py-24 text-center flex flex-col items-center"
          >
            <div className="w-24 h-24 bg-white/[0.02] border border-white/[0.05] rounded-full flex items-center justify-center mb-6">
              <Search className="w-10 h-10 text-muted-foreground/50" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No documents found</h3>
            <p className="text-muted-foreground text-lg max-w-md">Try adjusting your search terms or filter criteria.</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
