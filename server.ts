import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { ASSESSMENT_BANK } from './src/data/assessments.ts';
import type { SeriesId } from './src/data/pbmuData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RegistrationRecord {
  id: string;
  ticketCode: string;
  fullName: string;
  email: string;
  whatsapp: string;
  category: string;
  institution: string;
  selectedSeries: SeriesId[];
  createdAt: string;
}

interface AssessmentAttempt {
  id: string;
  seriesId: SeriesId;
  mode: 'pre-test' | 'post-test';
  participantKey: string;
  score: number;
  total: number;
  percentage: number;
  createdAt: string;
}

interface StoreData {
  registrations: RegistrationRecord[];
  assessments: AssessmentAttempt[];
}

const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'pbmu-store.json');

function readStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial: StoreData = { registrations: [], assessments: [] };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as StoreData;
    return {
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
      assessments: Array.isArray(parsed.assessments) ? parsed.assessments : [],
    };
  } catch {
    return { registrations: [], assessments: [] };
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function computeStats(store: StoreData) {
  const counts: Record<SeriesId, number> = {
    'series-01': 0,
    'series-02': 0,
    'series-03': 0,
  };

  for (const reg of store.registrations) {
    for (const s of reg.selectedSeries) {
      if (s in counts) {
        counts[s] += 1;
      }
    }
  }

  const preScores = store.assessments.filter((a) => a.mode === 'pre-test');
  const postScores = store.assessments.filter((a) => a.mode === 'post-test');

  const avgPre =
    preScores.length > 0
      ? Math.round(preScores.reduce((acc, cur) => acc + cur.percentage, 0) / preScores.length)
      : null;
  const avgPost =
    postScores.length > 0
      ? Math.round(postScores.reduce((acc, cur) => acc + cur.percentage, 0) / postScores.length)
      : null;

  return {
    totalUniqueRegistrants: store.registrations.length,
    seriesCounts: counts,
    targetPerSeries: 50,
    totalAssessmentSubmissions: store.assessments.length,
    averagePreScore: avgPre,
    averagePostScore: avgPost,
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // Serve public assets directly in all environments
  const publicDir = path.resolve(__dirname, 'public');
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  app.get('/api/stats', (_req, res) => {
    const store = readStore();
    res.json(computeStats(store));
  });

  app.post('/api/registrations', (req, res) => {
    const body = req.body as Partial<RegistrationRecord>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const institution = typeof body.institution === 'string' ? body.institution.trim() : '';
    const selectedSeries = Array.isArray(body.selectedSeries)
      ? body.selectedSeries.filter(
          (s): s is SeriesId => s === 'series-01' || s === 'series-02' || s === 'series-03'
        )
      : [];

    if (fullName.length < 3) {
      res.status(400).json({ error: 'Nama lengkap minimal 3 karakter.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Format alamat surel (email) tidak valid.' });
      return;
    }
    const cleanDigits = whatsapp.replace(/\D/g, '');
    if (cleanDigits.length < 9 || cleanDigits.length > 15) {
      res.status(400).json({ error: 'Nomor WhatsApp harus berisi 9–15 digit angka.' });
      return;
    }
    if (selectedSeries.length === 0) {
      res.status(400).json({ error: 'Pilih minimal satu serial webinar yang ingin diikuti.' });
      return;
    }

    const store = readStore();
    const existingIndex = store.registrations.findIndex((r) => r.email === email);

    if (existingIndex >= 0) {
      const existing = store.registrations[existingIndex];
      const mergedSeries = Array.from(new Set([...existing.selectedSeries, ...selectedSeries]));
      const updated: RegistrationRecord = {
        ...existing,
        fullName,
        whatsapp,
        category: category || existing.category,
        institution: institution || existing.institution,
        selectedSeries: mergedSeries,
      };
      store.registrations[existingIndex] = updated;
      writeStore(store);
      res.status(200).json({
        registration: updated,
        updated: true,
        stats: computeStats(store),
      });
      return;
    }

    const seq = String(store.registrations.length + 1).padStart(4, '0');
    const seriesTag = selectedSeries.length === 3 ? 'ALL' : selectedSeries[0].replace('series-', 'S');
    const ticketCode = `IMP26-${seriesTag}-${seq}`;

    const record: RegistrationRecord = {
      id: `reg_${Date.now()}_${seq}`,
      ticketCode,
      fullName,
      email,
      whatsapp,
      category: category || 'Masyarakat Umum',
      institution: institution || '-',
      selectedSeries,
      createdAt: new Date().toISOString(),
    };

    store.registrations.push(record);
    writeStore(store);

    res.status(201).json({
      registration: record,
      updated: false,
      stats: computeStats(store),
    });
  });

  app.post('/api/assessments', (req, res) => {
    const body = req.body as {
      seriesId?: SeriesId;
      mode?: 'pre-test' | 'post-test';
      participantKey?: string;
      answers?: number[];
    };

    const seriesId = body.seriesId;
    const mode = body.mode === 'post-test' ? 'post-test' : 'pre-test';
    const participantKey =
      typeof body.participantKey === 'string' && body.participantKey.trim().length > 0
        ? body.participantKey.trim().toLowerCase()
        : 'anonim';

    if (!seriesId || !(seriesId in ASSESSMENT_BANK)) {
      res.status(400).json({ error: 'Serial webinar tidak valid.' });
      return;
    }

    const questions = ASSESSMENT_BANK[seriesId];
    const answers = Array.isArray(body.answers) ? body.answers : [];
    if (answers.length !== questions.length) {
      res.status(400).json({ error: 'Harap jawab seluruh 5 butir pertanyaan terlebih dahulu.' });
      return;
    }

    let score = 0;
    const breakdown = questions.map((q, idx) => {
      const selected = answers[idx];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) score += 1;
      return {
        questionId: q.id,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const percentage = Math.round((score / questions.length) * 100);
    const store = readStore();

    const attempt: AssessmentAttempt = {
      id: `eval_${Date.now()}`,
      seriesId,
      mode,
      participantKey,
      score,
      total: questions.length,
      percentage,
      createdAt: new Date().toISOString(),
    };

    store.assessments.push(attempt);
    writeStore(store);

    // Check paired comparison if participantKey is not anonim
    let pairedComparison: {
      prePercentage: number;
      postPercentage: number;
      relativeGainPercent: number;
    } | null = null;

    if (participantKey !== 'anonim') {
      const latestPre = [...store.assessments]
        .reverse()
        .find((a) => a.seriesId === seriesId && a.participantKey === participantKey && a.mode === 'pre-test');
      const latestPost = [...store.assessments]
        .reverse()
        .find((a) => a.seriesId === seriesId && a.participantKey === participantKey && a.mode === 'post-test');

      if (latestPre && latestPost) {
        const gain =
          latestPre.percentage > 0
            ? Math.round(((latestPost.percentage - latestPre.percentage) / latestPre.percentage) * 100)
            : latestPost.percentage;
        pairedComparison = {
          prePercentage: latestPre.percentage,
          postPercentage: latestPost.percentage,
          relativeGainPercent: gain,
        };
      }
    }

    res.status(201).json({
      attempt,
      breakdown,
      pairedComparison,
      stats: computeStats(store),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IMPACT Talks 2026 server listening on http://localhost:${PORT}`);
  });
}

startServer();
