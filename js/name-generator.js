/* ===== CHARACTER NAME GENERATOR ===== */

const RACE_DATA = {
  elfe: {
    syllables_m: ['ae', 'th', 'nor', 'lin', 'ae', 'rion', 'ael', 'wen', 'la', 'las', 'gal', 'an', 'dor', 'fin', 'ara', 'ele', 'sil', 'ion', 'oth', 'mer', 'cal', 'el', 'ron', 'thal', 'mir', 'var', 'ian', 'wyn'],
    syllables_f: ['ari', 'el', 'wyn', 'wen', 'la', 'riel', 'lian', 'ara', 'ina', 'eth', 'ari', 'mir', 'ael', 'thia', 'lora', 'sel', 'phine', 'viel', 'lith', 'nari', 'iel', 'anya', 'elle', 'wynn'],
    titles_f: ['Archère', 'Lady', 'Prêtresse', 'Reine', 'Gardienne', 'Sylphide', 'Dame', 'Lumière'],
    titles_m: ['Seigneur', 'Roi', 'Gardien', 'Archimage', 'Chevalier', 'Sage', 'Maître', 'Prince'],
    titles_f_en: ['Archer', 'Lady', 'Priestess', 'Queen', 'Guardian', 'Sylph', 'Lady', 'Light'],
    titles_m_en: ['Lord', 'King', 'Guardian', 'Archmage', 'Knight', 'Sage', 'Master', 'Prince']
  },
  humain: {
    syllables_m: ['al', 'ber', 'ric', 'thor', 'ald', 'win', 'gar', 'mund', 'ulf', 'son', 'dan', 'iel', 'ian', 'lus', 'mar', 'cus', 'len', 'nard', 'gen', 'var', 'ric', 'tor', 'old', 'gund', 'ram', 'ward', 'bert', 'hard'],
    syllables_f: ['el', 'ira', 'wyn', 'ena', 'ara', 'lia', 'nna', 'eth', 'ara', 'bel', 'ina', 'ora', 'ris', 'ana', 'elle', 'issa', 'nda', 'ria', 'lina', 'wen', 'frey', 'lise', 'anne', 'ette', 'aine', 'ice', 'ora'],
    titles_f: ['Dame', 'Princesse', 'Reine', 'Duchesse', 'Comtesse', 'Capitaine', 'Générale', 'Baronne'],
    titles_m: ['Seigneur', 'Baron', 'Comte', 'Duc', 'Roi', 'Capitaine', 'Chevalier', 'Général'],
    titles_f_en: ['Lady', 'Princess', 'Queen', 'Duchess', 'Countess', 'Captain', 'General', 'Baroness'],
    titles_m_en: ['Lord', 'Baron', 'Count', 'Duke', 'King', 'Captain', 'Knight', 'General']
  },
  nain: {
    syllables_m: ['thor', 'din', 'grim', 'bar', 'dur', 'ar', 'in', 'grom', 'hel', 'mur', 'nar', 'tor', 'bren', 'gur', 'kal', 'dor', 'von', 'gar', 'run', 'or', 'ik', 'gan', 'dar', 'bron', 'throm', 'val', 'krag', 'morn'],
    syllables_f: ['hel', 'ga', 'dis', 'run', 'a', 'in', 'bryn', 'dda', 'grid', 'sol', 'vorn', 'bis', 'kora', 'thra', 'nora', 'gunn', 'gerda', 'torvi', 'freya', 'sig', 'rid', 'ing', 'hild', 'borg', 'trud', 'unn', 'katla', 'bera'],
    titles_f: ['Forgesoeur', 'Gardeuse', 'Runemaître', 'Reine', 'Baronne', 'Cheffe', 'Matrone', 'Protectrice'],
    titles_m: ['Roi', 'Forgeron', 'Guerrier', 'Seigneur', 'Baron', 'Garde', 'Thane', 'Mineur'],
    titles_f_en: ['Forge-sister', 'Keeper', 'Runemaster', 'Queen', 'Baroness', 'Chief', 'Matron', 'Protector'],
    titles_m_en: ['King', 'Smith', 'Warrior', 'Lord', 'Baron', 'Guard', 'Thane', 'Miner']
  },
  orc: {
    syllables_m: ['grom', 'mash', 'zug', 'drog', 'gar', 'nok', 'shar', 'krog', 'gor', 'bag', 'gro', 'mug', 'nar', 'thok', 'ulk', 'zor', 'lag', 'dush', 'mok', 'ra', 'gnar', 'kash', 'tor', 'gash', 'kull', 'hag', 'zog', 'bur'],
    syllables_f: ['gra', 'shar', 'na', 'gura', 'zog', 'ga', 'mor', 'sha', 'moga', 'dusha', 'groka', 'nara', 'thraka', 'zuga', 'lagra', 'bora', 'kasha', 'gorna', 'urga', 'shagra', 'mog', 'gashna', 'dorga', 'zugra', 'ra', 'kroga', 'mulgra'],
    titles_f: ['Cheffe', 'Mère de Clan', 'Guerrière', 'Berserker', 'Chasseresse', 'Reine', 'Prêtresse', 'Tortionnaire'],
    titles_m: ['Chef', 'Guerrier', 'Berserker', 'Chasseur', 'Seigneur', 'Roi', 'Briseur', 'Borgne'],
    titles_f_en: ['Chief', 'Clan Mother', 'Warrior', 'Berserker', 'Huntress', 'Queen', 'Priestess', 'Torturer'],
    titles_m_en: ['Chief', 'Warrior', 'Berserker', 'Hunter', 'Lord', 'King', 'Breaker', 'One-Eye']
  },
  sorcier: {
    syllables_m: ['al', 'za', 'thor', 'gon', 'mar', 'lin', 'zar', 'gus', 'mal', 'dor', 'and', 'ros', 'imer', 'val', 'ius', 'on', 'ak', 'kain', 'zul', 'mor', 'fen', 'ris', 'xan', 'thus', 'vorn', 'myr', 'gorn', 'loth'],
    syllables_f: ['mor', 'gan', 'ara', 'sel', 'ena', 'zara', 'luna', 'vira', 'cindra', 'mira', 'thel', 'ara', 'xina', 'lyra', 'nessa', 'ora', 'zira', 'velna', 'astra', 'lyra', 'indra', 'vespa', 'thala', 'nara', 'elda', 'sylva', 'wynna'],
    titles_f: ['Sorcière', 'Archimage', 'Enchanteresse', 'Nécromancienne', 'Prophétesse', 'Druidesse', 'Mage', 'Voyante'],
    titles_m: ['Sorcier', 'Archimage', 'Enchanteur', 'Nécromancien', 'Prophète', 'Druide', 'Mage', 'Voyant'],
    titles_f_en: ['Sorceress', 'Archmage', 'Enchantress', 'Necromancer', 'Prophetess', 'Druidess', 'Mage', 'Seer'],
    titles_m_en: ['Sorcerer', 'Archmage', 'Enchanter', 'Necromancer', 'Prophet', 'Druid', 'Mage', 'Seer']
  }
};

