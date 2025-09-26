// script.js - Frontend for Strapi Backend
// This script connects to your local Strapi backend at http://localhost:1337

// API helper functions using CONFIG
const api = (endpoint) => CONFIG.getApiUrl(endpoint);
const getMediaUrl = (path) => CONFIG.getMediaUrl(path);

// Generic API request function
async function apiRequest(endpoint, options = {}) {
  const url = api(endpoint);
  const config = {
    method: 'GET',
    headers: CONFIG.getHeaders(),
    ...options
  };
  
  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data?.error?.message || `HTTP ${response.status}: ${response.statusText}`);
    }
    
    return data;
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}

// Example function to get articles (if you have articles in Strapi)
async function loadArticles() {
  try {
    const data = await apiRequest(`${CONFIG.API.ARTICLES || '/api/articles'}?populate=*&sort[0]=createdAt:desc`);
    return data.data || [];
  } catch (error) {
    console.error('Failed to load articles:', error);
    return [];
  }
}

// Example function to create a new article
async function createArticle(articleData) {
  try {
    const data = await apiRequest(`${CONFIG.API.ARTICLES || '/api/articles'}`, {
      method: 'POST',
      body: JSON.stringify({ data: articleData })
    });
    return data;
  } catch (error) {
    console.error('Failed to create article:', error);
    throw error;
  }
}

async function loadTrainers() {
  const grid = document.getElementById('trainersGrid');
  
  try {
    const json = await apiRequest(`${CONFIG.API.TRAINERS}?populate[profile][fields][0]=url&populate[profile][fields][1]=formats&sort[0]=name:asc`);

    const trainers = (json.data || []).map(t => {
      const a = t;
      let path = null;
      if (a.profile?.formats) {
        path = a.profile.formats.small?.url || a.profile.formats.thumbnail?.url || a.profile.url || null;
      } else if (a.profile?.url) {
        path = a.profile.url;
      }

      // Use CONFIG to build media URL
      const photoUrl = getMediaUrl(path);

      return { id: a.id, name: a.name, bio: a.bio, photoUrl };
    }).filter(Boolean);

    grid.innerHTML = trainers.map(tr => `
      <article class="card">
        ${tr.photoUrl ? `<img src="${tr.photoUrl}" alt="${tr.name}" class="trainer-photo">` : ""}
        <h3>${tr.name}</h3>
        <p>${tr.bio ?? ""}</p>
        <a href="#booking" class="btn btn-primary" data-trainer-id="${tr.id}">Book ${tr.name}</a>
      </article>
    `).join("");

    setupTrainerBookingButtons();
  } catch (e) {
    grid.innerHTML = `<div class="card" style="padding:16px">Error loading trainers: ${e.message || e}</div>`;
  }
}
loadTrainers();

// Helpers
function setupTrainerBookingButtons() {
  document.querySelectorAll('[data-trainer-id]').forEach(btn => {
    btn.addEventListener('click', function() {
      const trainerId = this.getAttribute('data-trainer-id');
      const trainerSelect = document.getElementById('trainer');
      if (trainerSelect) trainerSelect.value = trainerId;
    });
  });
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const trainerId = this.trainer.value;

    let timeValue = this.time.value;
    if (timeValue && timeValue.length === 5) timeValue = timeValue + ':00.000';

    const data = {
      clientname: this.name.value,
      email: this.email.value,
      date: this.date.value,
      time: timeValue,
      trainer: trainerId ? parseInt(trainerId) : undefined,
    };

    try {
      const result = await apiRequest(CONFIG.API.BOOKINGS, {
        method: 'POST',
        body: JSON.stringify({ data })
      });

      document.getElementById('toast').style.display = 'block';
      setTimeout(() => document.getElementById('toast').style.display = 'none', 3000);
      this.reset();
    } catch (err) {
      alert('Booking failed: ' + (err.message || err));
    }
  });
}
