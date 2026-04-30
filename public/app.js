const countValue = document.getElementById('count-value');
const countButton = document.getElementById('count-button');

if (countValue && countButton) {
  let count = Number(countValue.textContent) || 0;

  countButton.addEventListener('click', () => {
    count += 1;
    countValue.textContent = String(count);
  });
}