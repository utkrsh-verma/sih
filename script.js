// script.js
// Data structure for monasteries
const monasteries = [
  // Example data, you can expand
  {name:"Dali Gompa",location:"India",sect:"Buddhist",year:1874,
    history:"A serene monastery atop Darjeeling.", artifacts:["Stone Buddha"], events:["Losar Festival"]},
  {name:"Thrangu Tashi",location:"Nepal",sect:"Buddhist",year:1610,
    history:"An ancient monastic university.", artifacts:["Thangka Paintings"], events:["Tashi Festival"]},
  {name:"Christian Abbey",location:"India",sect:"Christian",year:1782,
    history:"Historic Christian abbey amidst hills.", artifacts:["Stained Glass"], events:["Easter Mass"]},
];

// Demo events
const events = [
  {name:"Losar Festival", date:"2025-02-19"},
  {name:"Tashi Festival", date:"2025-06-12"}
];

// Demo gallery
const archives = [
  "mural1.jpg","manuscript1.jpg","artifact1.jpg"
];

// On load: show monastery grid
window.onload = function() {
  renderMonasteries(monasteries);
  renderEvents(events);
  renderGallery(archives);
  checkOffline();
  renderBadges();
}

// Render monastery database grid
function renderMonasteries(data) {
  const grid = document.getElementById('monasteryGrid');
  grid.innerHTML = '';
  data.forEach((m,i) => {
    let div = document.createElement('div');
    div.className = 'monastery-card';
    div.innerHTML = `
      <h3>${m.name}</h3>
      <p>${m.location}</p>
      <p>${m.sect}</p>
      <small>Founded: ${m.year}</small>
    `;
    div.onclick = () => showDetails(m);
    grid.appendChild(div);
  });
}

// Filter and search
function searchMonasteries() {
  let keyword = document.getElementById('search').value.toLowerCase();
  let sect = document.getElementById('searchSect').value;
  let filtered = monasteries.filter(m =>
    (m.name.toLowerCase().includes(keyword) || m.location.toLowerCase().includes(keyword) || m.sect.toLowerCase().includes(keyword)) &&
    (sect=="" || m.sect==sect)
  );
  renderMonasteries(filtered);
}

document.getElementById('filterLocation').onchange = function() {
  let loc = this.value;
  renderMonasteries(loc ? monasteries.filter(m=>m.location==loc):monasteries);
};

// Sort monasteries
function sortMonasteries(key) {
  let sorted = [...monasteries].sort((a,b)=>a[key]-b[key]);
  renderMonasteries(sorted);
}

// Show details modal
function showDetails(m) {
  document.getElementById('detailModal').style.display = 'flex';
  document.getElementById('modalBody').innerHTML = `
    <h3>${m.name}</h3>
    <p>${m.location} (${m.sect})</p>
    <small>Founded: ${m.year}</small>
    <h4>History</h4>
    <p>${m.history}</p>
    <h4>Artifacts</h4>
    <ul>${m.artifacts.map(a=>`<li>${a}</li>`).join('')}</ul>
    <h4>Events</h4>
    <ul>${m.events.map(a=>`<li>${a}</li>`).join('')}</ul>
  `;
}
function closeModal() { document.getElementById('detailModal').style.display='none'; }

// Render Virtual Tours (basic placeholder, 360° can use a 360 image plugin later)
function toggleFullscreen() {
  let img = document.getElementById('tourImg');
  if(!document.fullscreenElement) img.requestFullscreen();
  else document.exitFullscreen();
}

// Demo map rendering (geo-cards for now)
function planRoute() {
  alert("Route planning is a demo placeholder. Advanced features can be added later.");
}
// Demo: Show pins for monasteries (replace with real geo-map integration if desired)
document.getElementById('monasteryMap').innerHTML = monasteries.map(m=>`
  <div style="margin:10px; display:inline-block; background:#fffefa; padding:8px; border-radius:12px; box-shadow:1px 2px #d9c2a8;">
    <strong>${m.name}</strong><br/><small>${m.location}</small>
  </div>
`).join('');

// Render events
function renderEvents(events) {
  document.getElementById('eventList').innerHTML = events.map(ev=>`<li>${ev.name} (${ev.date})</li>`).join('');
  document.getElementById('calendarView').innerHTML = '<em>Calendar view feature coming soon</em>';
}

// Audio guide language switching
function switchLanguage(lang) {
  let src = lang==="hi"?"guide_hi.mp3":"guide_en.mp3";
  document.getElementById('guideAudio').src = src;
  document.getElementById('guideAudio').play();
}

// Archives media gallery
function renderGallery(arr) {
  document.getElementById('gallery').innerHTML = arr.map(file=>`<img src="${file}" alt="Heritage">`).join('');
}

// Offline detection
function checkOffline() {
  function updateOffline() {
    let banner = document.getElementById('offlineBanner');
    if(!navigator.onLine) { banner.style.display="block"; }
    else { banner.style.display="none"; }
  }
  window.addEventListener('online',updateOffline);
  window.addEventListener('offline',updateOffline);
  updateOffline();
}

// Gamification badges/points demo
function renderBadges() {
  let badges = ['Pilgrim','Explorer','Donor'];
  document.getElementById('badges').innerHTML = badges.map(b=>
    `<span class="badge">${b}</span>`).join('');
}

// Donation placeholder
function donate() { alert('Donation platform coming soon!'); }

// UGC (photos/review) demo
function submitUGC() {
  let file = document.getElementById('userPhoto').files;
  let review = document.getElementById('userReview').value;
  if(file) {
    let reader = new FileReader();
    reader.onload = function(e) {
      let img = `<img src="${e.target.result}" alt="User Photo" />`;
      document.getElementById('ugcGallery').innerHTML += img + '<br/>' + review;
    }; reader.readAsDataURL(file);
  } else if(review) {
    document.getElementById('ugcGallery').innerHTML += "<div>"+review+"</div>";
  }
  document.getElementById('userReview').value = "";
}
