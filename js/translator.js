/* ===== BILINGUAL FR/EN SYSTEM ===== */

const lang = {
  fr: {
    /* Nav */
    'nav.home': 'Accueil',
    'nav.character-name': 'Nom Personnage',
    'nav.username-checker': 'Vérifier Pseudo',
    'nav.privacy': 'Confidentialité',
    'nav.terms': 'CGU',
    'nav.contact': 'Contact',

    /* Home */
    'hero.title': 'Générateur de Pseudo',
    'hero.subtitle': 'Trouvez le pseudo parfait pour le gaming, les réseaux sociaux et plus encore. Cinq styles uniques, des milliers de combinaisons.',
    'generate.title': 'Générateur de Pseudo',
    'generate.style': 'Style',
    'generate.style.gaming': 'Gaming',
    'generate.style.elite': 'Élite',
    'generate.style.dark': 'Dark',
    'generate.style.cute': 'Cute',
    'generate.style.funny': 'Funny',
    'generate.numbers': 'Ajouter des chiffres',
    'generate.count': 'Nombre de pseudos',
    'generate.btn': 'Générer',
    'generate.copy': 'Copié !',
    'generate.copied': '✓ Copié',
    'generate.click-copy': 'Cliquez pour copier',
    'generate.empty': 'Cliquez sur "Générer" pour créer des pseudos',
    'features.title': 'Pourquoi utiliser notre générateur ?',
    'features.unique': 'Combinaisons Uniques',
    'features.unique.desc': 'Des milliers de combinaisons à partir de préfixes et suffixes soigneusement sélectionnés.',
    'features.styles': '5 Styles Différents',
    'features.styles.desc': 'Du gaming au cute, trouvez le style qui vous correspond.',
    'features.fast': 'Rapide & Gratuit',
    'features.fast.desc': 'Générez instantanément, copiez en un clic. 100% gratuit, sans inscription.',

    /* How-to Section */
    'howto.title': 'Comment utiliser le générateur de pseudo ?',
    'howto.step1': 'Choisissez un style',
    'howto.step1.desc': 'parmi 5 styles : Gaming, Élite, Dark, Cute ou Funny.',
    'howto.step2': 'Configurez les options',
    'howto.step2.desc': 'Activez les chiffres et choisissez le nombre de pseudos (1-50).',
    'howto.step3': 'Générez',
    'howto.step3.desc': 'Cliquez sur Générer pour obtenir des combinaisons uniques.',
    'howto.step4': 'Copiez',
    'howto.step4.desc': 'Cliquez sur un pseudo pour le copier instantanément.',

    /* FAQ Section */
    'faq.title': 'Questions fréquentes (FAQ)',
    'faq.q1': 'Est-ce que le générateur de pseudo est vraiment gratuit ?',
    'faq.q1.a': 'Oui, 100% gratuit et sans inscription. Aucune limite d\'utilisation.',
    'faq.q2': 'Combien de styles de pseudos sont disponibles ?',
    'faq.q2.a': '5 styles : Gaming, Élite, Dark, Cute et Funny. Chaque style utilise des préfixes et suffixes uniques.',
    'faq.q3': 'Puis-je ajouter des chiffres à mon pseudo ?',
    'faq.q3.a': 'Oui, activez l\'option "Ajouter des chiffres" pour inclure des nombres aléatoires.',
    'faq.q4': 'Combien de pseudos puis-je générer à la fois ?',
    'faq.q4.a': 'Jusqu\'à 50 pseudos par génération. Générez autant de fois que vous le souhaitez.',

    /* Guide */
    'guide.link': 'Comment choisir le pseudo parfait →',
    'guide.link.en': 'How to Choose the Perfect Username →',
    'guide.cta': '📖 Découvrez notre guide complet :',

    /* Character Name */
    'char.title': 'Générateur de Nom de Personnage',
    'char.subtitle': 'Créez des noms épiques pour vos personnages RPG, histoires et jeux vidéo.',
    'char.race': 'Race',
    'char.race.elfe': 'Elfe',
    'char.race.humain': 'Humain',
    'char.race.nain': 'Nain',
    'char.race.orc': 'Orc',
    'char.race.sorcier': 'Sorcier',
    'char.title-prefix': 'Ajouter un titre',
    'char.btn': 'Générer des Noms',
    'char.gender': 'Genre',
    'char.gender.male': 'Masculin',
    'char.gender.female': 'Féminin',
    'char.gender.any': 'Aléatoire',

    /* Username Checker */
    'checker.title': 'Vérificateur de Disponibilité',
    'checker.subtitle': 'Vérifiez si un pseudo est disponible (simulation de vérification en ligne).',
    'checker.label': 'Nom d\'utilisateur',
    'checker.placeholder': 'Entrez un pseudo...',
    'checker.btn': 'Vérifier',
    'checker.checking': 'Vérification en cours...',
    'checker.available': '✅ {username} est disponible !',
    'checker.taken': '❌ {username} n\'est pas disponible.',
    'checker.suggestions': 'Suggestions :',

    /* Legal pages */
    'privacy.title': 'Politique de Confidentialité',
    'privacy.subtitle': 'Comment nous traitons vos données',
    'privacy.last-updated': 'Dernière mise à jour : 1er janvier 2025',
    'privacy.intro': 'Nous respectons votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations lorsque vous utilisez pseudo-generator.com.',
    'privacy.data-title': 'Données collectées',
    'privacy.data-desc': 'Nous ne collectons aucune donnée personnelle. Notre site est entièrement statique et ne stocke aucune information sur nos serveurs. Les préférences de langue sont stockées localement dans votre navigateur (localStorage).',
    'privacy.cookies-title': 'Cookies',
    'privacy.cookies-desc': 'Nous n\'utilisons pas de cookies de suivi. Aucun cookie tiers n\'est déposé sans votre consentement explicite.',
    'privacy.third-title': 'Services tiers',
    'privacy.third-desc': 'Nous utilisons Google AdSense pour afficher des publicités. Consultez la politique de confidentialité de Google pour plus d\'informations sur leurs pratiques de collecte de données.',
    'privacy.rights-title': 'Vos droits',
    'privacy.rights-desc': 'Conformément au RGPD, vous avez le droit d\'accéder, de rectifier et de supprimer vos données. Contactez-nous pour exercer ces droits.',
    'privacy.contact': 'Contactez-nous : contact@pseudo-generator.com',

    'terms.title': 'Conditions Générales d\'Utilisation',
    'terms.subtitle': 'Règles d\'utilisation du site',
    'terms.last-updated': 'Dernière mise à jour : 1er janvier 2025',
    'terms.intro': 'En utilisant pseudo-generator.com, vous acceptez les présentes conditions générales.',
    'terms.use-title': 'Utilisation du service',
    'terms.use-desc': 'Notre générateur de pseudo est fourni gratuitement. Vous vous engagez à ne pas utiliser le site à des fins illégales.',
    'terms.prop-title': 'Propriété intellectuelle',
    'terms.prop-desc': 'Les noms générés par notre outil sont libres de droits. Vous pouvez les utiliser pour tout projet, personnel ou commercial.',
    'terms.limitation-title': 'Limitation de responsabilité',
    'terms.limitation-desc': 'Notre service est fourni "en l\'état". Nous ne garantissons pas la disponibilité continue du site ni l\'exactitude des vérifications de disponibilité de pseudos.',
    'terms.modif-title': 'Modifications',
    'terms.modif-desc': 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront publiées sur cette page.',

    'contact.title': 'Contact',
    'contact.subtitle': 'Une question ? Une suggestion ? Écrivez-nous !',
    'contact.email': 'Email',
    'contact.email-placeholder': 'votre@email.com',
    'contact.subject': 'Sujet',
    'contact.subject-placeholder': 'Objet de votre message',
    'contact.message': 'Message',
    'contact.message-placeholder': 'Votre message...',
    'contact.btn': 'Envoyer',
    'contact.sent': 'Message envoyé ! Nous vous répondrons rapidement.',
    'contact.error': 'Veuillez remplir tous les champs.',

    /* Footer */
    'footer.tools': 'Outils',
    'footer.legal': 'Informations Légales',
    'footer.copyright': '© 2025 Pseudo Generator. Tous droits réservés.',
    'footer.cross-title': '🇫🇷 Outils Gratuits en Ligne :',

    /* Ad placeholders */
    'ad.label': 'Publicité',
  },

  en: {
    /* Nav */
    'nav.home': 'Home',
    'nav.character-name': 'Character Name',
    'nav.username-checker': 'Username Checker',
    'nav.privacy': 'Privacy',
    'nav.terms': 'Terms',
    'nav.contact': 'Contact',

    /* Home */
    'hero.title': 'Pseudo Generator',
    'hero.subtitle': 'Find the perfect username for gaming, social media, and more. Five unique styles, thousands of combinations.',
    'generate.title': 'Pseudo Generator',
    'generate.style': 'Style',
    'generate.style.gaming': 'Gaming',
    'generate.style.elite': 'Elite',
    'generate.style.dark': 'Dark',
    'generate.style.cute': 'Cute',
    'generate.style.funny': 'Funny',
    'generate.numbers': 'Add numbers',
    'generate.count': 'Number of pseudos',
    'generate.btn': 'Generate',
    'generate.copy': 'Copied!',
    'generate.copied': '✓ Copied',
    'generate.click-copy': 'Click to copy',
    'generate.empty': 'Click "Generate" to create pseudos',
    'features.title': 'Why use our generator?',
    'features.unique': 'Unique Combinations',
    'features.unique.desc': 'Thousands of combinations from carefully selected prefixes and suffixes.',
    'features.styles': '5 Different Styles',
    'features.styles.desc': 'From gaming to cute, find the style that fits you.',
    'features.fast': 'Fast & Free',
    'features.fast.desc': 'Generate instantly, copy with one click. 100% free, no signup.',

    /* How-to Section */
    'howto.title': 'How to use the Pseudo Generator?',
    'howto.step1': 'Choose a style',
    'howto.step1.desc': 'from 5 styles: Gaming, Elite, Dark, Cute or Funny.',
    'howto.step2': 'Configure options',
    'howto.step2.desc': 'Enable numbers and choose the number of pseudos (1-50).',
    'howto.step3': 'Generate',
    'howto.step3.desc': 'Click Generate to get unique combinations.',
    'howto.step4': 'Copy',
    'howto.step4.desc': 'Click on a pseudo to copy it instantly.',

    /* FAQ Section */
    'faq.title': 'Frequently Asked Questions (FAQ)',
    'faq.q1': 'Is the username generator really free?',
    'faq.q1.a': 'Yes, 100% free and no registration required. No usage limits.',
    'faq.q2': 'How many styles of usernames are available?',
    'faq.q2.a': '5 styles: Gaming, Elite, Dark, Cute and Funny. Each style uses unique prefixes and suffixes.',
    'faq.q3': 'Can I add numbers to my username?',
    'faq.q3.a': 'Yes, enable the "Add numbers" option to include random numbers.',
    'faq.q4': 'How many usernames can I generate at once?',
    'faq.q4.a': 'Up to 50 usernames per generation. Generate as many times as you want.',

    /* Guide */
    'guide.link': 'How to Choose the Perfect Username →',
    'guide.link.en': 'How to Choose the Perfect Username →',
    'guide.cta': '📖 Check out our complete guide:',

    /* Character Name */
    'char.title': 'Character Name Generator',
    'char.subtitle': 'Create epic names for your RPG characters, stories, and video games.',
    'char.race': 'Race',
    'char.race.elfe': 'Elf',
    'char.race.humain': 'Human',
    'char.race.nain': 'Dwarf',
    'char.race.orc': 'Orc',
    'char.race.sorcier': 'Wizard',
    'char.title-prefix': 'Add a title',
    'char.btn': 'Generate Names',
    'char.gender': 'Gender',
    'char.gender.male': 'Male',
    'char.gender.female': 'Female',
    'char.gender.any': 'Any',

    /* Username Checker */
    'checker.title': 'Username Checker',
    'checker.subtitle': 'Check if a username is available (online check simulation).',
    'checker.label': 'Username',
    'checker.placeholder': 'Enter a username...',
    'checker.btn': 'Check',
    'checker.checking': 'Checking...',
    'checker.available': '✅ {username} is available!',
    'checker.taken': '❌ {username} is not available.',
    'checker.suggestions': 'Suggestions:',

    /* Legal pages */
    'privacy.title': 'Privacy Policy',
    'privacy.subtitle': 'How we handle your data',
    'privacy.last-updated': 'Last updated: January 1, 2025',
    'privacy.intro': 'We respect your privacy. This policy explains how we collect, use, and protect your information when you use pseudo-generator.com.',
    'privacy.data-title': 'Data Collected',
    'privacy.data-desc': 'We do not collect any personal data. Our site is fully static and stores no information on our servers. Language preferences are stored locally in your browser (localStorage).',
    'privacy.cookies-title': 'Cookies',
    'privacy.cookies-desc': 'We do not use tracking cookies. No third-party cookies are placed without your explicit consent.',
    'privacy.third-title': 'Third-party services',
    'privacy.third-desc': 'We use Google AdSense to display ads. Please refer to Google\'s privacy policy for more information about their data collection practices.',
    'privacy.rights-title': 'Your Rights',
    'privacy.rights-desc': 'Under GDPR, you have the right to access, rectify, and delete your data. Contact us to exercise these rights.',
    'privacy.contact': 'Contact us: contact@pseudo-generator.com',

    'terms.title': 'Terms of Service',
    'terms.subtitle': 'Rules for using the site',
    'terms.last-updated': 'Last updated: January 1, 2025',
    'terms.intro': 'By using pseudo-generator.com, you agree to these terms and conditions.',
    'terms.use-title': 'Service Usage',
    'terms.use-desc': 'Our pseudo generator is provided free of charge. You agree not to use the site for illegal purposes.',
    'terms.prop-title': 'Intellectual Property',
    'terms.prop-desc': 'Names generated by our tool are royalty-free. You may use them for any personal or commercial project.',
    'terms.limitation-title': 'Limitation of Liability',
    'terms.limitation-desc': 'Our service is provided "as is". We do not guarantee continuous availability or the accuracy of username availability checks.',
    'terms.modif-title': 'Modifications',
    'terms.modif-desc': 'We reserve the right to modify these terms at any time. Changes will be posted on this page.',

    'contact.title': 'Contact Us',
    'contact.subtitle': 'A question? A suggestion? Write to us!',
    'contact.email': 'Email',
    'contact.email-placeholder': 'your@email.com',
    'contact.subject': 'Subject',
    'contact.subject-placeholder': 'Message subject',
    'contact.message': 'Message',
    'contact.message-placeholder': 'Your message...',
    'contact.btn': 'Send',
    'contact.sent': 'Message sent! We will get back to you soon.',
    'contact.error': 'Please fill in all fields.',

    /* Footer */
    'footer.tools': 'Tools',
    'footer.legal': 'Legal Info',
    'footer.copyright': '© 2025 Pseudo Generator. All rights reserved.',
    'footer.cross-title': '🇬🇧 Free Online Tools:',

    /* Ad placeholders */
    'ad.label': 'Advertisement',
  }
};

/* ===== LANGUAGE DETECTION & PERSISTENCE ===== */
function detectLanguage() {
  const stored = localStorage.getItem('pseudo-lang');
  if (stored === 'fr' || stored === 'en') return stored;
  const navLang = navigator.language || navigator.userLanguage || '';
  if (navLang.startsWith('fr')) return 'fr';
  return 'en';
}

let currentLang = detectLanguage();

/* ===== TRANSLATION ENGINE ===== */
function t(key, vars = {}) {
  let text = (lang[currentLang] && lang[currentLang][key]) ||
             (lang.en && lang.en[key]) || key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  document.documentElement.lang = currentLang;
}

function setLanguage(langCode) {
  if (langCode !== 'fr' && langCode !== 'en') return;
  currentLang = langCode;
  localStorage.setItem('pseudo-lang', langCode);
  translatePage();
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === langCode);
  });
  // Dispatch event for generators
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: langCode } }));
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Set active language button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  translatePage();
});

/* ===== TOAST ===== */
function showToast(key) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = t(key);
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}
