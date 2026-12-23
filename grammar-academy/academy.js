import { applications, families, lessons as lessonMetadata } from './lessons.js';

import { expanded, resources } from './expanded-material.js';

const lessons = lessonMetadata.map(lesson => ({ ...lesson, material: expanded[lesson.id], questions: expanded[lesson.id].questions }));
const resourceLabels = {
  intro: 'Tentang edisi ini', foundations: 'Konsep time dan aspect', applied: 'Academic writing',
  cases: 'Empat studi kasus', roadmap: 'Rencana belajar empat minggu'
};

function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const academy = document.querySelector('#academy');
const storageKey = 'better-english:grammar-academy:v1';

function openProgress() {
  for (const [name, note] of [
    ['localStorage', 'Progres tersimpan di browser ini.'],
    ['sessionStorage', 'Penyimpanan permanen tidak tersedia. Progres berlaku selama tab ini terbuka.']
  ]) {
    try {
      const storage = window[name];
      const saved = storage.getItem(storageKey);
      const state = saved ? JSON.parse(saved) : {};
      if (state && typeof state === 'object' && !Array.isArray(state)) {
        return { state, storage, note };
      }
    } catch {
      // Try the next storage option when access or decoding fails.
    }
  }
  return { state: {}, note: 'Penyimpanan browser tidak tersedia. Progres berlaku selama halaman ini terbuka.' };
}

const progress = openProgress();

function record(lesson) {
  const entry = progress.state[lesson.id];
  return {
    visited: entry?.visited === true,
    completed: entry?.completed === true,
    attempts: Number.isSafeInteger(entry?.attempts) && entry.attempts >= 0 ? entry.attempts : 0,
    best: Number.isInteger(entry?.best) && entry.best >= 0 && entry.best <= 5
      ? entry.best : 0,
    expandedAttempts: Number.isSafeInteger(entry?.expandedAttempts) && entry.expandedAttempts >= 0 ? entry.expandedAttempts : 0,
    expandedBest: Number.isInteger(entry?.expandedBest) && entry.expandedBest >= 0 && entry.expandedBest <= lesson.questions.length
      ? entry.expandedBest : 0
  };
}

function save() {
  try {
    progress.storage?.setItem(storageKey, JSON.stringify(progress.state));
  } catch {
    progress.storage = undefined;
    progress.note = 'Progres tidak dapat disimpan. Perubahan berlaku selama halaman ini terbuka.';
  }
  document.querySelector('[data-storage]').textContent = progress.note;
}

// Keep fragment links usable when their targets arrive with the module.
function scrollToFragment() {
  const target = document.getElementById(window.location.hash.slice(1));
  target?.scrollIntoView();
}

const lessonUrl = lesson => `?lesson=${lesson.id}`;
const option = (value, label) => `<option value="${value}">${label}</option>`;
const status = entry => `
  ${entry.visited ? 'Dikunjungi' : 'Belum dikunjungi'} ·
  ${entry.completed ? 'Ditandai selesai' : 'Belum ditandai selesai'}`;

function bestScores(entry, lesson) {
  const scores = [];
  if (entry.expandedAttempts) scores.push(`Skor terbaik ${entry.expandedBest}/${lesson.questions.length}`);
  if (entry.attempts > entry.expandedAttempts) scores.push(`Kuis sebelumnya ${entry.best}/5`);
  return scores.length ? ` · ${scores.join(' · ')}` : '';
}

