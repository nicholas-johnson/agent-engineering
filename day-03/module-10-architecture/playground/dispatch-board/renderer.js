// Three bays. The button clears the first one that is still loading.

const bays = [
  { name: 'Bay 1', state: 'loading' },
  { name: 'Bay 2', state: 'clear' },
  { name: 'Bay 3', state: 'loading' },
];

const list = document.getElementById('bays');
const status = document.getElementById('status');

function draw() {
  list.innerHTML = '';
  let next = '';
  bays.forEach(function (bay) {
    const item = document.createElement('li');
    item.textContent = bay.name + ' — ' + bay.state;
    list.appendChild(item);
    if (!next && bay.state === 'loading') next = bay.name;
  });
  status.textContent = next ? 'Next clear: ' + next : 'All bays are clear';
}

document.getElementById('clear').addEventListener('click', function () {
  for (let i = 0; i < bays.length; i++) {
    if (bays[i].state === 'loading') {
      bays[i].state = 'clear';
      break;
    }
  }
  draw();
});

draw();
