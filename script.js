const navLinks = document.querySelectorAll('.top-nav a, .hero-actions a');
const panels = document.querySelectorAll('.panel');
const menuToggle = document.getElementById('menuToggle');
const navList = document.getElementById('navList');
const interestFilter = document.getElementById('interestFilter');
const dayFilter = document.getElementById('dayFilter');
const clubCards = document.querySelectorAll('.club-card');
const resultsMessage = document.getElementById('resultsMessage');
const interestButtons = document.querySelectorAll('.mini-button');
const choiceInput = document.getElementById('choice');
const joinForm = document.getElementById('joinForm');
const formMessage = document.getElementById('formMessage');
const eventButtons = document.querySelectorAll('.event-button');
const savedBox = document.getElementById('savedBox');

function showPanel(hash) {
  const targetId = hash || '#home';
  panels.forEach((panel) => {
    panel.classList.remove('active-panel');
    if (`#${panel.id}` === targetId) {
      panel.classList.add('active-panel');
      panel.focus();
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = link.getAttribute('href');
    if (!target.startsWith('#')) return;
    event.preventDefault();
    history.replaceState(null, '', target);
    showPanel(target);
    navList.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('load', () => {
  showPanel(window.location.hash || '#home');
});

menuToggle.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

function filterClubs() {
  const typeValue = interestFilter.value;
  const dayValue = dayFilter.value;
  let visibleCount = 0;

  clubCards.forEach((card) => {
    const matchesType = typeValue === 'all' || card.dataset.type === typeValue;
    const matchesDay = dayValue === 'all' || card.dataset.day === dayValue;

    if (matchesType && matchesDay) {
      card.classList.remove('is-hidden');
      visibleCount += 1;
    } else {
      card.classList.add('is-hidden');
    }
  });

  if (visibleCount === clubCards.length) {
    resultsMessage.textContent = 'Showing all clubs.';
  } else if (visibleCount === 0) {
    resultsMessage.textContent = 'No clubs match those filters right now.';
  } else {
    resultsMessage.textContent = `Showing ${visibleCount} option(s).`;
  }
}

interestFilter.addEventListener('change', filterClubs);
dayFilter.addEventListener('change', filterClubs);

interestButtons.forEach((button) => {
  button.addEventListener('click', () => {
    choiceInput.value = button.dataset.club;
    history.replaceState(null, '', '#join');
    showPanel('#join');
  });
});

const savedEvents = [];

eventButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const eventName = button.dataset.event;
    if (!savedEvents.includes(eventName)) {
      savedEvents.push(eventName);
    }

    if (savedEvents.length === 0) {
      savedBox.textContent = 'No events saved yet.';
    } else {
      savedBox.textContent = `Saved: ${savedEvents.join(', ')}`;
    }
  });
});

joinForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const grade = document.getElementById('yearGroup').value.trim();
  const choice = document.getElementById('choice').value.trim();
  const reason = document.getElementById('reason').value.trim();

  if (!name || !grade || !choice) {
    formMessage.textContent = 'Please complete the name, grade, and club or event fields.';
    return;
  }

  if (reason.length < 8) {
    formMessage.textContent = 'Your form was sent.';
    joinForm.reset();
    return;
  }

  formMessage.textContent = `Thanks, ${name}. Your interest in ${choice} has been sent.`;
  joinForm.reset();
});