function renderDirectory() {
  academy.querySelector('.hub-hero .hub-shell').insertAdjacentHTML('beforeend',
    '<a class="hub-button hub-button-light" href="#roadmap">Jelajahi pelajaran</a>');
  academy.insertAdjacentHTML('beforeend', `
    <div class="hub-shell academy-flow">
      <aside class="academy-panel academy-note" aria-labelledby="framework">
        <h2 id="framework">Cara membaca 16 pola</h2>
        <p>Kerangka “16 tenses” adalah konvensi pembelajaran. Deskripsi linguistik sering membedakan bentuk kala verba present dan past dari aspek perfect dan continuous. Bentuk future dan future in the past sering memakai modal <span lang="en">will</span> atau <span lang="en">would</span> bersama penanda aspek. Label A2–B2 di sini menunjukkan tingkat latihan yang disarankan.</p>
      </aside>
      <section class="academy-panel" aria-labelledby="progress-heading">
        <h2 id="progress-heading">Progres belajar</h2>
        <p id="progress-summary" role="status"></p>
        <label for="completion-progress">Pelajaran yang kamu tandai selesai</label>
        <progress class="academy-progress" id="completion-progress" value="0" max="${lessons.length}"></progress>
        <p class="academy-muted">Tanda selesai adalah catatan mandiri. Percobaan dan skor kuis dicatat terpisah.</p>
        <p class="academy-muted" data-storage></p>
        <button class="hub-button hub-button-outline" type="button" id="reset-progress">Reset progres Academy</button>
      </section>
      <section class="academy-panel" aria-labelledby="roadmap">
        <h2 id="roadmap">Peta belajar 16 tenses</h2>
        <div class="academy-filters">
          <label>Cari pelajaran<input id="search" type="search" placeholder="Misalnya Present Perfect"></label>
          <label>Kelompok<select id="family">${option('', 'Semua kelompok')}${families.map((name, index) => option(index, name)).join('')}</select></label>
          <label>Level<select id="level">${option('', 'Semua level')}${['A2', 'B1', 'B2'].map(level => option(level, level)).join('')}</select></label>
          <label>Konteks akademik<select id="application">${option('', 'Semua konteks')}${applications.map((name, index) => option(index, name)).join('')}</select></label>
        </div>
        <p id="result-count" class="academy-muted" role="status"></p>
        <div id="lesson-list"></div>
      </section>
      <section class="academy-panel" aria-labelledby="resources">
        <h2 id="resources">Materi tambahan</h2>
        ${Object.entries(resourceLabels).map(([key, label]) => `<details><summary>${label}</summary><p class="academy-resource">${escapeText(resources[key])}</p></details>`).join('')}
      </section>
    </div>`);

  const search = document.querySelector('#search');
  const family = document.querySelector('#family');
  const level = document.querySelector('#level');
  const application = document.querySelector('#application');
  const lessonList = document.querySelector('#lesson-list');
  const requestedApplication = new URLSearchParams(window.location.search).get('application');
  if (applications.some((_, index) => String(index) === requestedApplication)) {
    application.value = requestedApplication;
  }

  function renderCards() {
    const query = search.value.trim().toLowerCase();
    const matching = lessons.filter(lesson => {
      const searchable = [lesson.name, families[lesson.family], lesson.level, ...lesson.uses.map(index => applications[index])];
      return searchable.join(' ').toLowerCase().includes(query)
        && (!family.value || lesson.family === Number(family.value))
        && (!level.value || lesson.level === level.value)
        && (!application.value || lesson.uses.includes(Number(application.value)));
    });
    document.querySelector('#result-count').textContent = matching.length
      ? `${matching.length} dari ${lessons.length} pelajaran`
      : 'Pelajaran tidak ditemukan. Coba kata kunci atau filter lain.';
    lessonList.innerHTML = families.map((name, index) => {
      const group = matching.filter(lesson => lesson.family === index);
      if (!group.length) return '';
      return `<section class="academy-group">
        <h3 lang="en">${name}</h3>
        <div class="academy-grid">${group.map(lesson => {
          const entry = record(lesson);
          return `<a class="academy-card" href="${lessonUrl(lesson)}">
            <strong lang="en">${lesson.name}</strong>
            <small>${lesson.level} · ${lesson.uses.map(i => applications[i]).join(' · ')}</small>
            <small>${status(entry)}${bestScores(entry, lesson)}</small>
          </a>`;
        }).join('')}</div>
      </section>`;
    }).join('');
  }

  function showProgress() {
    const entries = lessons.map(record);
    const visited = entries.filter(entry => entry.visited).length;
    const completed = entries.filter(entry => entry.completed).length;
    const attempts = entries.reduce((total, entry) => total + entry.attempts, 0);
    document.querySelector('#progress-summary').textContent =
      `${visited}/${lessons.length} dikunjungi · ${completed}/${lessons.length} ditandai selesai · ${attempts} percobaan kuis`;
    document.querySelector('#completion-progress').value = completed;
    document.querySelector('[data-storage]').textContent = progress.note;
    renderCards();
  }

  search.addEventListener('input', renderCards);
  for (const select of [family, level, application]) select.addEventListener('change', renderCards);
  document.querySelector('#reset-progress').addEventListener('click', () => {
    if (!window.confirm('Hapus riwayat kunjungan, tanda selesai, dan skor Grammar Academy pada penyimpanan ini?')) return;
    progress.state = {};
    save();
    showProgress();
  });
  showProgress();
}

