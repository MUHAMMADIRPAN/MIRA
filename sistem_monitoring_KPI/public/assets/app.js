(() => {
  const state = {
    csrf: '',
    user: null,
    data: null,
    tab: 'dashboard',
    authTab: 'login',
    journalFilter: 'all',
    online: navigator.onLine,
    deferredPrompt: null,
    theme: localStorage.getItem('simon-theme') || 'light',
  };

  document.documentElement.dataset.theme = state.theme;

  const ROLE_LABEL = {
    admin: 'Admin Prodi',
    lecturer: 'Dosen Pembimbing Akademik',
    industry_supervisor: 'Pembimbing Instansi',
    student: 'Mahasiswa KPI',
  };

  const STATUS_LABEL = {
    draft: 'Draft',
    submitted: 'Dikirim',
    revision_required: 'Perlu Revisi',
    verified: 'Terverifikasi',
    pending_verification: 'Menunggu Verifikasi',
    returned: 'Dikembalikan',
    rejected: 'Ditolak',
    approved: 'Disetujui',
    proposed: 'Usulan',
    reassigned: 'Penempatan Pengganti',
    active: 'Aktif KPI',
    completed: 'Selesai',
    hadir: 'Hadir',
    izin: 'Izin',
    sakit: 'Sakit',
    alpa: 'Alpa',
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  async function api(action, method = 'GET', body = null) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (method === 'POST') {
      opts.headers['X-CSRF-Token'] = state.csrf;
      opts.body = JSON.stringify(body || {});
    }
    const res = await fetch(`/api/index.php?action=${encodeURIComponent(action)}`, opts);
    const json = await res.json();
    if (!res.ok || !json.ok) {
      throw new Error(json.error || 'Terjadi kesalahan pada server.');
    }
    return json;
  }

  // Offline Draft Queue for Daily Journals (PWA Resilience)
  const OFFLINE_KEY = 'simon-offline-journals';
  const getOfflineQueue = () => JSON.parse(localStorage.getItem(OFFLINE_KEY) || '[]');
  const setOfflineQueue = (q) => localStorage.setItem(OFFLINE_KEY, JSON.stringify(q));

  async function syncOfflineDrafts() {
    const queue = getOfflineQueue();
    if (!queue.length || !navigator.onLine || !state.user || state.user.role !== 'student') return;
    const remaining = [];
    let synced = 0;
    for (const item of queue) {
      try {
        const res = await api('journal.save', 'POST', item);
        state.data = res.data;
        synced++;
      } catch {
        remaining.push(item);
      }
    }
    setOfflineQueue(remaining);
    if (synced > 0) {
      toast(`${synced} draft jurnal offline berhasil disinkronkan!`);
      render();
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem('simon-theme', state.theme);
    render();
  }

  async function init() {
    // Register PWA Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      render();
    });
    window.addEventListener('online', () => {
      state.online = true;
      toast('Kembali online. Menyinkronkan data...');
      syncOfflineDrafts();
      render();
    });
    window.addEventListener('offline', () => {
      state.online = false;
      toast('Mode offline aktif. Draft jurnal tetap dapat disimpan di perangkat.');
      render();
    });

    try {
      const ses = await api('session');
      state.csrf = ses.csrf_token;
      state.user = ses.user;
      if (state.user) {
        const ws = await api('workspace');
        state.data = ws.data;
        syncOfflineDrafts();
      }
    } catch (err) {
      toast(err.message);
    }
    render();
  }

  function renderAuth() {
    const marqueeItems = [
      '🏛️ Prodi Sistem Informasi · FT UNSULBAR',
      '🏢 Dinas Kominfo Prov. Sulawesi Barat',
      '📡 PT Telkom Indonesia Witel Sulbar',
      '⚡ PWA Offline Draft & Auto-Sync',
      '📲 Notifikasi WhatsApp Otomatis (FC-4)',
      '🛡️ RBAC Ketat academic_supervisor_id',
      '🗄️ Portabel MySQL & PostgreSQL',
    ];
    const marqueeTrack = [...marqueeItems, ...marqueeItems]
      .map((txt, idx) => `<span class="marquee-pill" tabindex="${idx < marqueeItems.length ? '0' : '-1'}">${txt}</span>`)
      .join('');

    return `
      <div class="auth-wrap">
        <div class="auth-card" data-stagger style="--stagger-i:0">
          <div class="brand-head" data-stagger style="--stagger-i:1">
            <img src="/assets/icon.svg" alt="Logo SIMON KPI">
            <div>
              <h1>SIMON KPI</h1>
              <p>Monitoring Kuliah Praktik Industri · SI FT UNSULBAR</p>
            </div>
          </div>

          <div class="seg-tabs sliding-tabs" data-sliding-tabs data-stagger style="--stagger-i:2">
            <span class="sliding-indicator" aria-hidden="true"></span>
            <button class="${state.authTab === 'login' ? 'active' : ''}" data-auth-tab="login">Masuk</button>
            <button class="${state.authTab === 'register' ? 'active' : ''}" data-auth-tab="register">Daftar Mahasiswa</button>
          </div>

          ${state.authTab === 'login' ? `
            <form id="loginForm" data-stagger style="--stagger-i:3">
              <div class="field">
                <label>Email Akun</label>
                <input class="input" type="email" name="email" placeholder="nama@unsulbar.ac.id" required>
              </div>
              <div class="field">
                <label>Kata Sandi</label>
                <input class="input" type="password" name="password" placeholder="••••••••" required>
              </div>
              <button class="btn btn-primary" style="width:100%" type="submit">Masuk ke SIMON KPI <span class="btn-arrow" aria-hidden="true">→</span></button>
            </form>

            <div class="demo-box" data-stagger style="--stagger-i:4">
              <small>Akses Cepat Demo 4 Peran (sandi: simon123)</small>
              <div class="demo-grid">
                <button class="btn btn-ghost btn-sm" data-demo="irpan@student.unsulbar.ac.id">Mahasiswa (Irpan)</button>
                <button class="btn btn-ghost btn-sm" data-demo="andi.rahmat@unsulbar.ac.id">Dosen PA (Dr. Andi)</button>
                <button class="btn btn-ghost btn-sm" data-demo="budi@diskominfo.sulbar.go.id">Pembimbing Instansi</button>
                <button class="btn btn-ghost btn-sm" data-demo="admin@simon.unsulbar.ac.id">Admin Prodi</button>
              </div>
            </div>
          ` : `
            <form id="registerForm" data-stagger style="--stagger-i:3">
              <div class="field"><label>Nama Lengkap</label><input class="input" name="full_name" required></div>
              <div class="field"><label>NIM</label><input class="input" name="nim" placeholder="D0424xxx" required></div>
              <div class="field"><label>Email</label><input class="input" type="email" name="email" required></div>
              <div class="field"><label>Nomor WhatsApp (untuk pengingat & revisi)</label><input class="input" name="whatsapp_number" placeholder="62812xxxxxxxx" required></div>
              <div class="field"><label>Kata Sandi (min. 6 karakter)</label><input class="input" type="password" name="password" minlength="6" required></div>
              <button class="btn btn-primary" style="width:100%" type="submit">Kirim Pendaftaran (FC-2) <span class="btn-arrow" aria-hidden="true">→</span></button>
            </form>
          `}
        </div>

        <div class="marquee-wrap" aria-label="Sorotan Mitra & Fitur SIMON KPI" data-stagger style="--stagger-i:5">
          <div class="marquee-track">${marqueeTrack}</div>
        </div>
      </div>
    `;
  }

  function navItems() {
    const r = state.user.role;
    const base = [
      { id: 'dashboard', icon: '📊', label: 'Ringkasan' },
      { id: 'journals', icon: '📝', label: 'Jurnal' },
      { id: 'monitoring', icon: '📍', label: r === 'industry_supervisor' ? 'Monitoring' : 'Kehadiran' },
      { id: 'supervisions', icon: '🎓', label: 'Bimbingan' },
    ];
    if (r === 'admin') {
      base.push({ id: 'admin', icon: '🛡️', label: 'Panel Admin' });
    }
    return base;
  }

  function renderDashboard() {
    const d = state.data;
    const r = state.user.role;
    const totalJournals = d.journals.length;
    const verifiedJournals = d.journals.filter((j) => j.status === 'verified').length;
    const revJournals = d.journals.filter((j) => j.status === 'revision_required').length;
    const activePlacements = d.placements.filter((p) => p.status === 'active').length;

    const myPlacement = d.placements[0];
    const check = myPlacement ? myPlacement.checklist : null;
    const doneSteps = check
      ? [check.mahasiswa.laporan, check.mahasiswa.jurnal, check.mahasiswa.kehadiran, check.pembimbing.bimbingan_dosen, check.pembimbing.evaluasi_instansi].filter(Boolean).length
      : 0;
    const pct = Math.round((doneSteps / 5) * 100);

    const slideModules = [
      { tag: 'FC-4 · Jurnal', title: 'Jurnal Harian & Verifikasi DPA', desc: `${verifiedJournals} terverifikasi · ${revJournals} revisi dari ${totalJournals} entri jurnal.`, tab: 'journals', cta: 'Buka Jurnal' },
      { tag: 'FC-5 · Lapangan', title: 'Kehadiran & Monitoring Instansi', desc: `${d.attendances.length} hari kehadiran tercatat · ${d.monitorings.length} evaluasi instansi.`, tab: 'monitoring', cta: 'Lihat Kehadiran' },
      { tag: 'FC-5 · Akademik', title: 'Bimbingan Dosen Pembimbing', desc: `${d.supervisions.length} sesi bimbingan terarsip dengan rekomendasi & tindak lanjut.`, tab: 'supervisions', cta: 'Buka Bimbingan' },
      { tag: 'FC-1 · Otomasi', title: 'Notifikasi WhatsApp Idempoten', desc: `${d.notifications.length} log pengiriman pengingat telat & revisi anti-spam.`, tab: 'dashboard', cta: 'Pantau Log' },
      ...(r === 'admin' ? [{ tag: 'FC-2 & FC-3', title: 'Verifikasi & Penetapan Admin', desc: `${d.registrations.length} pendaftar mahasiswa & ${d.placements.length} penempatan aktif.`, tab: 'admin', cta: 'Buka Panel Admin' }] : []),
    ];

    return `
      <div class="hero">
        <div class="hero-orb hero-orb-1" data-parallax="0.18" aria-hidden="true"></div>
        <div class="hero-orb hero-orb-2" data-parallax="-0.12" aria-hidden="true"></div>
        <div>
          <div class="hero-badge" data-stagger style="--stagger-i:0">${ROLE_LABEL[r]} · ${state.online ? '🟢 Online' : '🟠 Offline Mode'}</div>
          <h2 data-stagger style="--stagger-i:1">Selamat datang, ${esc(state.user.full_name)}!</h2>
          <p data-stagger style="--stagger-i:2">${myPlacement
            ? `Periode aktif: <strong>${esc(myPlacement.period_name)}</strong> · Instansi: <strong>${esc(myPlacement.assigned_institution_name || 'Belum ditetapkan')}</strong>`
            : 'Pantau seluruh aktivitas Kuliah Praktik Industri secara real-time, transparan, dan terstruktur.'}</p>
        </div>
        ${myPlacement ? `
          <div data-stagger style="--stagger-i:3">
            <div class="num" style="font-size:12px;opacity:.9;margin-bottom:6px;font-weight:700">Kelengkapan KPI (${doneSteps}/5 Komponen · ${pct}%)</div>
            <div class="progress-track"><div class="progress-fill" style="transform:scaleX(${(pct / 100).toFixed(2)})"></div></div>
          </div>
        ` : ''}
      </div>

      <!-- Asymmetric Bento Grid: Ringkasan Metrik Utama -->
      <div class="bento-grid">
        <div class="stat-card bento-span-5" data-stagger style="--stagger-i:1">
          <div class="stat-label">Jurnal Terverifikasi (FC-4)</div>
          <div class="stat-val">${verifiedJournals} <span style="font-size:15px;color:var(--muted);font-weight:600">/ ${totalJournals} entri</span></div>
          <div class="stat-sub">Penempatan aktif terpantau: ${activePlacements} dari ${d.placements.length}</div>
        </div>
        <div class="stat-card bento-span-4" data-stagger style="--stagger-i:2">
          <div class="stat-label">Kehadiran & Bimbingan</div>
          <div class="stat-val">${d.attendances.length} / ${d.supervisions.length}</div>
          <div class="stat-sub">Hari hadir tercatat / sesi bimbingan DPA</div>
        </div>
        <div class="stat-card bento-span-3" data-stagger style="--stagger-i:3">
          <div class="stat-label">Perlu Revisi</div>
          <div class="stat-val" style="color:var(--amber)">${revJournals}</div>
          <div class="stat-sub">Notifikasi WA otomatis aktif</div>
        </div>
      </div>

      <!-- Horizontal Sliding Track (Scroll-Snap + Drag + Prev/Next + Progress) -->
      <section class="slider-shell" data-slider data-reveal>
        <div class="slider-header">
          <h3>Jelajah Cepat Modul SIMON KPI</h3>
          <div class="slider-controls">
            <button class="slider-btn" type="button" data-slide-prev aria-label="Geser kiri">←</button>
            <button class="slider-btn" type="button" data-slide-next aria-label="Geser kanan">→</button>
          </div>
        </div>
        <div class="slider-track">
          ${slideModules.map((m) => `
            <article class="slide-card">
              <div>
                <span class="pill pill-submitted" style="margin-bottom:10px">${m.tag}</span>
                <h4 style="margin:0 0 6px;font-size:15.5px;font-weight:800">${m.title}</h4>
                <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.5">${m.desc}</p>
              </div>
              <div style="margin-top:8px">
                <button class="btn btn-ghost btn-sm" type="button" data-tab="${m.tab}">${m.cta} <span class="btn-arrow" aria-hidden="true">→</span></button>
              </div>
            </article>
          `).join('')}
        </div>
        <div class="slider-progress" aria-hidden="true"><div class="slider-progress-bar"></div></div>
      </section>

      <!-- Asymmetric Bento Grid: Checklist Administrasi (7) & Log WhatsApp (5) -->
      <div class="bento-grid">
        <div class="card bento-span-7" data-reveal>
          <h3>Checklist Kelengkapan Administrasi (FC-5)</h3>
          ${d.placements.length === 0 ? '<p style="color:var(--muted)">Belum ada data penempatan aktif.</p>' : d.placements.map((p) => `
            <div class="list-item">
              <div class="list-head">
                <strong>${esc(p.student_name)} (<span class="num">${esc(p.nim)}</span>)</strong>
                <span class="pill pill-${esc(p.status)}">${STATUS_LABEL[p.status] || p.status}</span>
              </div>
              <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">
                DPA: ${esc(p.academic_supervisor_name || '-')} · Instansi: ${esc(p.assigned_institution_name || '-')}
              </div>
              <div class="num" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px">
                <div>
                  <strong>Kewajiban Mahasiswa:</strong><br>
                  ${p.checklist.mahasiswa.jurnal ? '✅' : '⬜'} Jurnal terverifikasi (${p.checklist.verified_journals})<br>
                  ${p.checklist.mahasiswa.kehadiran ? '✅' : '⬜'} Kehadiran (${p.checklist.attendance_days} hari)<br>
                  ${p.checklist.mahasiswa.laporan ? '✅' : '⬜'} Laporan KPI
                </div>
                <div>
                  <strong>Kewajiban Pembimbing:</strong><br>
                  ${p.checklist.pembimbing.bimbingan_dosen ? '✅' : '⬜'} Bimbingan DPA (${p.checklist.supervisions})<br>
                  ${p.checklist.pembimbing.evaluasi_instansi ? '✅' : '⬜'} Evaluasi Akhir Instansi (${p.checklist.final_evaluations})
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="card bento-span-5" data-reveal>
          <h3>Log Notifikasi WhatsApp Terbaru</h3>
          ${d.notifications.length === 0
            ? '<p style="color:var(--muted)">Belum ada riwayat notifikasi WhatsApp.</p>'
            : d.notifications.map((n) => `
              <div class="list-item">
                <div class="list-head">
                  <strong>${esc(n.recipient_name)}</strong>
                  <span class="pill pill-submitted">${esc(n.event_type)}</span>
                </div>
                <div style="font-size:13px">${esc(n.payload)}</div>
                <div class="date-meta" style="font-size:11.5px;color:var(--muted);margin-top:6px">Status: ${esc(n.delivery_status)} · ${esc(n.sent_at)}</div>
              </div>
            `).join('')}
        </div>
      </div>
    `;
  }

  function renderJournals() {
    const d = state.data;
    const r = state.user.role;
    const myPlacement = d.placements[0];
    const offlineQ = getOfflineQueue();
    const myLecturerId = state.user.profile?.lecturer_id ? Number(state.user.profile.lecturer_id) : 0;

    const filtered = d.journals.filter((j) => state.journalFilter === 'all' || j.status === state.journalFilter);

    return `
      ${r === 'student' && myPlacement ? `
        <div class="card">
          <h3>Tulis Jurnal Harian KPI (FC-4) ${offlineQ.length ? `<span class="pill pill-draft">${offlineQ.length} Draft Offline</span>` : ''}</h3>
          <form id="journalForm">
            <input type="hidden" name="placement_id" value="${myPlacement.id}">
            <div class="grid-2">
              <div class="field">
                <label>Tanggal Kegiatan</label>
                <input class="input" type="date" name="journal_date" value="${new Date().toISOString().slice(0, 10)}" required>
              </div>
              <div class="field">
                <label>Dosen PA Tujuan Verifikasi</label>
                <input class="input" value="${esc(myPlacement.academic_supervisor_name || 'Belum ditetapkan')}" disabled>
              </div>
            </div>
            <div class="field">
              <label>Ringkasan Aktivitas Harian</label>
              <textarea name="activity_summary" placeholder="Tuliskan aktivitas teknis, progres modul, atau kendala hari ini..." required></textarea>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn btn-ghost" type="submit" data-jmode="draft">Simpan Draft</button>
              <button class="btn btn-primary" type="submit" data-jmode="submit">Kirim ke Dosen PA</button>
            </div>
          </form>
        </div>
      ` : ''}

      ${r === 'industry_supervisor' ? `
        <div class="card" style="border-left:4px solid var(--amber)">
          <strong>Catatan Hak Akses (SIMON KPI):</strong> Pembimbing Instansi berwenang memantau kehadiran, kedisiplinan, dan evaluasi kinerja pada tab <em>Monitoring</em>, serta <strong>tidak memverifikasi jurnal harian</strong>.
        </div>
      ` : ''}

      <div class="card" data-reveal>
        <h3>
          Daftar Jurnal Harian
          <div class="sliding-tabs sliding-tabs--pills" data-sliding-tabs>
            <span class="sliding-indicator" aria-hidden="true"></span>
            ${['all', 'draft', 'submitted', 'revision_required', 'verified'].map((f) => `
              <button class="btn btn-sm ${state.journalFilter === f ? 'is-active' : ''}" data-jfilter="${f}">
                ${f === 'all' ? 'Semua' : STATUS_LABEL[f]}
              </button>
            `).join('')}
          </div>
        </h3>

        ${filtered.length === 0 ? '<p style="color:var(--muted)">Belum ada jurnal untuk filter ini.</p>' : filtered.map((j) => {
          const canVerify = r === 'lecturer' && Number(j.academic_supervisor_id) === myLecturerId && j.status === 'submitted';
          const isReadOnlyDpa = r === 'lecturer' && Number(j.academic_supervisor_id) !== myLecturerId;
          return `
            <div class="list-item">
              <div class="list-head">
                <div>
                  <strong>${esc(j.student_name)} (${esc(j.nim)})</strong> · <span style="color:var(--muted);font-size:13px">${esc(j.journal_date)}</span>
                </div>
                <div style="display:flex;gap:6px;align-items:center">
                  ${isReadOnlyDpa ? '<span class="pill pill-readonly">Read-Only Prodi</span>' : ''}
                  <span class="pill pill-${esc(j.status)}">${STATUS_LABEL[j.status] || j.status}</span>
                </div>
              </div>
              <p style="margin:6px 0 0;font-size:14px;line-height:1.55">${esc(j.activity_summary)}</p>
              ${j.revision_note ? `<div class="revision-box"><strong>Catatan Revisi Dosen PA:</strong> ${esc(j.revision_note)}</div>` : ''}
              ${canVerify ? `
                <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                  <button class="btn btn-primary btn-sm" data-verify-journal="${j.id}">✅ Setujui & Verifikasi</button>
                  <button class="btn btn-amber btn-sm" data-revise-journal="${j.id}">↩️ Minta Revisi (+ WA)</button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderMonitoring() {
    const d = state.data;
    const r = state.user.role;
    const myPlacement = d.placements[0];

    return `
      ${r === 'student' && myPlacement ? `
        <div class="card">
          <h3>Catat Kehadiran Harian (FC-5)</h3>
          <form id="attendanceForm">
            <input type="hidden" name="placement_id" value="${myPlacement.id}">
            <div class="grid-2">
              <div class="field"><label>Tanggal</label><input class="input" type="date" name="attendance_date" value="${new Date().toISOString().slice(0, 10)}" required></div>
              <div class="field">
                <label>Status Kehadiran</label>
                <select name="status">
                  <option value="hadir">Hadir</option>
                  <option value="izin">Izin</option>
                  <option value="sakit">Sakit</option>
                </select>
              </div>
            </div>
            <div class="grid-2">
              <div class="field"><label>Catatan Lokasi / Aktivitas</label><input class="input" name="notes" placeholder="Contoh: Hadir di ruang tim IT"></div>
              <div class="field">
                <label>Koordinat GPS (Opsional)</label>
                <div style="display:flex;gap:8px">
                  <input class="input" name="latitude" id="gpsLat" placeholder="Latitude">
                  <input class="input" name="longitude" id="gpsLng" placeholder="Longitude">
                  <button class="btn btn-ghost btn-sm" type="button" id="btnGps">📍 GPS</button>
                </div>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Simpan Kehadiran</button>
          </form>
        </div>
      ` : ''}

      ${r === 'industry_supervisor' ? `
        <div class="card">
          <h3>Input Monitoring & Evaluasi Kinerja Instansi (FC-5)</h3>
          <form id="monitoringForm">
            <div class="grid-2">
              <div class="field">
                <label>Mahasiswa KPI</label>
                <select name="placement_id" required>
                  ${d.placements.map((p) => `<option value="${p.id}">${esc(p.student_name)} (${esc(p.nim)})</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Skor Kinerja (0–100)</label>
                <input class="input" type="number" name="performance_score" min="0" max="100" value="90">
              </div>
            </div>
            <div class="field"><label>Catatan Kedisiplinan & Kehadiran</label><textarea name="discipline_note" required placeholder="Ketepatan waktu, etika kerja, kolaborasi tim..."></textarea></div>
            <div class="field"><label>Catatan Perkembangan Teknis</label><textarea name="progress_note" required placeholder="Pencapaian target kerja lapangan..."></textarea></div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;margin-bottom:14px">
              <input type="checkbox" name="is_final_evaluation" value="1"> Tandai sebagai Evaluasi Akhir Instansi
            </label>
            <button class="btn btn-primary" type="submit">Simpan Monitoring & Evaluasi</button>
          </form>
        </div>
      ` : ''}

      <div class="grid-2">
        <div class="card">
          <h3>Riwayat Kehadiran (${d.attendances.length})</h3>
          ${d.attendances.length === 0 ? '<p style="color:var(--muted)">Belum ada data kehadiran.</p>' : d.attendances.map((a) => `
            <div class="list-item">
              <div class="list-head">
                <strong>${esc(a.student_name)} · ${esc(a.attendance_date)}</strong>
                <span class="pill pill-${esc(a.status)}">${STATUS_LABEL[a.status] || a.status}</span>
              </div>
              <div style="font-size:13px">${esc(a.notes || '-')}</div>
              ${a.latitude ? `<div style="font-size:11.5px;color:var(--muted);margin-top:4px">📍 ${esc(a.latitude)}, ${esc(a.longitude)}</div>` : ''}
            </div>
          `).join('')}
        </div>

        <div class="card">
          <h3>Hasil Monitoring & Evaluasi Instansi (${d.monitorings.length})</h3>
          ${d.monitorings.length === 0 ? '<p style="color:var(--muted)">Belum ada catatan monitoring instansi.</p>' : d.monitorings.map((m) => `
            <div class="list-item">
              <div class="list-head">
                <strong>${esc(m.student_name)} · ${esc(m.monitored_at)}</strong>
                <span class="pill pill-verified">Skor: ${esc(m.performance_score ?? '-')} ${Number(m.is_final_evaluation) === 1 ? '· Evaluasi Akhir' : ''}</span>
              </div>
              <div style="font-size:13px"><strong>Disiplin:</strong> ${esc(m.discipline_note)}</div>
              <div style="font-size:13px;margin-top:4px"><strong>Perkembangan:</strong> ${esc(m.progress_note)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderSupervisions() {
    const d = state.data;
    const r = state.user.role;
    const myAdvisees = d.placements.filter((p) => p.is_my_advisee);

    return `
      ${r === 'lecturer' && myAdvisees.length > 0 ? `
        <div class="card">
          <h3>Catat Bimbingan Akademik (Khusus Mahasiswa Bimbingan)</h3>
          <form id="supervisionForm">
            <div class="grid-2">
              <div class="field">
                <label>Mahasiswa Bimbingan</label>
                <select name="placement_id" required>
                  ${myAdvisees.map((p) => `<option value="${p.id}">${esc(p.student_name)} (${esc(p.nim)})</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>Tanggal Bimbingan</label><input class="input" type="date" name="supervision_date" value="${new Date().toISOString().slice(0, 10)}" required></div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Jenis Bimbingan</label>
                <select name="type">
                  <option value="daring">Daring</option>
                  <option value="tatap_muka">Tatap Muka</option>
                  <option value="kunjungan_lokasi">Kunjungan Lokasi</option>
                </select>
              </div>
              <div class="field"><label>Topik Bimbingan</label><input class="input" name="topic" required placeholder="Contoh: Review arsitektur & laporan Bab III"></div>
            </div>
            <div class="field"><label>Hasil Bimbingan</label><textarea name="result" required></textarea></div>
            <div class="grid-2">
              <div class="field"><label>Rekomendasi</label><input class="input" name="recommendation"></div>
              <div class="field"><label>Tindak Lanjut</label><input class="input" name="follow_up"></div>
            </div>
            <button class="btn btn-primary" type="submit">Simpan Catatan Bimbingan</button>
          </form>
        </div>
      ` : ''}

      <div class="card">
        <h3>Riwayat Bimbingan Akademik (${d.supervisions.length})</h3>
        ${d.supervisions.length === 0 ? '<p style="color:var(--muted)">Belum ada riwayat bimbingan.</p>' : d.supervisions.map((s) => `
          <div class="list-item">
            <div class="list-head">
              <strong>${esc(s.topic)}</strong>
              <span class="pill pill-submitted">${esc(s.supervision_date)} · ${esc(s.type)}</span>
            </div>
            <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px">${esc(s.student_name)} (${esc(s.nim)}) · DPA: ${esc(s.lecturer_name)}</div>
            <div style="font-size:13.5px"><strong>Hasil:</strong> ${esc(s.result)}</div>
            ${s.recommendation ? `<div style="font-size:13px;margin-top:4px"><strong>Rekomendasi:</strong> ${esc(s.recommendation)}</div>` : ''}
            ${s.follow_up ? `<div style="font-size:13px;margin-top:4px"><strong>Tindak Lanjut:</strong> ${esc(s.follow_up)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderAdmin() {
    const d = state.data;
    return `
      <div class="card">
        <h3>Verifikasi Pendaftaran Mahasiswa (FC-2)</h3>
        ${d.registrations.map((reg) => `
          <div class="list-item">
            <div class="list-head">
              <div><strong>${esc(reg.full_name)}</strong> (${esc(reg.nim)}) · <span style="font-size:12.5px;color:var(--muted)">${esc(reg.email)}</span></div>
              <span class="pill pill-${esc(reg.registration_status)}">${STATUS_LABEL[reg.registration_status] || reg.registration_status}</span>
            </div>
            ${reg.registration_status !== 'approved' ? `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn btn-primary btn-sm" data-reg-dec="approved" data-reg-id="${reg.student_id}">✅ Setujui & Aktifkan</button>
                <button class="btn btn-amber btn-sm" data-reg-dec="returned" data-reg-id="${reg.student_id}">↩️ Kembalikan Perbaikan</button>
                <button class="btn btn-rose btn-sm" data-reg-dec="rejected" data-reg-id="${reg.student_id}">⛔ Tolak</button>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>

      <div class="card">
        <h3>Penetapan Penempatan & Pembimbing (FC-3)</h3>
        ${d.placements.map((p) => `
          <form class="list-item placementAssignForm" data-pid="${p.id}">
            <div class="list-head">
              <strong>${esc(p.student_name)} (${esc(p.nim)})</strong>
              <span class="pill pill-${esc(p.status)}">${STATUS_LABEL[p.status] || p.status}</span>
            </div>
            <div class="grid-4" style="margin:10px 0 12px">
              <div class="field" style="margin:0">
                <label>Instansi Penempatan</label>
                <select name="institution_id">
                  ${d.institutions.map((ins) => `<option value="${ins.id}" ${Number(p.assigned_institution_id) === Number(ins.id) ? 'selected' : ''}>${esc(ins.name)}</option>`).join('')}
                </select>
              </div>
              <div class="field" style="margin:0">
                <label>Dosen PA (academic_supervisor_id)</label>
                <select name="lecturer_id">
                  ${d.lecturers.map((l) => `<option value="${l.id}" ${Number(p.academic_supervisor_id) === Number(l.id) ? 'selected' : ''}>${esc(l.full_name)}</option>`).join('')}
                </select>
              </div>
              <div class="field" style="margin:0">
                <label>Pembimbing Instansi</label>
                <select name="industry_supervisor_id">
                  ${d.industry_supervisors.map((i) => `<option value="${i.id}" ${Number(p.industry_supervisor_id) === Number(i.id) ? 'selected' : ''}>${esc(i.full_name)}</option>`).join('')}
                </select>
              </div>
              <div style="display:flex;align-items:flex-end;gap:8px">
                <button class="btn btn-navy btn-sm" type="submit">Simpan Penetapan</button>
                ${p.status !== 'completed' ? `<button class="btn btn-primary btn-sm" type="button" data-complete-pid="${p.id}">🏁 Selesaikan KPI</button>` : ''}
              </div>
            </div>
          </form>
        `).join('')}
      </div>
    `;
  }

  function render() {
    const root = document.getElementById('app');
    if (!state.user || !state.data) {
      root.innerHTML = renderAuth();
      bindAuthEvents();
      window.SimonMotion?.refresh();
      return;
    }

    const items = navItems();
    let viewHtml = '';
    if (state.tab === 'dashboard') viewHtml = renderDashboard();
    else if (state.tab === 'journals') viewHtml = renderJournals();
    else if (state.tab === 'monitoring') viewHtml = renderMonitoring();
    else if (state.tab === 'supervisions') viewHtml = renderSupervisions();
    else if (state.tab === 'admin') viewHtml = renderAdmin();

    root.innerHTML = `
      <div class="app-layout">
        <aside class="sidebar">
          <div class="side-brand">
            <img src="/assets/icon.svg" alt="SIMON KPI">
            <div><strong>SIMON KPI</strong><span>SI · FT UNSULBAR</span></div>
          </div>
          ${items.map((it) => `
            <button class="nav-btn ${state.tab === it.id ? 'active' : ''}" data-tab="${it.id}">
              <span>${it.icon}</span> ${it.label}
            </button>
          `).join('')}
          <div class="side-footer">
            ${state.deferredPrompt ? '<button class="btn btn-primary btn-sm" id="btnInstall">📲 Install Aplikasi</button>' : ''}
            <button class="nav-btn" id="btnThemeSide">${state.theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap'}</button>
            <button class="nav-btn" id="btnLogoutSide">🚪 Keluar</button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div>
              <strong>${items.find((i) => i.id === state.tab)?.label || 'SIMON KPI'}</strong>
            </div>
            <div class="top-actions">
              <span class="pill ${state.online ? 'pill-verified' : 'pill-draft'}">${state.online ? 'Online' : 'Offline'}</span>
              <button class="btn btn-ghost btn-sm" id="btnThemeTop">${state.theme === 'dark' ? '☀️' : '🌙'}</button>
              <button class="btn btn-ghost btn-sm" id="btnLogoutTop">Keluar</button>
            </div>
          </header>
          <main class="content">${viewHtml}</main>
        </div>
      </div>

      <nav class="bottom-nav">
        ${items.map((it) => `
          <button class="${state.tab === it.id ? 'active' : ''}" data-tab="${it.id}">
            <span style="font-size:18px">${it.icon}</span>${it.label}
          </button>
        `).join('')}
      </nav>
    `;
    bindAppEvents();
    window.SimonMotion?.refresh();
  }

  function bindAuthEvents() {
    document.querySelectorAll('[data-auth-tab]').forEach((b) => {
      b.onclick = () => { state.authTab = b.dataset.authTab; render(); };
    });

    document.querySelectorAll('[data-demo]').forEach((b) => {
      b.onclick = async () => {
        try {
          const res = await api('login', 'POST', { email: b.dataset.demo, password: 'simon123' });
          state.csrf = res.csrf_token;
          state.data = res.data;
          state.user = res.data.user;
          state.tab = 'dashboard';
          toast(`Berhasil masuk sebagai ${state.user.full_name}`);
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    });

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(loginForm));
        try {
          const res = await api('login', 'POST', fd);
          state.csrf = res.csrf_token;
          state.data = res.data;
          state.user = res.data.user;
          state.tab = 'dashboard';
          toast('Login berhasil!');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    const regForm = document.getElementById('registerForm');
    if (regForm) {
      regForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(regForm));
        try {
          const res = await api('register', 'POST', fd);
          toast(res.message);
          state.authTab = 'login';
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }
  }

  function bindAppEvents() {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => { state.tab = b.dataset.tab; render(); window.scrollTo(0, 0); };
    });
    document.querySelectorAll('[data-jfilter]').forEach((b) => {
      b.onclick = () => { state.journalFilter = b.dataset.jfilter; render(); };
    });

    ['btnThemeSide', 'btnThemeTop'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = toggleTheme;
    });

    ['btnLogoutSide', 'btnLogoutTop'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = async () => {
        await api('logout', 'POST');
        state.user = null;
        state.data = null;
        toast('Anda telah keluar.');
        render();
      };
    });

    const btnInstall = document.getElementById('btnInstall');
    if (btnInstall && state.deferredPrompt) {
      btnInstall.onclick = async () => {
        state.deferredPrompt.prompt();
        await state.deferredPrompt.userChoice;
        state.deferredPrompt = null;
        render();
      };
    }

    // Journal save / submit (with offline queue fallback)
    const jForm = document.getElementById('journalForm');
    if (jForm) {
      let mode = 'draft';
      jForm.querySelectorAll('[data-jmode]').forEach((b) => {
        b.onclick = () => { mode = b.dataset.jmode; };
      });
      jForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(jForm));
        fd.mode = mode;
        if (!navigator.onLine) {
          const q = getOfflineQueue();
          q.push(fd);
          setOfflineQueue(q);
          toast('Offline: Jurnal disimpan di antrean perangkat & akan sinkron otomatis.');
          jForm.reset();
          render();
          return;
        }
        try {
          const res = await api('journal.save', 'POST', fd);
          state.data = res.data;
          toast(mode === 'submit' ? 'Jurnal berhasil dikirim ke Dosen PA!' : 'Draft jurnal tersimpan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    // DPA verify / revise journal
    document.querySelectorAll('[data-verify-journal]').forEach((b) => {
      b.onclick = async () => {
        try {
          const res = await api('journal.review', 'POST', { journal_id: b.dataset.verifyJournal, decision: 'verified', revision_note: '' });
          state.data = res.data;
          toast('Jurnal berhasil diverifikasi!');
          render();
        } catch (err) { toast(err.message); }
      };
    });

    document.querySelectorAll('[data-revise-journal]').forEach((b) => {
      b.onclick = async () => {
        const note = window.prompt('Masukkan catatan revisi wajib untuk mahasiswa:');
        if (!note || !note.trim()) return toast('Catatan revisi wajib diisi.');
        try {
          const res = await api('journal.review', 'POST', { journal_id: b.dataset.reviseJournal, decision: 'revision_required', revision_note: note.trim() });
          state.data = res.data;
          toast('Jurnal dikembalikan untuk revisi & notifikasi WA diproses.');
          render();
        } catch (err) { toast(err.message); }
      };
    });

    // GPS capture + Attendance
    const btnGps = document.getElementById('btnGps');
    if (btnGps) {
      btnGps.onclick = () => {
        if (!navigator.geolocation) return toast('Perangkat tidak mendukung GPS.');
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            document.getElementById('gpsLat').value = pos.coords.latitude.toFixed(6);
            document.getElementById('gpsLng').value = pos.coords.longitude.toFixed(6);
            toast('Koordinat GPS berhasil diambil!');
          },
          () => toast('Gagal mengambil lokasi GPS.')
        );
      };
    }

    const attForm = document.getElementById('attendanceForm');
    if (attForm) {
      attForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await api('attendance.record', 'POST', Object.fromEntries(new FormData(attForm)));
          state.data = res.data;
          toast('Kehadiran harian berhasil dicatat!');
          render();
        } catch (err) { toast(err.message); }
      };
    }

    const monForm = document.getElementById('monitoringForm');
    if (monForm) {
      monForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await api('monitoring.save', 'POST', Object.fromEntries(new FormData(monForm)));
          state.data = res.data;
          toast('Monitoring & evaluasi instansi tersimpan!');
          render();
        } catch (err) { toast(err.message); }
      };
    }

    const supForm = document.getElementById('supervisionForm');
    if (supForm) {
      supForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await api('supervision.save', 'POST', Object.fromEntries(new FormData(supForm)));
          state.data = res.data;
          toast('Catatan bimbingan akademik tersimpan!');
          render();
        } catch (err) { toast(err.message); }
      };
    }

    // Admin actions
    document.querySelectorAll('[data-reg-dec]').forEach((b) => {
      b.onclick = async () => {
        const dec = b.dataset.regDec;
        const note = dec === 'approved' ? 'Data lengkap dan disetujui' : (window.prompt('Catatan verifikasi:') || '');
        try {
          const res = await api('admin.verify_registration', 'POST', { student_id: b.dataset.regId, decision: dec, note });
          state.data = res.data;
          toast(`Status pendaftaran diperbarui: ${STATUS_LABEL[dec]}`);
          render();
        } catch (err) { toast(err.message); }
      };
    });

    document.querySelectorAll('.placementAssignForm').forEach((f) => {
      f.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(f));
        fd.placement_id = f.dataset.pid;
        try {
          const res = await api('admin.assign_placement', 'POST', fd);
          state.data = res.data;
          toast('Penempatan & pembimbing berhasil ditetapkan!');
          render();
        } catch (err) { toast(err.message); }
      };
    });

    document.querySelectorAll('[data-complete-pid]').forEach((b) => {
      b.onclick = async () => {
        try {
          const res = await api('admin.complete_placement', 'POST', { placement_id: b.dataset.completePid });
          state.data = res.data;
          toast('Status KPI mahasiswa resmi diselesaikan & diarsipkan!');
          render();
        } catch (err) { toast(err.message); }
      };
    });
  }

  init();
})();
