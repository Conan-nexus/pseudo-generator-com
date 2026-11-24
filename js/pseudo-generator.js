/* ===== PSEUDO GENERATOR ===== */

const PSEUDO_DATA = {
  gaming: {
    prefixes: [
      'Shadow', 'Dark', 'Cyber', 'Ultra', 'Mega', 'Xero', 'Phantom', 'Blaze',
      'Void', 'Storm', 'Neon', 'Ghost', 'Crystal', 'Thunder', 'Frost', 'Venom',
      'Night', 'Stormy', 'Omega', 'Titan', 'Hunter', 'Slayer', 'Rapid', 'Flash',
      'Steel', 'Iron', 'Wolf', 'Falcon', 'Viper', 'Phoenix', 'Dragon', 'Raven',
      'Spectre', 'Turbo', 'Nitro'
    ],
    suffixes: [
      'Strike', 'Blade', 'Force', 'X', 'Pro', 'Fire', 'Bolt', 'Fury',
      'Storm', 'Claw', 'Breaker', 'Hawk', 'Wolf', 'King', 'Lord', 'Slash',
      'Pulse', 'Wave', 'Master', 'Knight', 'Hunter', 'Fang', 'Wing', 'Core',
      'Zero', 'One', 'Runner', 'Chaser', 'Beast', 'Reaper', 'Crusher', 'Drift',
      'Spark', 'Edge', 'Punisher'
    ]
  },
  elite: {
    prefixes: [
      'Sir', 'Lord', 'Lady', 'King', 'Queen', 'Prince', 'Duchess', 'Baron',
      'Count', 'Duke', 'Empress', 'Marquis', 'Viscount', 'Arch', 'High', 'Grand',
      'Noble', 'Royal', 'Supreme', 'Sovereign', 'Majestic', 'Imperial', 'Crown',
      'Regal', 'Elite', 'Prime', 'Apex', 'Alpha', 'Master', 'Chief', 'Premier',
      'Superior', 'Leading', 'Top', 'Upper'
    ],
    suffixes: [
      'Ace', 'Elite', 'One', 'First', 'Best', 'Pro', 'Max', 'Plus',
      'Prime', 'Gold', 'Platinum', 'Diamond', 'Crown', 'Royale', 'Supreme',
      'Vip', 'Legend', 'Champion', 'Star', 'Hero', 'Genius', 'Expert',
      'Wizard', 'Maestro', 'Boss', 'Chief', 'Captain', 'Leader', 'Monarch',
      'Emperor', 'Ruler', 'Chief', 'Icon', 'Titan'
    ]
  },
  dark: {
    prefixes: [
      'Dark', 'Black', 'Shadow', 'Night', 'Grim', 'Dusk', 'Midnight', 'Void',
      'Obsidian', 'Onyx', 'Raven', 'Crow', 'Noir', 'Umbra', 'Tenebris', 'Murk',
      'Gloom', 'Shade', 'Eclipse', 'Specter', 'Wraith', 'Banshee', 'Crypt',
      'Grave', 'Tomb', 'Dread', 'Doom', 'Hex', 'Curse', 'Sinister', 'Macabre',
      'Sable', 'Jet', 'Coal', 'Ink'
    ],
    suffixes: [
      'Bringer', 'Walker', 'Whisper', 'Howl', 'Scream', 'Hunt', 'Bane',
      'Reaper', 'Soul', 'Heart', 'Blood', 'Bone', 'Fall', 'Night', 'Shade',
      'Wraith', 'Phantom', 'Ghoul', 'Fiend', 'Demon', 'Devil', 'Crow', 'Hawk',
      'Omen', 'Fate', 'Doom', 'Fear', 'Dread', 'Gloom', 'Mist', 'Fog',
      'Veil', 'Mask', 'Chain'
    ]
  },
  cute: {
    prefixes: [
      'Cute', 'Sweet', 'Lovely', 'Tiny', 'Baby', 'Little', 'Soft', 'Pink',
      'Rainbow', 'Starry', 'Bunny', 'Kitty', 'Puppy', 'Candy', 'Honey', 'Sugar',
      'Angel', 'Dream', 'Cloud', 'Marshmallow', 'Cookie', 'Muffin', 'Cupcake',
      'Peach', 'Cherry', 'Berry', 'Fluffy', 'Cozy', 'Snuggle', 'Bubbles',
      'Sparkle', 'Twinkle', 'Glitter', 'Moon', 'Sunny'
    ],
    suffixes: [
      'Heart', 'Bear', 'Paws', 'Dream', 'Pop', 'Star', 'Dust', 'Bell',
      'Bow', 'Cake', 'Bean', 'Cuddles', 'Snuggle', 'Hug', 'Love', 'Bun',
      'Chu', 'Mochi', 'Pudding', 'Nova', 'Bloom', 'Flower', 'Rose', 'Lily',
      'Breeze', 'Shine', 'Glow', 'Drop', 'Fairy', 'Wing', 'Gem', 'Jewel',
      'Peach', 'Berry', 'Dot'
    ]
  },
  funny: {
    prefixes: [
      'Mr', 'Mrs', 'Dr', 'Captain', 'Chef', 'Sir', 'Lord', 'Queen',
      'King', 'Duke', 'Count', 'Baron', 'Agent', 'Professor', 'Doctor', 'Master',
      'Grandpa', 'Grandma', 'Uncle', 'Aunt', 'Noodle', 'Wacky', 'Zany', 'Goofy',
      'Silly', 'Crazy', 'Funky', 'Dizzy', 'Jolly', 'Chuckle', 'Giggle', 'Snort',
      'Burp', 'Fart', 'Pickle', 'Potato'
    ],
    suffixes: [
      'Pants', 'Face', 'Nugget', 'Waffle', 'Noodle', 'Taco', 'Pickle',
      'Muffin', 'Biscuit', 'Toast', 'Pancake', 'Donut', 'Nacho', 'Burrito',
      'Booger', 'Goober', 'Doodle', 'Squid', 'Sloth', 'Panda', 'Llama',
      'Banana', 'Potato', 'Tomato', 'Mochi', 'Gizmo', 'Widget', 'Dingus',
      'Doofus', 'Goof', 'Snort', 'Burp', 'Fart', 'Nerd', 'Geek'
    ]
  }
};