function renderQuiz(lesson) {
  return lesson.questions.map((question, index) => {
    const name = `answer-${index}`;
    return `<fieldset class="academy-question">
      <legend>${index + 1}. ${escapeText(question.prompt)}</legend>
      ${question.options ? question.options.map(value => `
        <label class="academy-option"><input type="radio" name="${name}" value="${escapeText(value)}" required><span lang="en">${escapeText(value)}</span></label>`).join('')
        : `<label for="${name}">Jawaban ${index + 1}</label>
           <input id="${name}" name="${name}" lang="en" required autocomplete="off" spellcheck="false">`}
      <p class="academy-feedback" id="feedback-${index}"></p>
    </fieldset>`;
  }).join('');
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]$/, '');
}

function renderLesson(lesson) {
  document.title = `${lesson.name} | Grammar Academy`;
  const { material } = lesson;
  const index = lessons.indexOf(lesson);
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const entry = { ...record(lesson), visited: true };
  progress.state[lesson.id] = entry;
  academy.innerHTML = `
    <section class="hub-hero">
      <div class="hub-shell">
        <a class="academy-crumb" href="./#roadmap">Peta belajar Grammar Academy</a>
        <h1 lang="en">${lesson.name}</h1>
        <p>${families[lesson.family]} · ${lesson.level} · ${lesson.uses.map(i => applications[i]).join(' · ')}</p>
      </div>
    </section>
    <div class="hub-shell academy-flow academy-lesson">
      <section class="academy-panel" aria-labelledby="objective">
        <h2 id="objective">Tujuan belajar</h2>
        <p>${lesson.objective}</p>
        <p lang="en">${escapeText(material.objective)}</p>
      </section>
      <section class="academy-panel" aria-labelledby="form">
        <h2 id="form">Makna dan pola kalimat</h2>
        <p>${lesson.explanation}</p>
        <p>${escapeText(material.explanation)}</p>
        <dl class="academy-patterns">
          ${lesson.patterns.map((pattern, i) => `<div><dt>${['Afirmatif', 'Negatif', 'Interogatif'][i]}</dt><dd lang="en">${pattern}</dd></div>`).join('')}
        </dl>
        <p class="academy-muted">S = subjek · V1 = bentuk dasar · V2 = bentuk lampau · V3 = past participle</p>
      </section>
      <section class="academy-panel" aria-labelledby="examples">
        <h2 id="examples">Contoh akademik</h2>
        <ul class="academy-examples" lang="en">${lesson.examples.map(example => `<li>${example}</li>`).join('')}</ul>
        <h3>Bandingkan pola</h3>
        <p>${escapeText(material.contrast)}</p>
        <h3>Kesalahan umum</h3>
        <p>Keliru <del lang="en">${lesson.mistake[0]}</del><br>
        Perbaikan <strong lang="en">${lesson.mistake[1]}</strong></p>
        <p>${lesson.mistake[2]}</p>
        <p lang="en">${escapeText(material.correction)}</p>
      </section>
      <section class="academy-panel" aria-labelledby="context">
        <h2 id="context">Grammar dalam konteks</h2>
        <p class="academy-resource">${escapeText(material.context.replace(/ (Adult life \/ planning:|Academic \/ study context:)/g, '\n$1'))}</p>
        <h3>Percakapan singkat</h3>
        <p lang="en" class="academy-resource">${escapeText(material.dialogue.replace(/ B:/g, '\nB:'))}</p>
        <h3>Latihan singkat</h3>
        <p lang="en">${escapeText(material.quick)}</p>
        <details><summary>Lihat jawaban</summary><p lang="en">${escapeText(material.quickAnswer)}</p></details>
      </section>
      <section class="academy-panel" aria-labelledby="practice">
        <h2 id="practice">Kuis latihan</h2>
        <p>Kuis ini berisi lima pilihan ganda dan lima isian. Jawab semua soal lalu pilih Periksa jawaban. Untuk isian, gunakan bentuk lengkap sesuai petunjuk. Huruf besar dan spasi tambahan tidak memengaruhi skor.</p>
        <form id="quiz">
          ${renderQuiz(lesson)}
          <div class="hub-actions">
            <button class="hub-button" type="submit">Periksa jawaban</button>
            <button class="hub-button hub-button-outline" id="retry" type="button" hidden>Coba lagi</button>
          </div>
          <p id="quiz-score" class="academy-score" role="status" tabindex="-1"></p>
        </form>
      </section>
      <section class="academy-panel" aria-labelledby="writing">
        <h2 id="writing">Latihan menulis</h2>
        <p>Bandingkan tulisanmu dengan contoh respons. Latihan ini tidak masuk skor kuis. Salin draf yang ingin kamu simpan sebelum meninggalkan halaman.</p>
        ${material.writing.map(({ prompt, sample }, index) => `
          <div class="academy-writing">
            <label for="writing-${index}"><span lang="en">${index + 1}. ${escapeText(prompt)}</span></label>
            <textarea id="writing-${index}" lang="en" rows="3" maxlength="2000"></textarea>
            <details><summary>Lihat contoh respons</summary><p lang="en">${escapeText(sample)}</p></details>
          </div>`).join('')}
      </section>
      <section class="academy-panel" aria-labelledby="challenge">
        <h2 id="challenge">Tantangan akademik</h2>
        <p>${lesson.challenge}</p>
        <details><summary>Lihat contoh respons</summary><p lang="en">${lesson.model}</p></details>
      </section>
      <section class="academy-panel" aria-labelledby="review">
        <h2 id="review">Catatan belajar</h2>
        <p id="lesson-progress" role="status"></p>
        <p class="academy-muted" data-storage></p>
        <button class="hub-button hub-button-outline" id="complete" type="button" aria-pressed="false">Tandai pelajaran selesai</button>
      </section>
      <nav class="hub-actions" aria-label="Urutan pelajaran">
        ${prev ? `<a class="hub-button hub-button-outline" href="${lessonUrl(prev)}">Sebelumnya: ${prev.name}</a>` : ''}
        ${next ? `<a class="hub-button hub-button-outline" href="${lessonUrl(next)}">Berikutnya: ${next.name}</a>` : ''}
      </nav>
    </div>`;

  const complete = document.querySelector('#complete');
  const form = document.querySelector('#quiz');
  const score = document.querySelector('#quiz-score');
  const retry = document.querySelector('#retry');
  const submit = form.querySelector('button[type=submit]');
  const answerInputs = [...form.querySelectorAll('input')];

  function showProgress() {
    complete.setAttribute('aria-pressed', entry.completed);
    document.querySelector('#lesson-progress').textContent =
      `${status(entry)} · ${entry.attempts} percobaan · Skor terbaik ${entry.expandedAttempts ? `${entry.expandedBest}/${lesson.questions.length}` : 'belum ada'}${entry.attempts > entry.expandedAttempts ? ` · Kuis sebelumnya ${entry.best}/5` : ''}`;
  }

  complete.addEventListener('click', () => {
    entry.completed = !entry.completed;
    save();
    showProgress();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (submit.hidden) return;
    const data = new FormData(form);
    let correctCount = 0;
    lesson.questions.forEach((question, i) => {
      const correct = normalize(String(data.get(`answer-${i}`) ?? '')) === normalize(question.answer);
      correctCount += Number(correct);
      const feedback = document.querySelector(`#feedback-${i}`);
      const answer = document.createElement('span');
      answer.lang = 'en';
      answer.textContent = question.answer;
      feedback.className = `academy-feedback ${correct ? 'academy-correct' : 'academy-incorrect'}`;
      feedback.replaceChildren(correct ? 'Benar. ' : 'Jawaban yang diharapkan: ', answer, ` — ${material.explanation}`);
    });
    entry.attempts += 1;
    entry.expandedAttempts += 1;
    entry.expandedBest = Math.max(entry.expandedBest, correctCount);
    save();
    showProgress();
    answerInputs.forEach(input => { input.disabled = true; });
    submit.hidden = true;
    retry.hidden = false;
    score.textContent = `Skor ${correctCount}/${lesson.questions.length}. Baca pembahasan di bawah setiap soal.`;
    score.focus();
  });

  retry.addEventListener('click', () => {
    form.reset();
    answerInputs.forEach(input => { input.disabled = false; });
    form.querySelectorAll('.academy-feedback').forEach(feedback => { feedback.textContent = ''; });
    score.textContent = '';
    submit.hidden = false;
    retry.hidden = true;
    answerInputs[0].focus();
  });

  save();
  showProgress();
}

const requested = new URLSearchParams(window.location.search).get('lesson');
const lesson = lessons.find(item => item.id === requested);
if (lesson) {
  renderLesson(lesson);
} else {
  renderDirectory();
  if (requested !== null) {
    academy.insertAdjacentHTML('afterbegin', '<p class="hub-shell" role="status">Pelajaran tidak ditemukan. Pilih pelajaran dari peta belajar.</p>');
  }
}

scrollToFragment();
