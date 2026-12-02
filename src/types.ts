export type GuideCategory =
  | 'Semua Panduan'
  | 'Upcycle Barang Bekas'
  | 'Kompos Rumah Tangga'
  | 'Belanja Curah (Bulk)';

export type GuideDiagramType =
  | 'hydroponic-jerrycan'
  | 'bokashi-apartment'
  | 'woven-tote'
  | 'bathroom-audit';

export interface GuideStep {
  title: string;
  detail: string;
  tip?: string;
}

export interface EducationGuide {
  id: string;
  code: string;
  title: string;
  category: Exclude<GuideCategory, 'Semua Panduan'>;
  duration: string;
  difficulty: 'Pemula' | 'Menengah';
  wasteDiverted: string;
  estimatedCost: string;
  summary: string;
  intro: string;
  diagram: GuideDiagramType;
  materials: string[];
  tools: string[];
  steps: GuideStep[];
  pitfallNote: string;
}

export type EssentialCategory =
  | 'Semua Perlengkapan'
  | 'Hasil Upcycle'
  | 'Kebutuhan Harian'
  | 'Kit Kompos';

export interface EssentialItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<EssentialCategory, 'Semua Perlengkapan'>;
  originMaterial: string;
  replaces: string;
  impactLabel: string;
  plasticSavedGrams: number;
  whyEssential: string;
  careTip: string;
  image: string;
}

export type WebhookStatus = 'idle' | 'online' | 'offline';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isOfflineFallback?: boolean;
}
