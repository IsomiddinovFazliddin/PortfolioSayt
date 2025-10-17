const darkToggle = document.querySelector('.dark i');
darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});

const contactBtn = document.querySelector('.hero .btns button');
const body = document.body;

const modal = document.createElement('div');
modal.classList.add('modal');
modal.innerHTML = `
  <div class="modalContent">
    <span class="closeModal">&times;</span>
    <h2>Login</h2>
    <form>
      <label for="username">Username</label>
      <input type="text" placeholder="Enter username" required>
      <label for="password">Password</label>
      <input type="password" placeholder="Enter password" required>
      <button type="submit">Login</button>
    </form>
  </div>
`;
body.appendChild(modal);

contactBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});

const closeModal = document.querySelector('.closeModal');
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

const hamBtn = document.querySelector(".hamburger");
const menu = document.querySelector(".ulMenu")

hamBtn.addEventListener("click", () => {
    menu.classList.toggle('open')
})