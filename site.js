// Questions: open the one named in the URL.
function openQuestionFromHash() {
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) {
    question.open = true;
    question.scrollIntoView({ block: 'center' });
  }
}
window.addEventListener('hashchange', openQuestionFromHash);
openQuestionFromHash();

// Copy the contact address.
document.querySelectorAll('.copy-mail').forEach(button => {
  const status = button.parentElement.querySelector('.copy-status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Could not copy. Select the address above instead.';
    }
    setTimeout(() => { status.textContent = ''; }, 4000);
  });
});
