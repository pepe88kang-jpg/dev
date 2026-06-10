const SUPABASE_URL = 'https://REPLACE_WITH_YOUR_SUPABASE_URL.supabase.co';
const SUPABASE_ANON_KEY = 'REPLACE_WITH_YOUR_SUPABASE_ANON_KEY';

const isAdminPage = Boolean(document.getElementById('adminList'));
const whatsappButton = document.getElementById('whatsappButton');
const rsvpForm = document.getElementById('rsvpForm');
const rsvpNotice = document.getElementById('rsvpNotice');
const adminAddForm = document.getElementById('adminAddForm');
const adminList = document.getElementById('adminList');

function createWhatsappLink(phone, text) {
  const normalized = phone.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(text);
  return `https://wa.me/${normalized}?text=${message}`;
}

function getInviteText() {
  return `Halo, kami mengundang Anda untuk hadir di acara pernikahan Ega & Nia pada 20 Juni 2026. Mohon konfirmasi kehadiran Anda. Terima kasih.`;
}

function setWhatsappButton() {
  if (!whatsappButton) return;
  whatsappButton.href = createWhatsappLink('62812xxxxxxx', getInviteText());
}

async function loadSupabase() {
  if (!window.supabase) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/supabase.min.js';
    script.onload = initializeApp;
    document.head.appendChild(script);
  } else {
    initializeApp();
  }
}

function initializeApp() {
  window.supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  if (isAdminPage) {
    loadAdminData();
  }
}

async function submitRsvp(event) {
  event.preventDefault();
  if (!window.supabase) {
    rsvpNotice.textContent = 'Supabase tidak tersedia, silakan periksa konfigurasi.';
    return;
  }

  const name = document.getElementById('guestName').value.trim();
  const phone = document.getElementById('guestPhone').value.trim();
  const status = document.getElementById('guestStatus').value;
  const message = document.getElementById('guestMessage').value.trim();

  const { error } = await supabase.from('rsvp').insert([{ name, phone, status, message }]);

  if (error) {
    rsvpNotice.textContent = `Gagal menyimpan data: ${error.message}`;
    return;
  }

  rsvpNotice.textContent = 'Terima kasih! Konfirmasi Anda sudah tersimpan.';
  rsvpForm.reset();
}

async function loadAdminData() {
  if (!adminList) return;
  if (!window.supabase) {
    adminList.textContent = 'Supabase tidak tersedia, periksa konfigurasi.';
    return;
  }

  const { data, error } = await supabase.from('rsvp').select('*').order('created_at', { ascending: false });
  if (error) {
    adminList.textContent = `Gagal memuat data: ${error.message}`;
    return;
  }

  if (!data || data.length === 0) {
    adminList.innerHTML = '<p>Belum ada konfirmasi kehadiran.</p>';
    return;
  }

  adminList.innerHTML = data
    .map((item) => {
      const message = item.message ? `<p><strong>Pesan:</strong> ${item.message}</p>` : '';
      const whatsapp = item.phone
        ? `<a class="button" href="${createWhatsappLink(item.phone, `Halo ${item.name}, terima kasih telah mengonfirmasi.`)}" target="_blank">Kirim WA</a>`
        : '';
      return `<div class="admin-item"><h3>${item.name}</h3><p><strong>WA:</strong> ${item.phone || '-'} | <strong>Status:</strong> ${item.status}</p>${message}${whatsapp}</div>`;
    })
    .join('');
}

async function addAdminGuest(event) {
  event.preventDefault();
  if (!window.supabase) {
    alert('Supabase tidak tersedia');
    return;
  }

  const name = document.getElementById('adminGuestName').value.trim();
  const phone = document.getElementById('adminGuestPhone').value.trim();
  const status = document.getElementById('adminGuestStatus').value;

  const { error } = await supabase.from('rsvp').insert([{ name, phone, status, message: 'Ditambahkan oleh admin' }]);

  if (error) {
    alert(`Gagal menyimpan: ${error.message}`);
    return;
  }

  document.getElementById('adminGuestName').value = '';
  document.getElementById('adminGuestPhone').value = '';
  document.getElementById('adminGuestStatus').value = 'Hadir';
  loadAdminData();
}

setWhatsappButton();

if (rsvpForm) {
  rsvpForm.addEventListener('submit', submitRsvp);
}

if (adminAddForm) {
  adminAddForm.addEventListener('submit', addAdminGuest);
}

loadSupabase();
