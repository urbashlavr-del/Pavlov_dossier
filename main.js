import { createClient } from '@supabase/supabase-js';
import './style.css';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const app = document.querySelector('#app');
const isReviewPage = location.pathname.replace(/\/+$/, '') === '/review';

function header() {
  return `<header class="topbar"><a class="brand" href="/">P<span>.</span></a><span class="top-label">PERSONAL DOSSIER <i></i></span><a class="tg-small" href="https://t.me/pavlovdol" target="_blank" rel="noreferrer">TELEGRAM ↗</a></header>`;
}
function footer() {
  return `<footer><span>PAVLOV / PERSONAL DOSSIER</span><span>Цифровые активы связаны с риском. Всегда проверяйте условия сделки.</span></footer>`;
}
function renderHome() {
  app.innerHTML = `${header()}
  <main class="wrap">
    <section class="hero">
      <div class="eyebrow"><span class="live-dot"></span> PERSONAL PROFILE <span class="eyebrow-line"></span> 2026</div>
      <div class="hero-grid">
        <div>
          <p class="overline">PRIVATE CLIENT PROFILE</p>
          <h1>PAV<span>LOV</span><b>.</b></h1>
          <p class="hero-copy">NFT-сделки. Сопровождение. Прямой контакт.</p>
          <div class="handle">@pavlovdol</div>
          <a class="button button-gold" href="https://t.me/pavlovdol" target="_blank" rel="noreferrer">Написать в Telegram <span>↗</span></a>
        </div>
        <div class="profile-card">
          <div class="card-top"><span>PROFILE / 001</span><span>RU</span></div>
          <div class="avatar">P<span>.</span></div>
          <div class="profile-name">PAVLOV</div>
          <div class="profile-role">INDEPENDENT NFT DEALS</div>
          <div class="profile-rule"></div>
          <div class="profile-meta"><span>CONTACT</span><strong>@pavlovdol</strong></div>
          <div class="profile-meta"><span>FOCUS</span><strong>Digital assets</strong></div>
          <div class="profile-meta"><span>STATUS</span><strong class="status"><i></i> OPEN TO CONTACT</strong></div>
          <div class="card-watermark">P</div>
        </div>
      </div>
      <div class="hero-bottom"><span>01 — ABOUT & SERVICES</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section class="about section">
      <div class="section-index">01 / ABOUT</div>
      <div class="section-content">
        <p class="eyebrow muted">КРАТКО ОБО МНЕ</p>
        <h2>Деловой подход.<br><em>Прямое общение.</em></h2>
        <p class="body-copy">Здесь собрана основная информация о моей работе и доступных услугах. По вопросам сделок, условий и наличия NFT — пишите напрямую в Telegram.</p>
      </div>
    </section>

    <section class="services section">
      <div class="section-index">02 / SERVICES</div>
      <div class="section-content">
        <p class="eyebrow muted">ЧЕМ МОГУ ПОМОЧЬ</p>
        <h2>Услуги<span class="gold">.</span></h2>
        <div class="service-list">
          <article class="service">
            <div class="service-no">01</div><div><h3>Гарант сделки</h3><p>Сопровождение сделки между сторонами. Комиссия — <strong>2%</strong> от согласованной суммы. Роли, порядок передачи и ответственность сторон фиксируются до начала сделки.</p></div><div class="service-arrow">↗</div>
          </article>
          <article class="service">
            <div class="service-no">02</div><div><h3>Скупка NFT</h3><p>Рассматриваю предложения по покупке NFT. Условия и способ передачи обсуждаются индивидуально до подтверждения сделки.</p></div><div class="service-arrow">↗</div>
          </article>
          <article class="service">
            <div class="service-no">03</div><div><h3>Продажа NFT</h3><p>Продажа NFT по предварительно согласованным условиям. До оплаты стороны подтверждают конкретный актив, цену, сеть и порядок передачи.</p></div><div class="service-arrow">↗</div>
          </article>
        </div>
        <p class="notice"><span>!</span> Переводы и операции с NFT могут быть необратимыми. Проверяйте адреса, актив и условия до подтверждения любой транзакции.</p>
      </div>
    </section>

    <section class="reviews section" id="reviews">
      <div class="section-index">03 / REVIEWS</div>
      <div class="section-content">
        <div class="reviews-head"><div><p class="eyebrow muted">ОПЫТ КЛИЕНТОВ</p><h2>Отзывы<span class="gold">.</span></h2></div><span class="review-count" id="review-count">0 ОТЗЫВОВ</span></div>
        <div id="reviews-list" class="reviews-list"><div class="empty-state">Отзывы появятся здесь после проверки и публикации.</div></div>
        <a class="text-link" href="/review">Есть персональная ссылка для отзыва? Оставить отзыв <span>↗</span></a>
      </div>
    </section>
    <section class="contact">
      <p class="eyebrow">04 / CONTACT</p><h2>Обсудим<br><em>сделку?</em></h2>
      <a class="button button-gold" href="https://t.me/pavlovdol" target="_blank" rel="noreferrer">Написать @pavlovdol <span>↗</span></a>
    </section>
  </main>${footer()}`;
  loadReviews();
}
async function loadReviews() {
  const list = document.querySelector('#reviews-list');
  const count = document.querySelector('#review-count');
  if (!supabase) {
    list.innerHTML = '<div class="empty-state">Отзывы подключатся после настройки базы данных.</div>';
    return;
  }
  const { data, error } = await supabase.from('reviews').select('display_name,rating,body,created_at').eq('status','published').order('created_at',{ascending:false}).limit(30);
  if (error) { list.innerHTML = '<div class="empty-state">Не удалось загрузить отзывы. Попробуйте позже.</div>'; return; }
  count.textContent = `${data.length} ОТЗЫВОВ`;
  if (!data.length) { list.innerHTML = '<div class="empty-state">Пока опубликованных отзывов нет.</div>'; return; }
  list.innerHTML = data.map(r => `<article class="review-card"><div class="review-card-top"><strong>${escapeHtml(r.display_name)}</strong><span>${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p>${escapeHtml(r.body)}</p><small>${new Date(r.created_at).toLocaleDateString('ru-RU')}</small></article>`).join('');
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function renderReview() {
  app.innerHTML = `${header()}<main class="review-page"><a class="back-link" href="/">← Вернуться в досье</a><p class="eyebrow muted">CLIENT FEEDBACK / PRIVATE LINK</p><h1 class="review-title">Ваш <em>отзыв.</em></h1><p class="body-copy">Форма доступна по персональной ссылке-приглашению. После отправки отзыв попадёт на проверку и появится в досье только после публикации.</p>
    <form id="review-form" class="review-form">
      <label>Ваше имя или ник<input name="name" maxlength="40" required placeholder="Как к вам обращаться?"></label>
      <label>Оценка<select name="rating" required><option value="5">5 — Отлично</option><option value="4">4 — Хорошо</option><option value="3">3 — Нормально</option><option value="2">2 — Не очень</option><option value="1">1 — Плохо</option></select></label>
      <label>Отзыв<textarea name="body" minlength="10" maxlength="1000" required placeholder="Расскажите о вашем опыте сотрудничества..."></textarea></label>
      <input type="hidden" name="token" id="invite-token">
      <button class="button button-gold submit-button" type="submit">Отправить отзыв <span>↗</span></button>
      <p class="form-message" id="form-message">Не публикуйте личные данные, пароли или seed-фразы.</p>
    </form>
  </main>${footer()}`;
  const token = new URLSearchParams(location.search).get('token') || '';
  document.querySelector('#invite-token').value = token;
  const form = document.querySelector('#review-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = document.querySelector('#form-message');
    if (!supabase) { msg.textContent = 'Форма ещё не подключена к базе данных.'; return; }
    if (!token) { msg.textContent = 'В ссылке отсутствует персональное приглашение. Попросите новую ссылку у владельца.'; return; }
    const fd = new FormData(form);
    const { error } = await supabase.rpc('submit_client_review', {
      invite_token: token,
      reviewer_name: fd.get('name').trim(),
      review_rating: Number(fd.get('rating')),
      review_body: fd.get('body').trim()
    });
    if (error) { msg.textContent = error.message.includes('INVITE') ? 'Ссылка недействительна или уже использована. Запросите новое приглашение.' : 'Не удалось отправить отзыв. Проверьте данные и попробуйте ещё раз.'; return; }
    form.reset();
    msg.textContent = 'Спасибо! Отзыв отправлен на проверку. После публикации он появится в досье.';
  });
}
if (isReviewPage) renderReview(); else renderHome();
