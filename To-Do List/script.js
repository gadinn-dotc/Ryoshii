const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

function addTask() {
  const taskText = input.value.trim();
  if (taskText === '') return;

  // Ambil tanggal & waktu sekarang
  const now = new Date();
  const formattedDate = now.toLocaleString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Buat elemen <li>
  const li = document.createElement('li');
  li.innerHTML = `<span class="task-text">${taskText}</span><br><small class="date">[${formattedDate}]</small>`;

  // Klik sekali = tandai selesai
  li.onclick = () => li.classList.toggle('done');

  // Klik dua kali = hapus
  li.ondblclick = () => li.remove();

  list.appendChild(li);
  input.value = '';
}
