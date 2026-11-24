// FAQ: open the question named in the URL, and keep the URL in step with the open question.
const questions = Array.from(document.querySelectorAll('#faq details'));

function openQuestionFromHash() {
  const question = questions.find(item => item.id === location.hash.slice(1));
  if (question) {
    question.open = true;
    question.scrollIntoView({ block: 'center' });
  }
}

for (const question of questions) {
  question.querySelector('summary').addEventListener('click', () => {
    const hash = question.open ? '#faq' : '#' + question.id;
    try {
      history.replaceState(null, '', hash);
    } catch {
      // Local file restrictions can prevent history updates; native disclosure still works.
    }
  });
}
window.addEventListener('hashchange', openQuestionFromHash);
openQuestionFromHash();

// Home page: mark Aircraft or Contact us in the nav depending on where the reader is.
const contact = document.body.classList.contains('page-home') ? document.getElementById('contact') : null;
if (contact) {
  const aircraftLink = document.querySelector('.nav-links a[href="index.html"]');
  const contactLink = document.querySelector('.nav-links a[href="index.html#contact"]');
  const mark = () => {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const inContact = atEnd || contact.getBoundingClientRect().top <= window.innerHeight * 0.4;
    aircraftLink.toggleAttribute('aria-current', !inContact);
    contactLink.toggleAttribute('aria-current', inContact);
    if (!inContact) aircraftLink.setAttribute('aria-current', 'page');
    else contactLink.setAttribute('aria-current', 'location');
  };
  window.addEventListener('scroll', mark, { passive: true });
  window.addEventListener('resize', mark);
  mark();
}

// Development page: wipe the preview image in once it scrolls into view.
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}


// Copy the contact address, with a fallback for browsers without the Clipboard API.
document.querySelectorAll('.copy-mail').forEach(btn => {
  const status = btn.parentElement.querySelector('.copy-status');
  const text = btn.dataset.copy;
  const done = ok => {
    status.textContent = ok ? 'Copied' : 'Press Ctrl+C or Cmd+C to copy: ' + text;
    setTimeout(() => { status.textContent = ''; }, 3000);
  };
  btn.addEventListener('click', () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
      return;
    }
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    field.remove();
    done(ok);
  });
});