function generateName(race, gender, addTitle, count = 10) {
  const data = RACE_DATA[race];
  if (!data) return [];

  const results = [];
  const used = new Set();
  const isFR = localStorage.getItem('pseudo-lang') !== 'en';

  while (results.length < count) {
    const syls = gender === 'male' ? data.syllables_m :
                 gender === 'female' ? data.syllables_f :
                 Math.random() > 0.5 ? data.syllables_m : data.syllables_f;

    // Generate 2-3 syllables
    const sylCount = 2 + Math.floor(Math.random() * 2);
    let name = '';
    for (let i = 0; i < sylCount; i++) {
      name += syls[Math.floor(Math.random() * syls.length)];
    }

    // Capitalize
    name = name.charAt(0).toUpperCase() + name.slice(1);

    // Add title
    if (addTitle) {
      const titles = gender === 'male' ?
        (isFR ? data.titles_m : data.titles_m_en) :
        gender === 'female' ?
        (isFR ? data.titles_f : data.titles_f_en) :
        (Math.random() > 0.5 ?
          (isFR ? data.titles_m : data.titles_m_en) :
          (isFR ? data.titles_f : data.titles_f_en));
      const title = titles[Math.floor(Math.random() * titles.length)];
      name = `${title} ${name}`;
    }

    if (!used.has(name)) {
      used.add(name);
      results.push(name);
    }
    if (used.size >= 100) break;
  }

  return results;
}

/* ===== UI BINDING ===== */
function bindNameGenerator() {
  const form = document.getElementById('char-form');
  const resultsEl = document.getElementById('char-results');
  if (!form || !resultsEl) return;

  const raceBtns = form.querySelectorAll('[name="race"]');
  const genderBtns = form.querySelectorAll('[name="gender"]');
  const titleCheck = document.getElementById('char-title');
  const generateBtn = document.getElementById('char-generate-btn');

  function getSelected(btns) {
    const active = form.querySelector('.toggle-btn.active');
    return active ? active.dataset.value : null;
  }

  function renderResults(names) {
    if (!names || names.length === 0) {
      resultsEl.innerHTML = `<p class="empty-state">${t('generate.empty')}</p>`;
      return;
    }
    resultsEl.innerHTML = names.map(n =>
      `<div class="result-item" onclick="copyPseudo(this)" title="${t('generate.click-copy')}">
        <span>${n}</span>
        <span class="copy-icon">📋</span>
      </div>`
    ).join('');
  }

  function generate() {
    const race = getSelected(raceBtns) || 'elfe';
    const gender = getSelected(genderBtns) || 'any';
    const addTitle = titleCheck ? titleCheck.checked : false;
    const names = generateName(race, gender, addTitle, 10);
    renderResults(names);
  }

  // Toggle buttons
  form.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.name;
      form.querySelectorAll(`[name="${group}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  generateBtn.addEventListener('click', generate);

  // Regenerate on language change
  window.addEventListener('languageChanged', () => {
    // Refresh title translations in existing results (complex, skip)
  });

  renderResults([]);
}

document.addEventListener('DOMContentLoaded', bindNameGenerator);
