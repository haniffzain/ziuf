(() => {
  'use strict';
  const screen = document.querySelector('#terminal-output');
  const form = document.querySelector('#terminal-form');
  const input = document.querySelector('#terminal-command');
  if (!screen || !form || !input) return;
  const responses = Object.freeze({
    help: 'AVAILABLE COMMANDS:\n  help       Show commands\n  about      Brand history\n  why        Why TRIBEZORX exists\n  neofetch   Demo information\n  cat        Meet the mascot\n  clear      Clear terminal',
    about: 'ZORX began the engineering journey.\nZiuf carried the public identity forward.\nTRIBEZORX OS is the proposed future brand.\nOne history. No milestones erased.',
    why: 'Your machine should work for its owner.\nTRIBEZORX aims toward local-first privacy, transparent behaviour,\na modular Wayland-first desktop and less unnecessary maintenance.',
    neofetch: '      /\\_/\\      tribe@web\n     ( o.o )     -------------\n      > ^ <      Theme: Monochrome\n                 Mascot: TRIBEZORX Cat\n                 Renderer: HTML / CSS / JS\n                 Status: Concept demo',
    cat: '  /\\_/\\\n ( =^.^= )   Meow! Stay curious.\n (")_(")'
  });
  function append(text, className = '') { const row = document.createElement('div'); row.className = className; row.textContent = text; screen.append(row); screen.scrollTop = screen.scrollHeight; }
  function run(raw) { const command = raw.trim().toLowerCase(); if (!command) return; if (command === 'clear') { screen.replaceChildren(); return; } append(`guest@tribe:~$ ${command}`, 'prompt'); append(Object.hasOwn(responses, command) ? responses[command] : 'Unknown demo command. Type help.', 'dim'); }
  form.addEventListener('submit', event => { event.preventDefault(); run(input.value); input.value = ''; input.focus(); });
  document.querySelectorAll('[data-demo-command]').forEach(button => button.addEventListener('click', () => run(button.dataset.demoCommand)));
  append('TRIBEZORX WEB TERMINAL v1.0  |  SIMULATION MODE', 'ok'); append('Type help to explore.\n', 'dim');
})();
