import { getCollection } from 'astro:content';

export type Postura = {
  letra: string;
  titulo: string;
};

export type Ronda = {
  numero: number;
  apertura: string;
  cierre: string;
};

export type Debate = {
  id: string;
  titulo: string;
  slug: string;
  fecha: string;
  descripcion?: string;
  normas?: string;
  posturas: Postura[];
  rondas: Ronda[];
};

export type Intervencion = {
  id: string;
  debate: string;
  postura: string;
  intervencion: string;
  tipo: string;
  orden: number;
  titulo?: string;
};

const TIPO_BASE_LABELS: Record<string, string> = {
  apertura: 'Apertura',
  caridad: 'Pregunta de caridad',
  ataque: 'Ataque',
  conclusion: 'Conclusión',
};

export function formatTipo(tipo: string, titulo?: string): string {
  if (titulo) return titulo;
  const base = tipo.replace(/-\d+$/, '');
  const num = tipo.match(/-(\d+)$/)?.[1];
  const label = TIPO_BASE_LABELS[base] ?? tipo.charAt(0).toUpperCase() + tipo.slice(1).replace(/-/g, ' ');
  return num ? `${label} ${num}` : label;
}

export async function getDebates(): Promise<Debate[]> {
  const entries = await getCollection('debate', (e: any) => e.data.entryType === 'debate');
  return entries.map(e => ({ id: e.id, ...e.data }));
}

export async function getDebate(slug: string): Promise<Debate | undefined> {
  const debates = await getDebates();
  return debates.find(d => d.slug === slug);
}

export async function getIntervenciones(debateSlug: string, postura?: string): Promise<Intervencion[]> {
  const filter = postura
    ? (e: any) => e.data.entryType === 'ponencia' && e.data.debate === debateSlug && e.data.postura === postura
    : (e: any) => e.data.entryType === 'ponencia' && e.data.debate === debateSlug;
  const entries = await getCollection('debate', filter);
  return entries
    .map(e => ({ id: e.id, ...e.data }))
    .sort((a, b) => a.orden - b.orden);
}
