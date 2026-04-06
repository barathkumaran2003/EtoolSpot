import { Link } from 'wouter';
import { useDocuments } from '@/hooks/use-documents';
import { FileText, Image as ImageIcon, FileAudio, Video, FilePlus, ArrowRight, Clock, UploadCloud, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, type Variants } from 'framer-motion';

export const pageTransitionVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.05 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
} satisfies Variants;

export const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, type: "spring", stiffness: 100 } }
} satisfies Variants;

export default function Dashboard() {
  const { documents } = useDocuments();

  const stats = {
    total: documents.length,
    image: documents.filter(d => d.sourceType === 'image').length,
    pdf: documents.filter(d => d.sourceType === 'pdf').length,
    audio: documents.filter(d => d.sourceType === 'audio' || d.sourceType === 'video').length,
  };

  const recentDocs = documents.slice(0, 4);

  return (
    <motion.div 
      variants={pageTransitionVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit" 
      className="space-y-12 pb-12"
    >
      <motion.div variants={itemVariants} className="pt-4">
        <h1 className="text-4xl md:text-5xl font-bold font-sans tracking-tight mb-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-pink-500">
            Welcome back.
          </span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl font-medium">
          Extract, structure, and beautifully format your content.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Total Documents', value: stats.total, icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'From Images', value: stats.image, icon: ImageIcon, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'From PDFs', value: stats.pdf, icon: FilePlus, color: 'text-rose-400', bg: 'bg-rose-400/10' },
          { label: 'From Media', value: stats.audio, icon: FileAudio, color: 'text-amber-400', bg: 'bg-amber-400/10' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-2xl p-6 flex items-center gap-5 hover:bg-white/[0.04] transition-colors border border-white/[0.04]">
            <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center shrink-0`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <h3 className="text-3xl font-bold font-sans tracking-tight leading-none mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold mb-5 tracking-tight">Quick Start</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/upload">
            <div className="glass p-8 rounded-[24px] cursor-pointer group relative overflow-hidden card-hover min-h-[200px] flex flex-col justify-end">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <UploadCloud className="w-6 h-6 text-primary" />
              </div>
              <div className="relative z-10">
                <h3 className="font-semibold text-xl mb-2">Extract File</h3>
                <p className="text-sm text-muted-foreground font-medium">Upload Image, PDF, or Media</p>
              </div>
            </div>
          </Link>
          <Link href="/upload?tab=dictate">
            <div className="glass p-8 rounded-[24px] cursor-pointer group relative overflow-hidden card-hover min-h-[200px] flex flex-col justify-end">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <FileAudio className="w-6 h-6 text-blue-400" />
              </div>
              <div className="relative z-10">
                <h3 className="font-semibold text-xl mb-2">Live Dictation</h3>
                <p className="text-sm text-muted-foreground font-medium">Speak to text instantly</p>
              </div>
            </div>
          </Link>
          <Link href="/upload?tab=manual">
            <div className="glass p-8 rounded-[24px] cursor-pointer group relative overflow-hidden card-hover min-h-[200px] flex flex-col justify-end">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <FileText className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="relative z-10">
                <h3 className="font-semibold text-xl mb-2">Manual Entry</h3>
                <p className="text-sm text-muted-foreground font-medium">Paste or type text to format</p>
              </div>
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Recent Documents */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold tracking-tight">Recent Documents</h2>
          <Link href="/history" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        {recentDocs.length === 0 ? (
          <div className="glass rounded-[24px] p-16 text-center flex flex-col items-center border border-dashed border-white/10">
            <div className="w-24 h-24 bg-white/[0.02] rounded-full flex items-center justify-center mb-6">
              <FileText className="w-10 h-10 text-muted-foreground/50" />
            </div>
            <h3 className="text-2xl font-bold mb-3 tracking-tight">No documents yet</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">Upload your first file to extract text and start creating beautiful documents.</p>
            <Link href="/upload">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-full font-semibold shadow-[0_8px_20px_-8px_rgba(124,92,252,0.6)] transition-all hover:-translate-y-0.5 flex items-center gap-2">
                <Plus className="w-5 h-5" /> Create Document
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {recentDocs.map((doc) => (
              <Link key={doc.id} href={`/editor/${doc.id}`}>
                <div className="glass p-6 rounded-[20px] flex gap-5 card-hover cursor-pointer group">
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.05] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                    {doc.sourceType === 'image' && <ImageIcon className="w-6 h-6 text-blue-400" />}
                    {doc.sourceType === 'pdf' && <FilePlus className="w-6 h-6 text-rose-400" />}
                    {doc.sourceType === 'audio' && <FileAudio className="w-6 h-6 text-amber-400" />}
                    {doc.sourceType === 'video' && <Video className="w-6 h-6 text-purple-400" />}
                    {doc.sourceType === 'manual' && <FileText className="w-6 h-6 text-emerald-400" />}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-lg text-foreground truncate">{doc.title}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider
                        ${doc.sourceType === 'image' ? 'bg-blue-400/10 text-blue-400' : 
                          doc.sourceType === 'pdf' ? 'bg-rose-400/10 text-rose-400' : 
                          (doc.sourceType === 'audio' || doc.sourceType === 'video') ? 'bg-amber-400/10 text-amber-400' : 
                          'bg-emerald-400/10 text-emerald-400'}`}
                      >
                        {doc.sourceType}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">{doc.rawText || 'No text extracted'}</p>
                    <div className="flex items-center gap-1.5 mt-3 text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(doc.updatedAt), { addSuffix: true })}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
