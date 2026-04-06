import { useDocuments } from '@/hooks/use-documents';
import { Trash2, HardDrive, DownloadCloud, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { pageTransitionVariants, itemVariants } from './dashboard';

export default function Settings() {
  const { clearAll, documents } = useDocuments();

  const handleClearAll = () => {
    if (window.confirm('WARNING: This will permanently delete ALL your documents from local storage. Are you absolutely sure?')) {
      clearAll();
      alert('All documents have been deleted.');
    }
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(documents, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "textcraft_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <motion.div 
      variants={pageTransitionVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit" 
      className="max-w-3xl mx-auto space-y-10 pt-4"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-bold tracking-tight mb-3">Settings</h1>
        <p className="text-muted-foreground text-lg">Manage your application preferences and data.</p>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-8">
        
        {/* Data Management Section */}
        <section className="glass rounded-[32px] overflow-hidden">
          <div className="p-8 border-b border-white/[0.05] bg-white/[0.02]">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <HardDrive className="w-6 h-6 text-primary" /> Data Management
            </h2>
          </div>
          
          <div className="p-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                <h4 className="font-bold text-lg mb-1.5">Export Data Backup</h4>
                <p className="text-muted-foreground max-w-sm">Download all your documents as a JSON file to backup your work locally.</p>
              </div>
              <button 
                onClick={handleExportData}
                className="bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 shrink-0 shadow-sm"
              >
                <DownloadCloud className="w-5 h-5" /> Download JSON
              </button>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-destructive/5 -mx-8 px-8 py-6 border-y border-destructive/10">
              <div>
                <h4 className="font-bold text-destructive flex items-center gap-2 mb-1.5">
                  <ShieldAlert className="w-5 h-5" /> Danger Zone
                </h4>
                <p className="text-destructive/80 max-w-sm font-medium">Permanently delete all documents from local storage. This action cannot be undone.</p>
              </div>
              <button 
                onClick={handleClearAll}
                className="bg-destructive/20 text-destructive hover:bg-destructive hover:text-white px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 shrink-0 border border-destructive/30 shadow-[0_0_15px_rgba(248,113,113,0.15)]"
              >
                <Trash2 className="w-5 h-5" /> Delete All Data
              </button>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="glass rounded-[32px] overflow-hidden">
          <div className="p-8 border-b border-white/[0.05] bg-white/[0.02]">
            <h2 className="text-2xl font-bold">About TextCraft</h2>
          </div>
          <div className="p-8">
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              TextCraft is a privacy-first, fully client-side application. All text extraction and document formatting happens directly in your browser. <strong className="text-foreground">No data is ever sent to an external server.</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white/[0.03] p-6 rounded-[20px] border border-white/[0.05] flex flex-col gap-2">
                <span className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Storage Used</span>
                <span className="font-mono font-bold text-3xl">{(JSON.stringify(documents).length / 1024 / 1024).toFixed(2)} <span className="text-xl text-muted-foreground">MB</span></span>
              </div>
              <div className="bg-white/[0.03] p-6 rounded-[20px] border border-white/[0.05] flex flex-col gap-2">
                <span className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Total Documents</span>
                <span className="font-mono font-bold text-3xl">{documents.length}</span>
              </div>
            </div>
          </div>
        </section>

      </motion.div>
    </motion.div>
  );
}
