function copyDiscord() {
  const discordEl = document.getElementById('discord-user');
  if (!discordEl) return;
  const handle = discordEl.textContent;
  navigator.clipboard.writeText(handle);
  alert('Copied: ' + handle);
}

const shellInput = document.getElementById('shell-input');
const shellOutput = document.getElementById('shell-output');

if (shellInput && shellOutput) {
  shellInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      const val = shellInput.value.trim().toLowerCase();
      shellInput.value = '';
      if (!val) return;

      if (val === 'help') {
        shellOutput.textContent =
          "Available commands:\n" +
          "  ls            - list portfolio pages\n" +
          "  cd creations  - open scripted creations\n" +
          "  cd skills     - open skills page\n" +
          "  cd contact    - open contact page\n" +
          "  status        - check current availability\n" +
          "  whoami        - display developer info\n" +
          "  clear         - clear terminal screen";
      } else if (val === 'ls') {
        shellOutput.textContent =
          "-rw-r--r--  index.html\n" +
          "-rw-r--r--  creations.html\n" +
          "-rw-r--r--  skills.html\n" +
          "-rw-r--r--  contact.html";
      } else if (val === 'cd creations') {
        window.location.href = 'creations.html';
      } else if (val === 'cd skills') {
        window.location.href = 'skills.html';
      } else if (val === 'cd contact') {
        window.location.href = 'contact.html';
      } else if (val === 'status') {
        shellOutput.textContent = "[OK] Open for modular system commissions and studio scripting roles.";
      } else if (val === 'whoami') {
        shellOutput.textContent = "cocaptincrazy — Roblox Luau Systems Scripter & 3D Builder";
      } else if (val === 'clear') {
        shellOutput.textContent = "";
      } else {
        shellOutput.textContent = "bash: " + val + ": command not found (type 'help')";
      }
    }
  });
}
