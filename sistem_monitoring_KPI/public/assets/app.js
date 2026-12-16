(() => {
  const ICONS = {
    grid: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
    book: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>',
    pin: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    academic: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
    shield: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    logout: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    refresh: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    search: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    check: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    clock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    edit: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    eye: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    download: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    alert: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    gps: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  };

  const state = {
    csrf: '',
    user: null,
    data: null,
    tab: 'dashboard',
    authTab: 'login',
    selectedPlacementId: 0,
    journalFilter: 'all',
    journalSearch: '',
    editingJournalDate: '',
    editingJournalSummary: '',
    attendanceFilter: 'all',
    attendanceSearch: '',
    supervisionFilter: 'all',
    supervisionSearch: '',
    adminRegFilter: 'all',
    adminSearch: '',
    online: navigator.onLine,
    deferredPrompt: null,
    theme: localStorage.getItem('simon-theme') || 'light',
    modal: null,
  };

  document.documentElement.dataset.theme = state.theme;

  const ROLE_LABEL = {
    admin: 'Administrator Program Studi',
    lecturer: 'Dosen Pembimbing Akademik',
    industry_supervisor: 'Pembimbing Instansi Mitra',
    student: 'Mahasiswa Peserta KPI',
  };

  const STATUS_LABEL = {
    draft: 'Draft',
    submitted: 'Menunggu Verifikasi',
    revision_required: 'Perlu Perbaikan',
    verified: 'Terverifikasi',
    pending_verification: 'Menunggu Verifikasi',
    returned: 'Dikembalikan',
    rejected: 'Ditolak',
    approved: 'Disetujui',
    proposed: 'Usulan Tempat',
    reassigned: 'Penempatan Pengganti',
    active: 'Aktif Melaksanakan',
    completed: 'Selesai KPI',
    hadir: 'Hadir',
    izin: 'Izin',
    sakit: 'Sakit',
    alpa: 'Tanpa Keterangan',
    daring: 'Daring',
    tatap_muka: 'Tatap Muka',
    kunjungan_lokasi: 'Kunjungan Lokasi',
  };

  const EVENT_LABEL = {
    journal_revision: 'Permintaan Perbaikan Jurnal',
    journal_late_reminder: 'Pengingat Batas Waktu Jurnal',
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[m]));

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
  }

  async function api(action, method = 'GET', body = null) {
    const opts = {
      method,
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
    };
    if (method === 'POST') {
      opts.headers['X-CSRF-Token'] = state.csrf;
      opts.body = JSON.stringify(body || {});
    }
    const res = await fetch(`/api/index.php?action=${encodeURIComponent(action)}`, opts);
    const json = await res.json().catch(() => ({ ok: false, error: 'Respons server tidak dapat diproses.' }));
    if ((res.status === 401 || res.status === 419) && action !== 'session') {
      // Session expired or rotated: obtain a fresh CSRF token for the next attempt
      try {
        const ses = await fetch('/api/index.php?action=session', { credentials: 'same-origin' }).then((r) => r.json());
        if (ses && ses.csrf_token) state.csrf = ses.csrf_token;
      } catch {}
      if (res.status === 401 && state.user && action !== 'login') {
        state.user = null;
        state.data = null;
        render();
      }
    }
    if (!res.ok || !json.ok) {
      throw new Error(json.error || 'Permintaan tidak dapat diproses oleh server.');
    }
    return json;
  }

  const OFFLINE_KEY = 'simon-offline-journals';
  const getOfflineQueue = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(OFFLINE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };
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
      toast(`${synced} entri jurnal luring berhasil disinkronkan.`);
      render();
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem('simon-theme', state.theme);
    render();
  }

  function openModal(config) {
    state.modal = config;
    renderModal();
  }

  function closeModal() {
    state.modal = null;
    renderModal();
  }

  async function refreshWorkspace(silent = false) {
    try {
      const ws = await api('workspace');
      state.data = ws.data;
      state.user = ws.data.user;
      if (!silent) toast('Data ruang kerja berhasil diperbarui.');
      render();
    } catch (err) {
      toast(err.message);
    }
  }

  async function init() {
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
      toast('Koneksi jaringan tersambung kembali.');
      syncOfflineDrafts();
      render();
    });
    window.addEventListener('offline', () => {
      state.online = false;
      toast('Koneksi terputus. Penyimpanan draf lokal diaktifkan.');
      render();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.modal) {
        closeModal();
      }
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
    return `
      <div class="auth-portal">
        <section class="auth-aside">
          <div>
            <div class="auth-institution">
              <img src="/assets/icon.svg" alt="Lambang SIMON KPI">
              <div class="auth-institution-meta">
                <span>Fakultas Teknik · Universitas Sulawesi Barat</span>
                <strong>Program Studi Sistem Informasi</strong>
              </div>
            </div>

            <div class="auth-headline">
              <h1>Sistem Monitoring Kuliah Praktik Industri (SIMON KPI)</h1>
              <p>Portal pengelolaan administrasi akademik, pemantauan kegiatan harian lapangan, bimbingan dosen, serta evaluasi mitra instansi secara terpadu.</p>
            </div>

            <div class="workflow-steps" aria-label="Tahapan Pelaksanaan KPI">
              <div class="workflow-step">
                <span class="workflow-num">01</span>
                <div>
                  <strong>Registrasi & Verifikasi Akademik</strong>
                  <span>Mahasiswa mendaftarkan akun peserta untuk diverifikasi oleh Program Studi.</span>
                </div>
              </div>
              <div class="workflow-step">
                <span class="workflow-num">02</span>
                <div>
                  <strong>Penetapan Instansi & Pembimbing</strong>
                  <span>Penugasan lokasi praktik, Dosen Pembimbing Akademik, dan Pembimbing Instansi.</span>
                </div>
              </div>
              <div class="workflow-step">
                <span class="workflow-num">03</span>
                <div>
                  <strong>Presensi Lapangan & Jurnal Harian</strong>
                  <span>Pencatatan kehadiran harian dan pelaporan kegiatan teknis untuk ditinjau pembimbing.</span>
                </div>
              </div>
              <div class="workflow-step">
                <span class="workflow-num">04</span>
                <div>
                  <strong>Evaluasi Kinerja & Penyelesaian</strong>
                  <span>Rekapitulasi bimbingan, penilaian akhir instansi, dan pengesahan kelulusan KPI.</span>
                </div>
              </div>
            </div>
          </div>

          <div class="auth-aside-foot">
            <span>SIMON KPI · Sistem Informasi FT UNSULBAR</span>
            <span>Layanan Akademik Terintegrasi</span>
          </div>
        </section>

        <main class="auth-main">
          <div class="auth-toolbar">
            <button class="btn btn-ghost btn-sm" type="button" id="btnAuthTheme">
              ${state.theme === 'dark' ? `${ICONS.sun} Tampilan Terang` : `${ICONS.moon} Tampilan Gelap`}
            </button>
          </div>

          <div class="auth-card">
            <div class="auth-card-head">
              <h2>${state.authTab === 'login' ? 'Masuk ke Portal' : 'Registrasi Peserta KPI'}</h2>
              <p>${state.authTab === 'login'
                ? 'Gunakan akun resmi yang terdaftar pada Program Studi.'
                : 'Lengkapi identitas akademik untuk pengajuan akun mahasiswa baru.'}</p>
            </div>

            <div class="seg-tabs sliding-tabs" data-sliding-tabs role="tablist">
              <span class="sliding-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="${state.authTab === 'login'}" class="${state.authTab === 'login' ? 'active' : ''}" data-auth-tab="login">Masuk Akun</button>
              <button type="button" role="tab" aria-selected="${state.authTab === 'register'}" class="${state.authTab === 'register' ? 'active' : ''}" data-auth-tab="register">Registrasi Mahasiswa</button>
            </div>

            ${state.authTab === 'login' ? `
              <form id="loginForm" novalidate>
                <div class="field">
                  <label for="loginEmail">Alamat Email</label>
                  <input class="input" id="loginEmail" type="email" name="email" autocomplete="username" placeholder="nama@unsulbar.ac.id" required>
                </div>
                <div class="field">
                  <label for="loginPassword">Kata Sandi</label>
                  <div class="input-group">
                    <input class="input" id="loginPassword" type="password" name="password" autocomplete="current-password" placeholder="Masukkan kata sandi" required>
                    <button class="input-icon-btn" type="button" data-toggle-pwd="loginPassword" aria-label="Tampilkan atau sembunyikan kata sandi">${ICONS.eye}</button>
                  </div>
                </div>
                <button class="btn btn-primary btn-block" type="submit" id="btnLoginSubmit">
                  Masuk ke Ruang Kerja ${ICONS.arrowRight}
                </button>
              </form>
              <div class="auth-help-note">
                Apabila mengalami kendala akses akun atau pembaruan penugasan pembimbing, hubungi Sekretariat Program Studi Sistem Informasi FT UNSULBAR.
              </div>
            ` : `
              <form id="registerForm" novalidate>
                <div class="field">
                  <label for="regName">Nama Lengkap Sesuai KRS</label>
                  <input class="input" id="regName" name="full_name" autocomplete="name" placeholder="Nama lengkap mahasiswa" required>
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label for="regNim">Nomor Induk Mahasiswa (NIM)</label>
                    <input class="input mono-code" id="regNim" name="nim" placeholder="D0424XXX" required>
                  </div>
                  <div class="field">
                    <label for="regWa">Nomor WhatsApp Aktif</label>
                    <input class="input num" id="regWa" name="whatsapp_number" autocomplete="tel" placeholder="62812xxxxxxxx" required>
                  </div>
                </div>
                <div class="field">
                  <label for="regEmail">Alamat Email</label>
                  <input class="input" id="regEmail" type="email" name="email" autocomplete="email" placeholder="nama@student.unsulbar.ac.id" required>
                </div>
                <div class="field">
                  <label for="regPassword">Kata Sandi Akun</label>
                  <div class="input-group">
                    <input class="input" id="regPassword" type="password" name="password" autocomplete="new-password" minlength="8" placeholder="Minimal 8 karakter huruf & angka" required>
                    <button class="input-icon-btn" type="button" data-toggle-pwd="regPassword" aria-label="Tampilkan atau sembunyikan kata sandi">${ICONS.eye}</button>
                  </div>
                  <div class="pwd-rules" id="pwdRules">
                    <span class="pwd-rule" data-rule="len">${ICONS.clock} Min. 8 karakter</span>
                    <span class="pwd-rule" data-rule="alpha">${ICONS.clock} Mengandung huruf</span>
                    <span class="pwd-rule" data-rule="num">${ICONS.clock} Mengandung angka</span>
                  </div>
                </div>
                <button class="btn btn-primary btn-block" type="submit" id="btnRegSubmit">
                  Ajukan Pendaftaran Peserta ${ICONS.arrowRight}
                </button>
              </form>
            `}
          </div>
        </main>
      </div>
    `;
  }

  function navItems() {
    const d = state.data;
    const r = state.user.role;
    const pendingJournalCount = r === 'lecturer'
      ? d.journals.filter((j) => j.can_review).length
      : (r === 'student' ? d.journals.filter((j) => j.status === 'revision_required').length : 0);
    const pendingRegCount = r === 'admin'
      ? d.registrations.filter((reg) => reg.registration_status === 'pending_verification').length
      : 0;

    const base = [
      { id: 'dashboard', icon: ICONS.grid, label: 'Ringkasan', badge: 0 },
      { id: 'journals', icon: ICONS.book, label: 'Jurnal Harian', badge: pendingJournalCount },
      { id: 'monitoring', icon: ICONS.pin, label: r === 'industry_supervisor' ? 'Monitoring & Evaluasi' : 'Presensi & Monitoring', badge: 0 },
      { id: 'supervisions', icon: ICONS.academic, label: 'Bimbingan Akademik', badge: 0 },
    ];
    if (r === 'admin') {
      base.push({ id: 'admin', icon: ICONS.shield, label: 'Administrasi Prodi', badge: pendingRegCount });
    }
    return base;
  }

  function getActivePlacement() {
    const placements = state.data?.placements || [];
    if (!placements.length) return null;
    const found = placements.find((p) => Number(p.id) === Number(state.selectedPlacementId));
    return found || placements[0];
  }

  function buildPriorityActions() {
    const d = state.data;
    const r = state.user.role;
    const items = [];

    if (r === 'student') {
      const revisions = d.journals.filter((j) => j.status === 'revision_required');
      const offlineCount = getOfflineQueue().length;
      if (revisions.length > 0) {
        items.push({
          title: `${revisions.length} jurnal memerlukan perbaikan`,
          desc: 'Tinjau catatan Dosen Pembimbing Akademik dan kirim ulang perbaikan.',
          tab: 'journals',
          cta: 'Perbaiki Jurnal',
        });
      }
      if (offlineCount > 0) {
        items.push({
          title: `${offlineCount} draf jurnal tersimpan luring`,
          desc: 'Akan dikirim otomatis ketika perangkat terhubung kembali.',
          tab: 'journals',
          cta: 'Lihat Draf',
        });
      }
    } else if (r === 'lecturer') {
      const needReview = d.journals.filter((j) => j.can_review);
      if (needReview.length > 0) {
        items.push({
          title: `${needReview.length} jurnal mahasiswa menunggu verifikasi`,
          desc: 'Periksa laporan harian mahasiswa bimbingan Anda.',
          tab: 'journals',
          cta: 'Tinjau Jurnal',
        });
      }
    } else if (r === 'industry_supervisor') {
      const noFinal = d.placements.filter((p) => !p.checklist.pembimbing.evaluasi_instansi);
      if (noFinal.length > 0) {
        items.push({
          title: `${noFinal.length} mahasiswa belum memiliki evaluasi akhir`,
          desc: 'Isi catatan pemantauan berkala atau nilai evaluasi kinerja akhir.',
          tab: 'monitoring',
          cta: 'Isi Evaluasi',
        });
      }
    } else if (r === 'admin') {
      const pendingReg = d.registrations.filter((x) => x.registration_status === 'pending_verification');
      if (pendingReg.length > 0) {
        items.push({
          title: `${pendingReg.length} pendaftaran mahasiswa menunggu verifikasi`,
          desc: 'Validasi data NIM dan aktifkan akun mahasiswa peserta baru.',
          tab: 'admin',
          cta: 'Verifikasi Akun',
        });
      }
    }

    return items;
  }

  function renderDashboard() {
    const d = state.data;
    const r = state.user.role;
    const totalJournals = d.journals.length;
    const verifiedJournals = d.journals.filter((j) => j.status === 'verified').length;
    const pendingOrRev = r === 'lecturer'
      ? d.journals.filter((j) => j.can_review).length
      : d.journals.filter((j) => j.status === 'revision_required' || j.status === 'submitted').length;
    const activePlacements = d.placements.filter((p) => p.status === 'active').length;

    const currentPlacement = getActivePlacement();
    const check = currentPlacement ? currentPlacement.checklist : null;
    const doneSteps = check
      ? [
          check.mahasiswa.jurnal,
          check.mahasiswa.kehadiran,
          check.pembimbing.bimbingan_dosen,
          check.pembimbing.evaluasi_instansi,
          check.mahasiswa.laporan,
        ].filter(Boolean).length
      : 0;
    const pct = Math.round((doneSteps / 5) * 100);
    const priorityActions = buildPriorityActions();

    const requirementRows = currentPlacement ? [
      {
        done: check.mahasiswa.jurnal,
        title: 'Jurnal Kegiatan Harian Terverifikasi',
        meta: `${check.verified_journals} entri telah disahkan Dosen Pembimbing Akademik`,
        tab: 'journals',
      },
      {
        done: check.mahasiswa.kehadiran,
        title: 'Rekapitulasi Kehadiran Lapangan',
        meta: `${check.attendance_days} hari kehadiran tercatat di instansi`,
        tab: 'monitoring',
      },
      {
        done: check.pembimbing.bimbingan_dosen,
        title: 'Bimbingan Akademik Terdokumentasi',
        meta: `${check.supervisions} sesi konsultasi & arahan tercatat`,
        tab: 'supervisions',
      },
      {
        done: check.pembimbing.evaluasi_instansi,
        title: 'Evaluasi Kinerja Akhir Instansi Mitra',
        meta: check.final_evaluations > 0 ? 'Evaluasi akhir telah diselesaikan pembimbing lapangan' : 'Menunggu penilaian akhir dari Pembimbing Instansi',
        tab: 'monitoring',
      },
      {
        done: check.mahasiswa.laporan,
        title: 'Pengumpulan Berkas Laporan Akhir KPI',
        meta: check.mahasiswa.laporan ? 'Dokumen laporan telah terdaftar' : 'Belum ada dokumen laporan akhir terverifikasi',
        tab: 'dashboard',
      },
    ] : [];

    return `
      <section class="context-banner">
        <div>
          <div class="context-meta-label">${esc(ROLE_LABEL[r])}</div>
          <h2>${esc(state.user.full_name)}</h2>
          <div class="context-details">
            ${currentPlacement ? `
              <span class="context-detail-item">Periode: <strong>${esc(currentPlacement.period_name)}</strong></span>
              <span class="context-detail-item">Instansi: <strong>${esc(currentPlacement.assigned_institution_name || 'Belum ditetapkan')}</strong></span>
              <span class="context-detail-item">Dosen PA: <strong>${esc(currentPlacement.academic_supervisor_name || '-')}</strong></span>
            ` : `
              <span class="context-detail-item">Pemantauan terpadu pelaksanaan Kuliah Praktik Industri Program Studi Sistem Informasi.</span>
            `}
          </div>
        </div>
        ${currentPlacement ? `
          <div class="context-progress-box">
            <div class="context-progress-head num">
              <span>Pemenuhan Prasyarat KPI</span>
              <strong>${doneSteps}/5 (${pct}%)</strong>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill progress-step-${doneSteps}"></div>
            </div>
          </div>
        ` : ''}
      </section>

      <div class="bento-grid">
        <button type="button" class="stat-card bento-span-3" data-tab="journals">
          <div class="stat-top">
            <span class="stat-label">Jurnal Terverifikasi</span>
            <span class="stat-icon-box">${ICONS.book}</span>
          </div>
          <div class="stat-val">${verifiedJournals} <span class="stat-val-muted">/ ${totalJournals}</span></div>
          <div class="stat-sub">Klik untuk membuka daftar jurnal</div>
        </button>

        <button type="button" class="stat-card bento-span-3" data-tab="journals">
          <div class="stat-top">
            <span class="stat-label">${r === 'lecturer' ? 'Menunggu Tinjauan Anda' : 'Menunggu / Perlu Revisi'}</span>
            <span class="stat-icon-box">${ICONS.clock}</span>
          </div>
          <div class="stat-val ${pendingOrRev > 0 ? 'stat-val--warn' : ''}">${pendingOrRev}</div>
          <div class="stat-sub">${r === 'lecturer' ? 'Entri terkirim dari bimbingan Anda' : 'Entri dalam antrean proses'}</div>
        </button>

        <button type="button" class="stat-card bento-span-3" data-tab="monitoring">
          <div class="stat-top">
            <span class="stat-label">Presensi & Evaluasi</span>
            <span class="stat-icon-box">${ICONS.pin}</span>
          </div>
          <div class="stat-val">${d.attendances.length} <span class="stat-val-muted">hari</span></div>
          <div class="stat-sub">${d.monitorings.length} catatan evaluasi instansi</div>
        </button>

        <button type="button" class="stat-card bento-span-3" data-tab="supervisions">
          <div class="stat-top">
            <span class="stat-label">Bimbingan Akademik</span>
            <span class="stat-icon-box">${ICONS.academic}</span>
          </div>
          <div class="stat-val">${d.supervisions.length} <span class="stat-val-muted">sesi</span></div>
          <div class="stat-sub">${activePlacements} penempatan aktif terpantau</div>
        </button>
      </div>

      <div class="bento-grid">
        <section class="card bento-span-7" data-reveal>
          <div class="card-header">
            <div>
              <h3>Matriks Kelengkapan Prasyarat KPI</h3>
              <div class="card-subtitle">Lima komponen wajib penyelesaian akademik dan lapangan</div>
            </div>
            ${d.placements.length > 1 ? `
              <div>
                <select id="placementSelector" aria-label="Pilih mahasiswa penempatan">
                  ${d.placements.map((p) => `
                    <option value="${p.id}" ${Number(currentPlacement?.id) === Number(p.id) ? 'selected' : ''}>
                      ${esc(p.student_name)} (${esc(p.nim)})
                    </option>
                  `).join('')}
                </select>
              </div>
            ` : ''}
          </div>

          ${!currentPlacement ? `
            <div class="empty-state">Belum ada data penempatan peserta KPI yang aktif pada cakupan akun ini.</div>
          ` : `
            <div class="list-head">
              <div>
                <strong class="list-title">${esc(currentPlacement.student_name)}</strong>
                <span class="list-meta num"> · NIM ${esc(currentPlacement.nim)}</span>
              </div>
              <span class="pill pill-${esc(currentPlacement.status)}">${esc(STATUS_LABEL[currentPlacement.status] || currentPlacement.status)}</span>
            </div>
            <div class="list-meta">
              Pembimbing Akademik: ${esc(currentPlacement.academic_supervisor_name || '-')} · Pembimbing Instansi: ${esc(currentPlacement.industry_supervisor_name || '-')}
            </div>
          `}
          ${currentPlacement ? `
            <div class="matrix-list matrix-list--spaced">
              ${requirementRows.map((row) => `
                <div class="matrix-row ${row.done ? 'matrix-row--done' : ''}">
                  <div class="matrix-left">
                    <span class="matrix-check ${row.done ? 'matrix-check--done' : ''}">${row.done ? ICONS.check : ICONS.clock}</span>
                    <div>
                      <span class="matrix-title">${esc(row.title)}</span>
                      <span class="matrix-meta num">${esc(row.meta)}</span>
                    </div>
                  </div>
                  <div class="matrix-right">
                    <span class="pill ${row.done ? 'pill-verified' : 'pill-draft'}">${row.done ? 'Terpenuhi' : 'Belum'}</span>
                    ${row.tab !== 'dashboard' ? `<button type="button" class="btn btn-ghost btn-sm" data-tab="${row.tab}">Buka</button>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </section>

        <section class="card bento-span-5" data-reveal>
          <div class="card-header">
            <div>
              <h3>Tindak Lanjut & Pemberitahuan</h3>
              <div class="card-subtitle">Antrean tugas prioritas dan log pemberitahuan sistem</div>
            </div>
          </div>

          ${priorityActions.length > 0 ? priorityActions.map((act) => `
            <div class="list-item">
              <div class="list-head">
                <strong class="list-title">${esc(act.title)}</strong>
                <button type="button" class="btn btn-primary btn-sm" data-tab="${act.tab}">${esc(act.cta)}</button>
              </div>
              <div class="list-meta">${esc(act.desc)}</div>
            </div>
          `).join('') : ''}

          ${d.notifications.length === 0 ? `
            <div class="empty-state">Belum terdapat riwayat pengiriman notifikasi pada akun ini.</div>
          ` : d.notifications.map((n) => `
            <div class="list-item">
              <div class="list-head">
                <strong class="list-title">${esc(n.recipient_name)}</strong>
                <span class="pill pill-submitted">${esc(EVENT_LABEL[n.event_type] || n.event_type)}</span>
              </div>
              <div class="list-body">${esc(n.payload)}</div>
              <div class="list-meta date-meta">${esc(n.sent_at)}</div>
            </div>
          `).join('')}
        </section>
      </div>
    `;
  }

  function renderJournals() {
    const d = state.data;
    const r = state.user.role;
    const myPlacement = d.placements[0];
    const offlineQ = getOfflineQueue();
    const defaultDate = state.editingJournalDate || new Date().toISOString().slice(0, 10);
    const defaultSummary = state.editingJournalSummary || '';
    const q = state.journalSearch.trim().toLowerCase();

    const counts = {
      all: d.journals.length,
      draft: d.journals.filter((j) => j.status === 'draft').length,
      submitted: d.journals.filter((j) => j.status === 'submitted').length,
      revision_required: d.journals.filter((j) => j.status === 'revision_required').length,
      verified: d.journals.filter((j) => j.status === 'verified').length,
    };

    const filtered = d.journals.filter((j) => {
      const statusOk = state.journalFilter === 'all' || j.status === state.journalFilter;
      if (!statusOk) return false;
      if (!q) return true;
      const hay = `${j.student_name} ${j.nim} ${j.journal_date} ${j.activity_summary} ${j.revision_note || ''}`.toLowerCase();
      return hay.includes(q);
    });

    return `
      ${r === 'student' && myPlacement ? `
        <section class="card" id="journalEditorCard">
          <div class="card-header">
            <div>
              <h3>Formulir Pelaporan Jurnal Harian</h3>
              <div class="card-subtitle">Uraikan kegiatan kerja, hasil capaian teknis, atau kendala pelaksanaan harian</div>
            </div>
            ${offlineQ.length ? `<span class="pill pill-draft">${offlineQ.length} Draf Luring Menunggu Sinkron</span>` : ''}
          </div>

          ${state.editingJournalDate ? `
            <div class="edit-banner">
              <span>Menyunting entri jurnal tanggal <strong class="num">${esc(state.editingJournalDate)}</strong></span>
              <button type="button" class="btn btn-ghost btn-sm" id="btnCancelEditJournal">Batalkan Mode Sunting</button>
            </div>
          ` : ''}

          <form id="journalForm">
            <input type="hidden" name="placement_id" value="${myPlacement.id}">
            <div class="grid-2">
              <div class="field">
                <label for="jDate">Tanggal Kegiatan</label>
                <input class="input num" id="jDate" type="date" name="journal_date" value="${esc(defaultDate)}" required>
              </div>
              <div class="field">
                <label for="jSupervisor">Dosen Pembimbing Tujuan</label>
                <input class="input" id="jSupervisor" value="${esc(myPlacement.academic_supervisor_name || 'Belum ditetapkan')}" disabled>
              </div>
            </div>
            <div class="field">
              <div class="field-label-row">
                <label for="jSummary">Rincian Aktivitas & Progres Harian</label>
                <span class="char-counter" id="journalCharCount">${defaultSummary.length} / 4000 karakter</span>
              </div>
              <textarea id="jSummary" name="activity_summary" minlength="10" maxlength="4000" placeholder="Contoh: Melakukan pemodelan basis data modul pelaporan, menguji validasi input formulir, serta berdiskusi dengan tim pengembang instansi..." required>${esc(defaultSummary)}</textarea>
            </div>
            <div class="inline-wrap">
              <button class="btn btn-ghost" type="submit" data-jmode="draft">Simpan sebagai Draft</button>
              <button class="btn btn-primary" type="submit" data-jmode="submit">Kirim untuk Diverifikasi</button>
            </div>
          </form>
        </section>
      ` : ''}

      ${r === 'industry_supervisor' ? `
        <div class="card card-callout card-callout--warn">
          <strong>Informasi Kewenangan Peran:</strong> Pembimbing Instansi Mitra memantau kehadiran harian dan memberikan evaluasi kinerja lapangan pada menu <em>Monitoring & Evaluasi</em>. Pengesahan jurnal akademik dilakukan oleh Dosen Pembimbing Akademik.
        </div>
      ` : ''}

      <section class="card" data-reveal>
        <div class="card-header">
          <div>
            <h3>Arsip Jurnal Kegiatan Harian</h3>
            <div class="card-subtitle">Menampilkan ${filtered.length} dari ${d.journals.length} entri jurnal</div>
          </div>
        </div>

        <div class="filter-toolbar">
          <div class="search-box">
            ${ICONS.search}
            <input class="input" id="journalSearchInput" type="search" value="${esc(state.journalSearch)}" placeholder="Cari mahasiswa, NIM, tanggal, atau kegiatan...">
          </div>

          <div class="sliding-tabs sliding-tabs--pills" data-sliding-tabs>
            <span class="sliding-indicator" aria-hidden="true"></span>
            ${['all', 'draft', 'submitted', 'revision_required', 'verified'].map((f) => `
              <button type="button" class="btn btn-sm ${state.journalFilter === f ? 'is-active' : ''}" data-jfilter="${f}">
                ${f === 'all' ? 'Semua' : STATUS_LABEL[f]} (${counts[f]})
              </button>
            `).join('')}
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state">Tidak ditemukan catatan jurnal yang sesuai dengan kriteria pencarian atau filter status.</div>
        ` : filtered.map((j) => {
          const canStudentEdit = r === 'student' && (j.status === 'draft' || j.status === 'revision_required');
          return `
            <article class="list-item">
              <div class="list-head">
                <div>
                  <strong class="list-title">${esc(j.student_name)}</strong>
                  <span class="list-meta num"> (${esc(j.nim)}) · Tanggal ${esc(j.journal_date)}</span>
                </div>
                <div class="inline-wrap">
                  ${j.is_read_only_scope ? '<span class="pill pill-readonly">Akses Baca Prodi</span>' : ''}
                  <span class="pill pill-${esc(j.status)}">${esc(STATUS_LABEL[j.status] || j.status)}</span>
                </div>
              </div>

              <div class="list-body">${esc(j.activity_summary)}</div>

              ${j.revision_note ? `
                <div class="revision-box">
                  <strong>Catatan Perbaikan Dosen Pembimbing:</strong> ${esc(j.revision_note)}
                </div>
              ` : ''}

              ${(j.can_review || canStudentEdit) ? `
                <div class="list-actions">
                  ${j.can_review ? `
                    <button type="button" class="btn btn-primary btn-sm" data-verify-journal="${j.id}">${ICONS.check} Setujui & Sahkan</button>
                    <button type="button" class="btn btn-amber btn-sm" data-revise-journal="${j.id}">Minta Perbaikan</button>
                  ` : ''}
                  ${canStudentEdit ? `
                    <button type="button" class="btn btn-ghost btn-sm" data-edit-journal="${j.id}">${ICONS.edit} Sunting Entri di Formulir</button>
                  ` : ''}
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </section>
    `;
  }

  function renderMonitoring() {
    const d = state.data;
    const r = state.user.role;
    const myPlacement = d.placements[0];
    const q = state.attendanceSearch.trim().toLowerCase();

    const filteredAtt = d.attendances.filter((a) => {
      const stOk = state.attendanceFilter === 'all' || a.status === state.attendanceFilter;
      if (!stOk) return false;
      if (!q) return true;
      return `${a.student_name} ${a.nim} ${a.attendance_date} ${a.notes || ''}`.toLowerCase().includes(q);
    });

    return `
      ${r === 'student' && myPlacement ? `
        <section class="card">
          <div class="card-header">
            <div>
              <h3>Pencatatan Presensi Harian Lapangan</h3>
              <div class="card-subtitle">Rekam kehadiran harian di lokasi instansi mitra beserta titik koordinat opsional</div>
            </div>
          </div>
          <form id="attendanceForm">
            <input type="hidden" name="placement_id" value="${myPlacement.id}">
            <div class="grid-2">
              <div class="field">
                <label for="attDate">Tanggal Kehadiran</label>
                <input class="input num" id="attDate" type="date" name="attendance_date" value="${new Date().toISOString().slice(0, 10)}" required>
              </div>
              <div class="field">
                <label for="attStatus">Status Kehadiran</label>
                <select id="attStatus" name="status">
                  <option value="hadir">Hadir di Lokasi</option>
                  <option value="izin">Izin Terkonfirmasi</option>
                  <option value="sakit">Sakit</option>
                </select>
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="attNotes">Unit Kerja / Keterangan Kegiatan</label>
                <input class="input" id="attNotes" name="notes" maxlength="500" placeholder="Contoh: Ruang Pengembangan Aplikasi Lantai 2">
              </div>
              <div class="field">
                <label for="gpsLat">Titik Koordinat Lokasi (Opsional)</label>
                <div class="inline-row">
                  <input class="input num" name="latitude" id="gpsLat" placeholder="Latitude">
                  <input class="input num" name="longitude" id="gpsLng" placeholder="Longitude">
                  <button class="btn btn-ghost btn-sm" type="button" id="btnGps">${ICONS.gps} Lokasi</button>
                </div>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Simpan Presensi Harian</button>
          </form>
        </section>
      ` : ''}

      ${r === 'industry_supervisor' ? `
        <section class="card">
          <div class="card-header">
            <div>
              <h3>Formulir Monitoring & Evaluasi Kinerja</h3>
              <div class="card-subtitle">Penilaian kedisiplinan, etika kerja, dan capaian teknis mahasiswa di instansi</div>
            </div>
          </div>
          <form id="monitoringForm">
            <div class="grid-2">
              <div class="field">
                <label for="monPlacement">Mahasiswa Peserta KPI</label>
                <select id="monPlacement" name="placement_id" required>
                  ${d.placements.map((p) => `<option value="${p.id}">${esc(p.student_name)} (${esc(p.nim)})</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="monScore">Nilai Evaluasi Kinerja (0–100)</label>
                <input class="input num" id="monScore" type="number" name="performance_score" min="0" max="100" value="90">
              </div>
            </div>
            <div class="field">
              <label for="monDisc">Evaluasi Kedisiplinan & Etika Kerja</label>
              <textarea id="monDisc" name="discipline_note" minlength="5" required placeholder="Uraikan ketepatan waktu, kepatuhan prosedur instansi, dan komunikasi kerja..."></textarea>
            </div>
            <div class="field">
              <label for="monProg">Evaluasi Capaian Teknis Lapangan</label>
              <textarea id="monProg" name="progress_note" minlength="5" required placeholder="Uraikan kualitas penyelesaian tugas dan kontribusi program kerja..."></textarea>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" name="is_final_evaluation" value="1">
              Tetapkan sebagai Evaluasi Akhir Pelaksanaan KPI di Instansi
            </label>
            <div>
              <button class="btn btn-primary" type="submit">Simpan Catatan Evaluasi</button>
            </div>
          </form>
        </section>
      ` : ''}

      <div class="bento-grid">
        <section class="card bento-span-7" data-reveal>
          <div class="card-header">
            <div>
              <h3>Rekapitulasi Kehadiran (${filteredAtt.length})</h3>
              <div class="card-subtitle">Daftar presensi harian peserta di lokasi praktik</div>
            </div>
          </div>

          <div class="filter-toolbar">
            <div class="search-box">
              ${ICONS.search}
              <input class="input" id="attSearchInput" type="search" value="${esc(state.attendanceSearch)}" placeholder="Cari nama, tanggal, atau keterangan...">
            </div>
            <div class="sliding-tabs sliding-tabs--pills" data-sliding-tabs>
              <span class="sliding-indicator" aria-hidden="true"></span>
              ${['all', 'hadir', 'izin', 'sakit'].map((st) => `
                <button type="button" class="btn btn-sm ${state.attendanceFilter === st ? 'is-active' : ''}" data-afilter="${st}">
                  ${st === 'all' ? 'Semua' : STATUS_LABEL[st]}
                </button>
              `).join('')}
            </div>
          </div>

          ${filteredAtt.length === 0 ? `
            <div class="empty-state">Belum terdapat catatan kehadiran pada kriteria ini.</div>
          ` : filteredAtt.map((a) => `
            <div class="list-item">
              <div class="list-head">
                <div>
                  <strong class="list-title">${esc(a.student_name)}</strong>
                  <span class="list-meta num"> · ${esc(a.attendance_date)}</span>
                </div>
                <span class="pill pill-${esc(a.status)}">${esc(STATUS_LABEL[a.status] || a.status)}</span>
              </div>
              <div class="list-body">${esc(a.notes || 'Tidak ada catatan tambahan.')}</div>
              ${a.latitude !== null && a.latitude !== '' ? `
                <div class="list-meta num">Koordinat: ${esc(a.latitude)}, ${esc(a.longitude)}</div>
              ` : ''}
            </div>
          `).join('')}
        </section>

        <section class="card bento-span-5" data-reveal>
          <div class="card-header">
            <div>
              <h3>Evaluasi Instansi Mitra (${d.monitorings.length})</h3>
              <div class="card-subtitle">Catatan pemantauan berkala & nilai kinerja akhir</div>
            </div>
          </div>

          ${d.monitorings.length === 0 ? `
            <div class="empty-state">Belum terdapat catatan monitoring dari Pembimbing Instansi.</div>
          ` : d.monitorings.map((m) => `
            <div class="list-item">
              <div class="list-head">
                <div>
                  <strong class="list-title">${esc(m.student_name)}</strong>
                  <span class="list-meta num"> · ${esc(m.monitored_at)}</span>
                </div>
                <span class="pill pill-verified num">Nilai: ${esc(m.performance_score ?? '-')}${Number(m.is_final_evaluation) === 1 ? ' · Akhir' : ''}</span>
              </div>
              <div class="list-body"><strong>Kedisiplinan:</strong> ${esc(m.discipline_note)}</div>
              <div class="list-body"><strong>Capaian Teknis:</strong> ${esc(m.progress_note)}</div>
              <div class="list-meta">Penilai: ${esc(m.supervisor_name || '-')}</div>
            </div>
          `).join('')}
        </section>
      </div>
    `;
  }

  function renderSupervisions() {
    const d = state.data;
    const r = state.user.role;
    const myAdvisees = d.placements.filter((p) => p.is_my_advisee);
    const q = state.supervisionSearch.trim().toLowerCase();

    const filteredSup = d.supervisions.filter((s) => {
      const typeOk = state.supervisionFilter === 'all' || s.type === state.supervisionFilter;
      if (!typeOk) return false;
      if (!q) return true;
      return `${s.topic} ${s.student_name} ${s.nim} ${s.result} ${s.lecturer_name}`.toLowerCase().includes(q);
    });

    return `
      ${r === 'lecturer' && myAdvisees.length > 0 ? `
        <section class="card">
          <div class="card-header">
            <div>
              <h3>Pencatatan Sesi Bimbingan Akademik</h3>
              <div class="card-subtitle">Dokumentasikan arahan akademik, evaluasi metodologi, dan rencana tindak lanjut mahasiswa bimbingan</div>
            </div>
          </div>
          <form id="supervisionForm">
            <div class="grid-3">
              <div class="field">
                <label for="supPlacement">Mahasiswa Bimbingan</label>
                <select id="supPlacement" name="placement_id" required>
                  ${myAdvisees.map((p) => `<option value="${p.id}">${esc(p.student_name)} (${esc(p.nim)})</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="supDate">Tanggal Konsultasi</label>
                <input class="input num" id="supDate" type="date" name="supervision_date" value="${new Date().toISOString().slice(0, 10)}" required>
              </div>
              <div class="field">
                <label for="supType">Metode Pelaksanaan</label>
                <select id="supType" name="type">
                  <option value="daring">Daring (Sinkron/Asinkron)</option>
                  <option value="tatap_muka">Tatap Muka di Kampus</option>
                  <option value="kunjungan_lokasi">Kunjungan Lokasi Instansi</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="supTopic">Pokok Bahasan Bimbingan</label>
              <input class="input" id="supTopic" name="topic" minlength="3" maxlength="200" required placeholder="Contoh: Evaluasi Bab III Analisis Sistem & Sistematika Pelaporan">
            </div>
            <div class="field">
              <label for="supResult">Ringkasan Hasil Pembahasan</label>
              <textarea id="supResult" name="result" minlength="5" required placeholder="Tuliskan hasil peninjauan progres dan koreksi akademik..."></textarea>
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="supRec">Rekomendasi Dosen Pembimbing</label>
                <input class="input" id="supRec" name="recommendation" maxlength="500" placeholder="Saran perbaikan teknis/penulisan">
              </div>
              <div class="field">
                <label for="supFollow">Target Tindak Lanjut Berikutnya</label>
                <input class="input" id="supFollow" name="follow_up" maxlength="500" placeholder="Agenda pertemuan selanjutnya">
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Simpan Berita Acara Bimbingan</button>
          </form>
        </section>
      ` : ''}

      <section class="card" data-reveal>
        <div class="card-header">
          <div>
            <h3>Kartu Riwayat Bimbingan Akademik (${filteredSup.length})</h3>
            <div class="card-subtitle">Rekam jejak konsultasi antara mahasiswa peserta KPI dan Dosen Pembimbing Akademik</div>
          </div>
        </div>

        <div class="filter-toolbar">
          <div class="search-box">
            ${ICONS.search}
            <input class="input" id="supSearchInput" type="search" value="${esc(state.supervisionSearch)}" placeholder="Cari topik, mahasiswa, atau pembimbing...">
          </div>
          <div class="sliding-tabs sliding-tabs--pills" data-sliding-tabs>
            <span class="sliding-indicator" aria-hidden="true"></span>
            ${['all', 'daring', 'tatap_muka', 'kunjungan_lokasi'].map((tp) => `
              <button type="button" class="btn btn-sm ${state.supervisionFilter === tp ? 'is-active' : ''}" data-sfilter="${tp}">
                ${tp === 'all' ? 'Semua' : STATUS_LABEL[tp]}
              </button>
            `).join('')}
          </div>
        </div>

        ${filteredSup.length === 0 ? `
          <div class="empty-state">Belum terdapat catatan bimbingan akademik pada kriteria ini.</div>
        ` : filteredSup.map((s) => `
          <article class="list-item">
            <div class="list-head">
              <strong class="list-title">${esc(s.topic)}</strong>
              <span class="pill pill-submitted num">${esc(s.supervision_date)} · ${esc(STATUS_LABEL[s.type] || s.type)}</span>
            </div>
            <div class="list-meta">${esc(s.student_name)} (<span class="num">${esc(s.nim)}</span>) · Pembimbing: ${esc(s.lecturer_name)}</div>
            <div class="list-body"><strong>Hasil Pembahasan:</strong> ${esc(s.result)}</div>
            ${s.recommendation ? `<div class="list-body"><strong>Rekomendasi:</strong> ${esc(s.recommendation)}</div>` : ''}
            ${s.follow_up ? `<div class="list-body"><strong>Tindak Lanjut:</strong> ${esc(s.follow_up)}</div>` : ''}
          </article>
        `).join('')}
      </section>
    `;
  }

  function renderAdmin() {
    const d = state.data;
    const q = state.adminSearch.trim().toLowerCase();

    const filteredRegs = d.registrations.filter((reg) => {
      const stOk = state.adminRegFilter === 'all' || reg.registration_status === state.adminRegFilter;
      if (!stOk) return false;
      if (!q) return true;
      return `${reg.full_name} ${reg.nim} ${reg.email}`.toLowerCase().includes(q);
    });

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Verifikasi Pendaftaran Akun Mahasiswa (${filteredRegs.length})</h3>
            <div class="card-subtitle">Pemeriksaan keabsahan identitas akademik mahasiswa calon peserta KPI</div>
          </div>
        </div>

        <div class="filter-toolbar">
          <div class="search-box">
            ${ICONS.search}
            <input class="input" id="adminSearchInput" type="search" value="${esc(state.adminSearch)}" placeholder="Cari nama pendaftar, NIM, atau email...">
          </div>
          <div class="sliding-tabs sliding-tabs--pills" data-sliding-tabs>
            <span class="sliding-indicator" aria-hidden="true"></span>
            ${['all', 'pending_verification', 'approved', 'returned', 'rejected'].map((st) => `
              <button type="button" class="btn btn-sm ${state.adminRegFilter === st ? 'is-active' : ''}" data-rfilter="${st}">
                ${st === 'all' ? 'Semua' : STATUS_LABEL[st]}
              </button>
            `).join('')}
          </div>
        </div>

        ${filteredRegs.length === 0 ? `
          <div class="empty-state">Tidak ditemukan data pendaftaran pada filter ini.</div>
        ` : filteredRegs.map((reg) => `
          <div class="list-item">
            <div class="list-head">
              <div>
                <strong class="list-title">${esc(reg.full_name)}</strong>
                <span class="list-meta num"> · NIM ${esc(reg.nim)} · ${esc(reg.email)}</span>
              </div>
              <span class="pill pill-${esc(reg.registration_status)}">${esc(STATUS_LABEL[reg.registration_status] || reg.registration_status)}</span>
            </div>
            ${reg.verification_note ? `<div class="list-meta">Catatan Verifikasi: ${esc(reg.verification_note)}</div>` : ''}
            ${reg.registration_status !== 'approved' ? `
              <div class="list-actions">
                <button type="button" class="btn btn-primary btn-sm" data-reg-dec="approved" data-reg-id="${reg.student_id}" data-reg-name="${esc(reg.full_name)}">${ICONS.check} Setujui & Aktifkan</button>
                <button type="button" class="btn btn-amber btn-sm" data-reg-dec="returned" data-reg-id="${reg.student_id}" data-reg-name="${esc(reg.full_name)}">Kembalikan Perbaikan</button>
                <button type="button" class="btn btn-rose btn-sm" data-reg-dec="rejected" data-reg-id="${reg.student_id}" data-reg-name="${esc(reg.full_name)}">Tolak Pengajuan</button>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </section>

      <section class="card" data-reveal>
        <div class="card-header">
          <div>
            <h3>Penetapan Instansi Mitra & Pembimbing</h3>
            <div class="card-subtitle">Pengaturan penempatan lapangan, Dosen Pembimbing Akademik, dan Pembimbing Instansi</div>
          </div>
        </div>

        ${d.placements.length === 0 ? `
          <div class="empty-state">Belum terdapat data penempatan peserta KPI.</div>
        ` : d.placements.map((p) => `
          <form class="list-item placementAssignForm" data-pid="${p.id}">
            <div class="list-head">
              <div>
                <strong class="list-title">${esc(p.student_name)}</strong>
                <span class="list-meta num"> (${esc(p.nim)}) · ${esc(p.period_name)}</span>
              </div>
              <span class="pill pill-${esc(p.status)}">${esc(STATUS_LABEL[p.status] || p.status)}</span>
            </div>
            <div class="grid-4">
              <div class="field field--compact">
                <label>Instansi Penempatan</label>
                <select name="institution_id">
                  ${d.institutions.map((ins) => `<option value="${ins.id}" ${Number(p.assigned_institution_id) === Number(ins.id) ? 'selected' : ''}>${esc(ins.name)}</option>`).join('')}
                </select>
              </div>
              <div class="field field--compact">
                <label>Dosen Pembimbing Akademik</label>
                <select name="lecturer_id">
                  ${d.lecturers.map((l) => `<option value="${l.id}" ${Number(p.academic_supervisor_id) === Number(l.id) ? 'selected' : ''}>${esc(l.full_name)}</option>`).join('')}
                </select>
              </div>
              <div class="field field--compact">
                <label>Pembimbing Instansi Mitra</label>
                <select name="industry_supervisor_id">
                  ${d.industry_supervisors.map((i) => `<option value="${i.id}" ${Number(p.industry_supervisor_id) === Number(i.id) ? 'selected' : ''}>${esc(i.full_name)}</option>`).join('')}
                </select>
              </div>
              <div class="align-end-actions">
                <button class="btn btn-navy btn-sm" type="submit">Simpan Penetapan</button>
                ${p.status !== 'completed' ? `
                  <button class="btn btn-primary btn-sm" type="button" data-complete-pid="${p.id}">Sahkan Selesai KPI</button>
                ` : ''}
              </div>
            </div>
          </form>
        `).join('')}
      </section>
    `;
  }

  function renderModal() {
    const root = document.getElementById('modalRoot');
    if (!root) return;
    if (!state.modal) {
      root.innerHTML = '';
      return;
    }

    const m = state.modal;
    root.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-dialog">
          <div class="modal-head">
            <h3 id="modalTitle">${esc(m.title)}</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="btnModalClose" aria-label="Tutup dialog">${ICONS.close}</button>
          </div>
          <form id="modalForm">
            <div class="modal-body">
              ${m.quote ? `<div class="modal-quote">${esc(m.quote)}</div>` : ''}
              ${m.description ? `<p class="list-meta modal-desc">${esc(m.description)}</p>` : ''}
              ${m.showTextarea ? `
                <div class="field">
                  <label for="modalNoteInput">${esc(m.noteLabel || 'Catatan')}</label>
                  <textarea id="modalNoteInput" name="note" ${m.requireNote ? 'minlength="5" required' : ''} placeholder="${esc(m.placeholder || 'Tuliskan keterangan resmi...')}"></textarea>
                </div>
              ` : ''}
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-ghost" id="btnModalCancel">Batal</button>
              <button type="submit" class="btn ${esc(m.confirmClass || 'btn-primary')}">${esc(m.confirmLabel || 'Konfirmasi')}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    // Remove accidental inline style if any & bind modal events cleanly
    document.getElementById('btnModalClose').onclick = closeModal;
    document.getElementById('btnModalCancel').onclick = closeModal;
    document.getElementById('modalBackdrop').onclick = (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    };
    const noteEl = document.getElementById('modalNoteInput');
    if (noteEl) noteEl.focus();

    document.getElementById('modalForm').onsubmit = async (e) => {
      e.preventDefault();
      const note = noteEl ? noteEl.value.trim() : '';
      if (m.requireNote && note.length < 5) {
        toast('Catatan wajib diisi minimal 5 karakter.');
        return;
      }
      await m.onConfirm(note);
    };
  }

  function render(preserveInputId = null, cursorPos = null) {
    const root = document.getElementById('app');
    if (!state.user || !state.data) {
      root.innerHTML = renderAuth();
      bindAuthEvents();
      renderModal();
      window.SimonMotion?.refresh();
      return;
    }

    const items = navItems();
    const activeItem = items.find((i) => i.id === state.tab) || items[0];
    const identityCode = state.user.profile?.nim || state.user.profile?.nidn || state.user.profile?.position || state.user.email;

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
            <div>
              <strong>SIMON KPI</strong>
              <span>Sistem Informasi · FT UNSULBAR</span>
            </div>
          </div>

          <div class="side-section-label">Menu Ruang Kerja</div>
          <nav class="side-nav" aria-label="Navigasi Utama">
            ${items.map((it) => `
              <button type="button" class="nav-btn ${state.tab === it.id ? 'active' : ''}" data-tab="${it.id}">
                <span class="nav-btn-label">${it.icon} <span>${esc(it.label)}</span></span>
                ${it.badge > 0 ? `<span class="nav-count">${it.badge}</span>` : ''}
              </button>
            `).join('')}
          </nav>

          <div class="side-footer">
            <div class="side-user-box">
              <strong>${esc(state.user.full_name)}</strong>
              <span class="num">${esc(identityCode)}</span>
            </div>
            ${state.deferredPrompt ? `<button type="button" class="btn btn-primary btn-sm" id="btnInstall">${ICONS.download} Pasang Aplikasi</button>` : ''}
            <button type="button" class="nav-btn" id="btnThemeSide">
              <span class="nav-btn-label">${state.theme === 'dark' ? `${ICONS.sun} <span>Tampilan Terang</span>` : `${ICONS.moon} <span>Tampilan Gelap</span>`}</span>
            </button>
            <button type="button" class="nav-btn" id="btnLogoutSide">
              <span class="nav-btn-label">${ICONS.logout} <span>Keluar Sesi</span></span>
            </button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar-title">
              <span class="topbar-breadcrumb">SIMON KPI</span>
              <span class="topbar-sep">/</span>
              <strong class="topbar-current">${esc(activeItem.label)}</strong>
            </div>
            <div class="top-actions">
              <span class="pill ${state.online ? 'pill-verified' : 'pill-draft'}">
                <span class="status-dot ${state.online ? 'status-dot--online' : 'status-dot--offline'}"></span>
                ${state.online ? 'Terhubung' : 'Mode Luring'}
              </span>
              <button type="button" class="btn btn-ghost btn-sm" id="btnRefreshTop" aria-label="Segarkan data">${ICONS.refresh} Segarkan</button>
              <button type="button" class="btn btn-ghost btn-sm" id="btnThemeTop" aria-label="Ubah tema">${state.theme === 'dark' ? ICONS.sun : ICONS.moon}</button>
              <button type="button" class="btn btn-ghost btn-sm" id="btnLogoutTop">${ICONS.logout} Keluar</button>
            </div>
          </header>
          <main class="content">${viewHtml}</main>
        </div>
      </div>

      <nav class="bottom-nav" aria-label="Navigasi Seluler">
        ${items.map((it) => `
          <button type="button" class="${state.tab === it.id ? 'active' : ''}" data-tab="${it.id}">
            ${it.icon}
            <span>${esc(it.label.split(' ')[0])}</span>
          </button>
        `).join('')}
      </nav>
    `;

    bindAppEvents();
    renderModal();
    window.SimonMotion?.refresh();

    if (preserveInputId) {
      const inputEl = document.getElementById(preserveInputId);
      if (inputEl) {
        inputEl.focus();
        if (typeof cursorPos === 'number') {
          try { inputEl.setSelectionRange(cursorPos, cursorPos); } catch {}
        }
      }
    }
  }

  function bindPasswordToggles() {
    document.querySelectorAll('[data-toggle-pwd]').forEach((btn) => {
      btn.onclick = () => {
        const input = document.getElementById(btn.dataset.togglePwd);
        if (!input) return;
        const isPwd = input.type === 'password';
        input.type = isPwd ? 'text' : 'password';
        btn.innerHTML = isPwd ? ICONS.eyeOff : ICONS.eye;
      };
    });
  }

  function bindAuthEvents() {
    const btnAuthTheme = document.getElementById('btnAuthTheme');
    if (btnAuthTheme) btnAuthTheme.onclick = toggleTheme;

    document.querySelectorAll('[data-auth-tab]').forEach((b) => {
      b.onclick = () => {
        state.authTab = b.dataset.authTab;
        render();
      };
    });

    bindPasswordToggles();

    const regPwd = document.getElementById('regPassword');
    if (regPwd) {
      regPwd.oninput = () => {
        const val = regPwd.value;
        const rules = {
          len: val.length >= 8,
          alpha: /[A-Za-z]/.test(val),
          num: /[0-9]/.test(val),
        };
        Object.entries(rules).forEach(([key, ok]) => {
          const el = document.querySelector(`[data-rule="${key}"]`);
          if (!el) return;
          el.classList.toggle('is-met', ok);
          const label = key === 'len' ? 'Min. 8 karakter' : (key === 'alpha' ? 'Mengandung huruf' : 'Mengandung angka');
          el.innerHTML = `${ok ? ICONS.check : ICONS.clock} ${label}`;
        });
      };
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btnLoginSubmit');
        const fd = Object.fromEntries(new FormData(loginForm));
        if (btn) btn.disabled = true;
        try {
          const res = await api('login', 'POST', fd);
          state.csrf = res.csrf_token;
          state.data = res.data;
          state.user = res.data.user;
          state.tab = 'dashboard';
          toast(`Selamat datang, ${state.user.full_name}.`);
          render();
        } catch (err) {
          toast(err.message);
          if (btn) btn.disabled = false;
        }
      };
    }

    const regForm = document.getElementById('registerForm');
    if (regForm) {
      regForm.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btnRegSubmit');
        const fd = Object.fromEntries(new FormData(regForm));
        if (btn) btn.disabled = true;
        try {
          const res = await api('register', 'POST', fd);
          toast(res.message);
          state.authTab = 'login';
          render();
        } catch (err) {
          toast(err.message);
          if (btn) btn.disabled = false;
        }
      };
    }
  }

  function bindSearchInput(id, stateKey) {
    const el = document.getElementById(id);
    if (!el) return;
    el.oninput = () => {
      state[stateKey] = el.value;
      render(id, el.selectionStart);
    };
  }

  function bindAppEvents() {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab;
        render();
        window.scrollTo(0, 0);
      };
    });

    const placementSelector = document.getElementById('placementSelector');
    if (placementSelector) {
      placementSelector.onchange = () => {
        state.selectedPlacementId = Number(placementSelector.value);
        render();
      };
    }

    document.querySelectorAll('[data-jfilter]').forEach((b) => {
      b.onclick = () => { state.journalFilter = b.dataset.jfilter; render(); };
    });
    document.querySelectorAll('[data-afilter]').forEach((b) => {
      b.onclick = () => { state.attendanceFilter = b.dataset.afilter; render(); };
    });
    document.querySelectorAll('[data-sfilter]').forEach((b) => {
      b.onclick = () => { state.supervisionFilter = b.dataset.sfilter; render(); };
    });
    document.querySelectorAll('[data-rfilter]').forEach((b) => {
      b.onclick = () => { state.adminRegFilter = b.dataset.rfilter; render(); };
    });

    bindSearchInput('journalSearchInput', 'journalSearch');
    bindSearchInput('attSearchInput', 'attendanceSearch');
    bindSearchInput('supSearchInput', 'supervisionSearch');
    bindSearchInput('adminSearchInput', 'adminSearch');

    ['btnThemeSide', 'btnThemeTop'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = toggleTheme;
    });

    const btnRefresh = document.getElementById('btnRefreshTop');
    if (btnRefresh) btnRefresh.onclick = () => refreshWorkspace(false);

    ['btnLogoutSide', 'btnLogoutTop'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.onclick = async () => {
          try {
            const res = await api('logout', 'POST');
            if (res.csrf_token) state.csrf = res.csrf_token;
          } catch {}
          localStorage.removeItem(OFFLINE_KEY);
          state.user = null;
          state.data = null;
          state.editingJournalDate = '';
          state.editingJournalSummary = '';
          toast('Sesi Anda telah diakhiri dengan aman.');
          render();
        };
      }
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

    const jSummary = document.getElementById('jSummary');
    const jCounter = document.getElementById('journalCharCount');
    if (jSummary && jCounter) {
      jSummary.oninput = () => {
        jCounter.textContent = `${jSummary.value.length} / 4000 karakter`;
      };
    }

    const btnCancelEdit = document.getElementById('btnCancelEditJournal');
    if (btnCancelEdit) {
      btnCancelEdit.onclick = () => {
        state.editingJournalDate = '';
        state.editingJournalSummary = '';
        render();
      };
    }

    document.querySelectorAll('[data-edit-journal]').forEach((btn) => {
      btn.onclick = () => {
        const entry = state.data.journals.find((j) => Number(j.id) === Number(btn.dataset.editJournal));
        if (!entry) return;
        state.editingJournalDate = entry.journal_date;
        state.editingJournalSummary = entry.activity_summary;
        render();
        const card = document.getElementById('journalEditorCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const textarea = document.getElementById('jSummary');
        if (textarea) textarea.focus();
      };
    });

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
          state.editingJournalDate = '';
          state.editingJournalSummary = '';
          toast('Disimpan pada antrean perangkat luring untuk sinkronisasi otomatis.');
          jForm.reset();
          render();
          return;
        }
        try {
          const res = await api('journal.save', 'POST', fd);
          state.data = res.data;
          state.editingJournalDate = '';
          state.editingJournalSummary = '';
          toast(mode === 'submit' ? 'Jurnal harian berhasil dikirim ke Dosen Pembimbing.' : 'Draf jurnal harian berhasil disimpan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    document.querySelectorAll('[data-verify-journal]').forEach((b) => {
      b.onclick = async () => {
        try {
          const res = await api('journal.review', 'POST', {
            journal_id: b.dataset.verifyJournal,
            decision: 'verified',
            revision_note: '',
          });
          state.data = res.data;
          toast('Entri jurnal telah diverifikasi dan disahkan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    });

    document.querySelectorAll('[data-revise-journal]').forEach((b) => {
      b.onclick = () => {
        const entry = state.data.journals.find((j) => Number(j.id) === Number(b.dataset.reviseJournal));
        openModal({
          title: 'Permintaan Perbaikan Jurnal Harian',
          quote: entry ? `${entry.student_name} (${entry.journal_date}): "${entry.activity_summary}"` : '',
          showTextarea: true,
          requireNote: true,
          noteLabel: 'Catatan Arahan Perbaikan (Wajib)',
          placeholder: 'Jelaskan bagian laporan kegiatan yang perlu dilengkapi atau diperjelas oleh mahasiswa...',
          confirmLabel: 'Kembalikan untuk Diperbaiki',
          confirmClass: 'btn-amber',
          onConfirm: async (note) => {
            try {
              const res = await api('journal.review', 'POST', {
                journal_id: b.dataset.reviseJournal,
                decision: 'revision_required',
                revision_note: note,
              });
              state.data = res.data;
              closeModal();
              toast('Jurnal dikembalikan untuk perbaikan dan pemberitahuan telah tercatat.');
              render();
            } catch (err) {
              toast(err.message);
            }
          },
        });
      };
    });

    const btnGps = document.getElementById('btnGps');
    if (btnGps) {
      btnGps.onclick = () => {
        if (!navigator.geolocation) {
          toast('Peramban tidak mendukung layanan geolokasi.');
          return;
        }
        btnGps.disabled = true;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            document.getElementById('gpsLat').value = pos.coords.latitude.toFixed(6);
            document.getElementById('gpsLng').value = pos.coords.longitude.toFixed(6);
            btnGps.disabled = false;
            toast('Titik koordinat lokasi berhasil dimuat.');
          },
          () => {
            btnGps.disabled = false;
            toast('Tidak dapat memperoleh titik koordinat lokasi.');
          },
          { timeout: 8000 }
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
          toast('Data presensi harian berhasil disimpan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    const monForm = document.getElementById('monitoringForm');
    if (monForm) {
      monForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await api('monitoring.save', 'POST', Object.fromEntries(new FormData(monForm)));
          state.data = res.data;
          toast('Catatan monitoring dan evaluasi instansi berhasil disimpan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    const supForm = document.getElementById('supervisionForm');
    if (supForm) {
      supForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await api('supervision.save', 'POST', Object.fromEntries(new FormData(supForm)));
          state.data = res.data;
          toast('Berita acara bimbingan akademik berhasil disimpan.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    }

    document.querySelectorAll('[data-reg-dec]').forEach((b) => {
      b.onclick = () => {
        const dec = b.dataset.regDec;
        const name = b.dataset.regName || 'Mahasiswa';
        const isApprove = dec === 'approved';
        openModal({
          title: `Konfirmasi Verifikasi Pendaftaran (${STATUS_LABEL[dec]})`,
          description: isApprove
            ? `Anda akan menyetujui dan mengaktifkan akses akun peserta KPI untuk ${name}.`
            : `Berikan keterangan resmi alasan pengembalian atau penolakan pendaftaran untuk ${name}.`,
          showTextarea: true,
          requireNote: !isApprove,
          noteLabel: isApprove ? 'Catatan Verifikasi (Opsional)' : 'Alasan Pengembalian / Penolakan (Wajib)',
          placeholder: isApprove ? 'Data akademik sesuai KRS dan disetujui.' : 'Contoh: Format NIM belum sesuai dengan pangkalan data akademik...',
          confirmLabel: isApprove ? 'Setujui & Aktifkan Akun' : STATUS_LABEL[dec],
          confirmClass: isApprove ? 'btn-primary' : (dec === 'returned' ? 'btn-amber' : 'btn-rose'),
          onConfirm: async (note) => {
            try {
              const res = await api('admin.verify_registration', 'POST', {
                student_id: b.dataset.regId,
                decision: dec,
                note: note || (isApprove ? 'Data terverifikasi dan disetujui Program Studi.' : ''),
              });
              state.data = res.data;
              closeModal();
              toast(`Status pendaftaran diperbarui menjadi ${STATUS_LABEL[dec]}.`);
              render();
            } catch (err) {
              toast(err.message);
            }
          },
        });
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
          toast('Penetapan instansi dan pembimbing berhasil diperbarui.');
          render();
        } catch (err) {
          toast(err.message);
        }
      };
    });

    document.querySelectorAll('[data-complete-pid]').forEach((b) => {
      b.onclick = () => {
        const pl = state.data.placements.find((x) => Number(x.id) === Number(b.dataset.completePid));
        openModal({
          title: 'Pengesahan Penyelesaian KPI Mahasiswa',
          description: pl
            ? `Tetapkan status pelaksanaan KPI milik ${pl.student_name} (${pl.nim}) menjadi Selesai KPI dan arsipkan penempatan ini?`
            : 'Tetapkan status penempatan ini menjadi Selesai KPI?',
          showTextarea: false,
          confirmLabel: 'Sahkan Selesai KPI',
          confirmClass: 'btn-primary',
          onConfirm: async () => {
            try {
              const res = await api('admin.complete_placement', 'POST', { placement_id: b.dataset.completePid });
              state.data = res.data;
              closeModal();
              toast('Pelaksanaan KPI mahasiswa resmi disahkan selesai.');
              render();
            } catch (err) {
              toast(err.message);
            }
          },
        });
      };
    });
  }

  init();
})();
