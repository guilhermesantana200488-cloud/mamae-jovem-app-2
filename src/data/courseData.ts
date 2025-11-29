import { Sparkles, Baby, Calendar, Heart, Play, BookOpen, CheckCircle2, Smile } from 'lucide-react';

// --- Interfaces (Tipos de dados) ---
export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text';
  duration?: string;
  videoUrl?: string;
  content?: string;
  description?: string;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  lessons: Lesson[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  time: string;
}

export interface StimulusCard {
  id: string;
  title: string;
  description: string;
  ageRange: string;
  icon: string;
}

// --- DADOS DO CURSO (Com os vídeos corrigidos) ---
export const COURSE_DATA: Module[] = [
  {
    id: 'modulo-1',
    title: 'Guia da Gravidez Jovem',
    description: 'O que toda jovem grávida gostaria de receber',
    icon: Sparkles,
    color: 'yellow',
    lessons: [
      {
        id: '1-1',
        title: 'Desenvolvimento Fetal 3D',
        type: 'video',
        duration: '4 min',
        videoUrl: 'https://www.youtube.com/embed/Wh2QD7hM6Qs',
        completed: false,
        description: 'Veja como seu bebê cresce semana a semana.'
      },
      {
        id: '1-2',
        title: 'O que esperar (Guia Leitura)',
        type: 'text',
        duration: '5 min',
        content: "<h2 class='text-xl font-bold text-rose-500 mb-4'>Parabéns, mamãe!</h2><p class='mb-4 text-gray-600'>Você vai sentir enjoos, sono e muitas emoções. É normal! Seu corpo está trabalhando muito.</p><ul class='list-disc pl-5 space-y-2 text-gray-600'><li>Descanse sempre que puder</li><li>Beba muita água</li><li>Não tenha medo de pedir ajuda</li></ul>",
        completed: false,
      }
    ]
  },
  {
    id: 'modulo-2',
    title: 'Manual da Maternidade Real',
    description: 'Simples, direto e possível.',
    icon: Baby,
    color: 'rose',
    lessons: [
      {
        id: '2-1',
        title: 'Técnica do Charutinho (Swaddle)',
        type: 'video',
        duration: '8 min',
        videoUrl: 'https://www.youtube.com/embed/Wz4RcrJuvPc',
        completed: false,
        description: 'Acalme seu bebê em segundos com esta técnica.'
      },
      {
        id: '2-2',
        title: 'Banho de Balde Relaxante',
        type: 'video',
        duration: '10 min',
        videoUrl: 'https://www.youtube.com/embed/Jt8iU8Q8yCg',
        completed: false,
        description: 'Segurança e relaxamento na hora do banho.'
      },
      {
        id: '2-3',
        title: 'Troca de Fralda Prática',
        type: 'video',
        duration: '5 min',
        videoUrl: 'https://www.youtube.com/embed/Pj15dAKplSA',
        completed: false,
        description: 'Dicas para evitar vazamentos e assaduras.'
      }
    ]
  },
  {
    id: 'modulo-3',
    title: 'Rotina Inteligente',
    description: 'Para quem estuda e trabalha.',
    icon: Calendar,
    color: 'blue',
    lessons: [
      {
        id: '3-1',
        title: 'Ruído Branco (Útero)',
        type: 'video',
        duration: '60 min',
        videoUrl: 'https://www.youtube.com/embed/Z8GN953Ssnk',
        completed: false,
        description: 'Som calmante para ajudar o bebê a dormir.'
      },
      {
        id: '3-2',
        title: 'Cronogramas de Rotina (Leitura)',
        type: 'text',
        duration: 'Leitura',
        content: "<h2 class='text-xl font-bold text-blue-500 mb-4'>Rotina E.A.S.Y.</h2><p class='mb-4 text-gray-600'>O segredo é a ordem das coisas:</p><ol class='list-decimal pl-5 space-y-2 text-gray-600 font-bold'><li>Eat (Comer)</li><li>Activity (Atividade/Brincar)</li><li>Sleep (Dormir)</li><li>Your Time (Seu tempo)</li></ol>",
        completed: false,
      }
    ]
  }
];

// --- DADOS DO CHECKLIST (Estavam faltando!) ---
export const CHECKLIST_DATA: ChecklistItem[] = [
  { id: 'c1', text: 'Arrumar a cama (só esticar o lençol)', completed: false, time: '2 min' },
  { id: 'c2', text: 'Lavar louça do café', completed: false, time: '5 min' },
  { id: 'c3', text: 'Guardar 5 coisas fora do lugar', completed: false, time: '3 min' },
  { id: 'c4', text: 'Passar pano na pia do banheiro', completed: false, time: '2 min' },
  { id: 'c5', text: 'Dobrar uma leva de roupas', completed: false, time: '5 min' },
  { id: 'c6', text: 'Varrer um cômodo (só um!)', completed: false, time: '5 min' },
  { id: 'c7', text: 'Organizar bolsa de saída', completed: false, time: '3 min' },
  { id: 'c8', text: 'Jogar lixo fora', completed: false, time: '2 min' },
  { id: 'c9', text: 'Limpar mesa de jantar', completed: false, time: '2 min' },
  { id: 'c10', text: 'Separar roupas para lavar', completed: false, time: '3 min' },
];

// --- DADOS DOS ESTÍMULOS (Estavam faltando!) ---
export const STIMULUS_DATA: StimulusCard[] = [
  {
    id: 's1',
    title: 'Conversa com o Bebê',
    description: 'Fale com seu bebê durante as atividades do dia. Ele ama ouvir sua voz!',
    ageRange: '0-6 meses',
    icon: '💬',
  },
  {
    id: 's2',
    title: 'Músicas e Cantigas',
    description: 'Cante para seu bebê. Não precisa ser afinada, ele só quer ouvir sua voz!',
    ageRange: '0-6 meses',
    icon: '🎵',
  },
  {
    id: 's3',
    title: 'Tummy Time',
    description: 'Coloque de bruços por alguns minutos para fortalecer o pescocinho.',
    ageRange: '1-6 meses',
    icon: '🏋',
  },
  {
    id: 's4',
    title: 'Objetos Coloridos',
    description: 'Mostre objetos de cores fortes (preto, branco, vermelho) para estimular a visão.',
    ageRange: '0-3 meses',
    icon: '🎨',
  },
];