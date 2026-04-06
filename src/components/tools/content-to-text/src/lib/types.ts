export type SourceType = 'image' | 'audio' | 'video' | 'pdf' | 'manual';

export type TextBlock = {
  id: string;
  type: 'heading' | 'subheading' | 'paragraph' | 'separator';
  text: string;
};

export type DocumentStyle = {
  fontFamily: string;
  fontSize: number;
  textColor: string;
  backgroundColor: string;
  lineHeight: number;
  letterSpacing: number;
  alignment: 'left' | 'center' | 'right' | 'justify';
  headingSize: number;
  subheadingSize: number;
  watermark?: string;
  logoUrl?: string;
  header?: string;
  footer?: string;
};

export type AppDocument = {
  id: string;
  title: string;
  sourceType: SourceType;
  rawText: string;
  structuredContent: TextBlock[];
  styles: DocumentStyle;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
};

export const DEFAULT_STYLE: DocumentStyle = {
  fontFamily: 'Inter',
  fontSize: 16,
  textColor: '#1a1a1a',
  backgroundColor: '#ffffff',
  lineHeight: 1.6,
  letterSpacing: 0,
  alignment: 'left',
  headingSize: 32,
  subheadingSize: 24,
};
