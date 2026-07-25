export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  date: string;
  github?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Sistem Pendukung keputusan Pemilihan Tempat PKL',
    slug: 'sistem-pendukung-keputusan-pemilihan-tempat-pkl',
    description: 'Full-stack .',
    longDescription: ' Sistem Pendukung Keputusan Pemilihan Tempak PKL Menggunakan Metode AHP dan Borda',
    image: '/images/projects/SPK PKL.png',
    tags: ['PHP','Bootstrap','MySQL'],
    date: '2025-01-01',
    github: 'https://github.com/denjiwantcoding/Project_PemilihanTempatPKL_AHP_BORDA',
    featured: true
  },
  {
    id: 2,
    title: 'Aplikasi Resep Makanan',
    slug: 'aplikasi-resep-makanan',
    description: 'Aplikasi mobile untuk mencari dan menyimpan resep makanan favorit dengan pilihan kategori yang beragam. ',
    longDescription: 'Aplikasi mobile yang user frendly untuk mencari, menyimpan, dan berbagi resep makanan. Fitur pencarian berdasarkan bahan, kategori, dan nama makanan. Integrasi dengan API resep populer untuk update resep terbaru.',
    image: '/images/projects/resepMakanan.png',
    tags: ['Flutter', 'Dart', 'Firebase'],
    date: '2024-12-15',
    github: 'https://github.com/denjiwantcoding/aplikasi_resep_API',
    featured: true
  },
  {
    id: 4,
    title: 'DenjiAgent',
    slug: 'ai-chatbot-assistant',
    description: 'Integrasi n8n menggunakan API dari deepseek.',
    longDescription: 'Chatbot pintar yang dapat memahami pertanyaan pelanggan dalam bahasa natural, memberikan jawaban relevan, dan melakukan escalation ke human agent jika diperlukan.',
    image: '/images/projects/ChatBot.jpeg',
    tags: ['n8n', 'Deepseek API', 'Docker', 'telegram Bot'],
    date: '2024-10-10',
    github: 'https://telegram.com/DenjiAgent',
    featured: true
  },
  {
    id: 7,
    title: 'Blogku',
    slug: 'website-pengelola-artikel-berita',
    description: 'Website ini untuk Pengelola artikel multi login untuk admin dan tamu.',
    longDescription: 'Website pengelola artikel berita dengan fitur multi login untuk admin dan tamu. Admin dapat menambah, mengedit, dan menghapus artikel, sedangkan tamu dapat membaca artikel yang tersedia.',
    image: '/images/projects/Blogku.png',
    tags: ['HTML', 'CSS','Bootstrap', 'PHP', 'MySQL'],
    date: '2024-12-25',
    github: 'https://github.com/denjiwantcoding/PengelolaArtikel',
    featured: false
  }
];

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Skill {
  name: string;
  level: SkillLevel;
  icon: string;
}

export const skills: Skill[] = [
  { name: 'JavaScript', level: 'intermediate', icon: '⚡' },
  { name: 'Java', level: 'expert', icon: '⚡' },
  { name: 'Python', level: 'intermediate', icon: '🐍' },
  { name: 'PHP', level: 'expert', icon: '⚡' },
  { name: 'Flutter', level: 'expert', icon: '🔷' },
  { name: 'Bootstrap', level: 'expert', icon: '⚛️' },
  { name: 'Node.js', level: 'advanced', icon: '🟢' },
  { name: 'Astro', level: 'advanced', icon: '🚀' },
  { name: 'Tailwind CSS', level: 'expert', icon: '💨' },
  { name: 'MySQL', level: 'advanced', icon: '🍃' },
  { name: 'PostgreSQL', level: 'intermediate', icon: '🐘' },
  { name: 'Docker', level: 'intermediate', icon: '🐳' },
];
