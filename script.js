let currentGuestKey = null;
let firestore = null;
const $ = id => document.getElementById(id);
const cfg = window.SITE_CONFIG || {};
const guests = window.GUESTS || {};

function normalizeName(value) {
  return value.trim().toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
    .replace(/\s+/g, " ");
}
function showError(message) { $("loginError").textContent = message; }

function openInvitation() {
  const key = normalizeName($("guestName").value);
  if (!key) { showError("Bạn hãy nhập tên trước nhé!"); return; }
  const guest = guests[key];
  if (!guest) { showError("Không tìm thấy tên trong danh sách khách mời."); return; }
  currentGuestKey = key;
  $("recipientName").textContent = guest.name;
  $("recipientClass").textContent = guest.className || "";
  $("inviteSubtitle").textContent = guest.subtitle || "Buổi chụp ảnh kỷ yếu";
  $("heroPhoto").src = guest.image || "images/default.jpg";
  $("heroPhoto").alt = "Ảnh của " + guest.name;
  $("letterMessage").textContent = guest.message || "";
  $("personalNote").textContent = guest.personalNote || "";
  $("signature").textContent = guest.signature || "Thân mến";
  $("eventDateText").textContent = cfg.eventDateText || "Sẽ cập nhật";
  $("eventPlaceText").textContent = cfg.eventPlace || "Sẽ cập nhật";
  $("rsvpName").textContent = "Khách mời: " + guest.name;
  $("messageName").textContent = "Gửi lời nhắn với tên " + guest.name;
  $("mapAddress").textContent = cfg.mapQuery || cfg.eventPlace || "";
  const q = encodeURIComponent(cfg.mapQuery || cfg.eventPlace || "Việt Nam");
  $("mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("mapFrame").src = "https://www.google.com/maps?q=" + q + "&output=embed";
  renderGallery(guest.gallery || [{src:guest.image,caption:"Kỷ niệm"}]);
  $("welcome").classList.remove("active");
  $("invitation").classList.add("active");
  $("invitation").scrollIntoView({behavior:"smooth"});
  startCountdown();
  loadMessages();
}
function renderGallery(items) {
  const grid = $("galleryGrid");
  grid.replaceChildren();
  items.forEach(item => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = item.src; img.alt = item.caption || "Ảnh kỷ niệm"; img.loading = "lazy";
    img.addEventListener("click", () => {
      $("lightboxImage").src = item.src; $("lightbox").classList.add("show");
    });
    const caption = document.createElement("figcaption");
    caption.textContent = item.caption || "";
    figure.append(img, caption); grid.append(figure);
  });
}
let countdownTimer;
function startCountdown() {
  clearInterval(countdownTimer);
  const target = new Date(cfg.eventDate || "2027-05-15T08:00:00+07:00").getTime();
  function update() {
    let diff = target - Date.now();
    if (!Number.isFinite(target)) diff = 0;
    if (diff <= 0) { $("countdownCaption").textContent = "Ngày đặc biệt đã đến. Chúc chúng ta có thật nhiều kỷ niệm!"; diff = 0; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff % 86400000 / 3600000);
    const m = Math.floor(diff % 3600000 / 60000);
    const s = Math.floor(diff % 60000 / 1000);
    $("days").textContent = String(d).padStart(2,"0");
    $("hours").textContent = String(h).padStart(2,"0");
    $("minutes").textContent = String(m).padStart(2,"0");
    $("seconds").textContent = String(s).padStart(2,"0");
  }
  update(); countdownTimer = setInterval(update,1000);
}
function goBack() {
  $("invitation").classList.remove("active");
  $("welcome").classList.add("active");
  $("guestName").value = ""; showError("");
  currentGuestKey = null; clearInterval(countdownTimer);
  window.scrollTo({top:0,behavior:"smooth"});
}
function setupFirebase() {
  if (!cfg.firebaseConfig || !window.firebase) return;
  try {
    firebase.initializeApp(cfg.firebaseConfig);
    firestore = firebase.firestore();
  } catch (e) { console.warn("Firebase chưa được cấu hình:", e); }
}
async function saveRecord(collection, data, statusElement) {
  if (!firestore) {
    statusElement.textContent = "Chưa kết nối Firebase: dữ liệu chưa được gửi/lưu trực tuyến. Hãy cấu hình config.js.";
    statusElement.style.color = "#a36c48";
    return false;
  }
  try {
    await firestore.collection(collection).add({
      ...data, guestKey: currentGuestKey,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    statusElement.textContent = "Đã gửi thành công. Cảm ơn bạn!";
    statusElement.style.color = "#65836a";
    return true;
  } catch (e) {
    console.error(e);
    statusElement.textContent = "Chưa gửi được. Kiểm tra cấu hình và quyền Firestore nhé.";
    statusElement.style.color = "#b85d68";
    return false;
  }
}
async function loadMessages() {
  const box = $("messages"); box.replaceChildren();
  if (!firestore) {
    const note = document.createElement("p");
    note.className = "muted";
    note.textContent = "Lời chúc sẽ hiển thị tại đây sau khi kết nối Firebase.";
    box.append(note); return;
  }
  try {
    const snap = await firestore.collection("guestbook").orderBy("createdAt","desc").limit(30).get();
    snap.forEach(doc => {
      const data = doc.data();
      const item = document.createElement("div"); item.className = "message-item";
      const name = document.createElement("strong"); name.textContent = data.guestName || "Một người bạn";
      const message = document.createElement("p"); message.textContent = data.message || "";
      item.append(name,message); box.append(item);
    });
  } catch (e) { console.warn(e); }
}
$("openBtn").addEventListener("click",openInvitation);
$("guestName").addEventListener("keydown",e=>{if(e.key==="Enter")openInvitation();});
$("backBtn").addEventListener("click",goBack);
document.querySelectorAll("[data-scroll]").forEach(btn=>btn.addEventListener("click",()=>$(btn.dataset.scroll).scrollIntoView({behavior:"smooth"})));
$("closeLightbox").addEventListener("click",()=>$("lightbox").classList.remove("show"));
$("lightbox").addEventListener("click",e=>{if(e.target===$("lightbox"))$("lightbox").classList.remove("show");});
$("rsvpForm").addEventListener("submit",async e=>{
  e.preventDefault(); if(!currentGuestKey)return;
  const guest=guests[currentGuestKey];
  const attendance=new FormData(e.currentTarget).get("attendance");
  await saveRecord("rsvps",{guestName:guest.name,attendance},$("rsvpStatus"));
});
$("messageForm").addEventListener("submit",async e=>{
  e.preventDefault(); if(!currentGuestKey)return;
  const guest=guests[currentGuestKey], message=$("guestMessage").value.trim();
  if(!message)return;
  const ok=await saveRecord("guestbook",{guestName:guest.name,message},$("messageStatus"));
  if(ok){$("guestMessage").value="";loadMessages();}
});
const audio=$("backgroundMusic");
$("musicToggle").addEventListener("click",async()=>{
  try {
    if(audio.paused){await audio.play();$("musicToggle").textContent="♫ Nhạc: Bật";}
    else{audio.pause();$("musicToggle").textContent="♫ Nhạc: Tắt";}
  } catch(e) {$("musicToggle").textContent="Thêm file nhạc";}
});
setupFirebase();