function generatePseudo(style, addNumbers, count = 10) {
  const data = PSEUDO_DATA[style];
  if (!data) return [];
  
  const results = [];
  const used = new Set();

  while (results.length < count) {
    const prefix = data.prefixes[Math.floor(Math.random() * data.prefixes.length)];
    const suffix = data.suffixes[Math.floor(Math.random() * data.suffixes.length)];
    let pseudo = prefix + suffix;

    if (addNumbers) {
      const num = Math.floor(Math.random() * 999) + 1;
      if (Math.random() > 0.5) {
        pseudo += num;
      } else {
        pseudo = prefix + num + suffix;
      }
    }

    if (!used.has(pseudo)) {
      used.add(pseudo);
      results.push(pseudo);
    }

    // Safety: avoid infinite loop
    if (used.size >= 200) break;
  }

  return results;
}

/* ===== UI BINDING ===== */
function bindPseudoGenerator() {
  const form = document.getElementById('pseudo-form');
  const resultsEl = document.getElementById('pseudo-results');
  if (!form || !resultsEl) return;

  const styleBtns = form.querySelectorAll('[name="style"]');
  const numbersCheck = document.getElementById('numbers');
  const countInput = document.getElementById('count');
  const generateBtn = document.getElementById('generate-btn');

  function getSelectedStyle() {
    const active = form.querySelector('.toggle-btn.active');
    return active ? active.dataset.value : 'gaming';
  }

  function renderResults(pseudos) {
    if (!pseudos || pseudos.length === 0) {
      resultsEl.innerHTML = `<p class="empty-state">${t('generate.empty')}</p>`;
      return;
    }
    resultsEl.innerHTML = pseudos.map(p =>
      `<div class="result-item" onclick="copyPseudo(this)" title="${t('generate.click-copy')}">
        <span>${p}</span>
        <span class="copy-icon">📋</span>
      </div>`
    ).join('');
  }

  function generate() {
    const style = getSelectedStyle();
    const addNumbers = numbersCheck ? numbersCheck.checked : false;
    const count = countInput ? parseInt(countInput.value) || 10 : 10;
    const pseudos = generatePseudo(style, addNumbers, Math.min(count, 50));
    renderResults(pseudos);
  }

  // Style toggle
  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      styleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  generateBtn.addEventListener('click', generate);

  // Also bind style toggle clicks dynamically
  form.addEventListener('click', (e) => {
    if (e.target.classList.contains('toggle-btn') && e.target.name === 'style') {
      // Already handled above
    }
  });

  // Regenerate on language change (refresh display text)
  window.addEventListener('languageChanged', () => {
    const pseudos = resultsEl.querySelectorAll('.result-item');
    // Don't regenerate, just keep results
  });

  // Initial placeholder
  renderResults([]);
}

window.copyPseudo = function(el) {
  const text = el.querySelector('span').textContent;
  navigator.clipboard.writeText(text).then(() => {
    el.classList.add('copied');
    el.querySelector('.copy-icon').textContent = '✅';
    setTimeout(() => {
      el.classList.remove('copied');
      el.querySelector('.copy-icon').textContent = '📋';
    }, 1500);
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    el.classList.add('copied');
    setTimeout(() => el.classList.remove('copied'), 1500);
  });
};

document.addEventListener('DOMContentLoaded', bindPseudoGenerator);
