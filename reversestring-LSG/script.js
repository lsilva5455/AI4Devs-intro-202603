const inputText  = document.getElementById('inputText');
const actions    = document.getElementById('actions');
const result     = document.getElementById('result');
const reverseBtn = document.getElementById('reverseBtn');
const copyBtn    = document.getElementById('copyBtn');

function reverseString(str) {
  return str.split('').reverse().join('');
}

function update() {
  const value = inputText.value;
  if (value.length > 3) {
    result.textContent = reverseString(value);
    actions.classList.remove('hidden');
    actions.classList.add('flex');
  } else {
    result.textContent = '';
    actions.classList.add('hidden');
    actions.classList.remove('flex');
  }
}

inputText.addEventListener('input', update);

reverseBtn.addEventListener('click', update);

copyBtn.addEventListener('click', () => {
  if (!result.textContent) return;
  navigator.clipboard.writeText(result.textContent).then(() => {
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => { copyBtn.textContent = 'Copy 📋'; }, 2000);
  });
});
