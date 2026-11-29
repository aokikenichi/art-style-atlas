'use strict';

const byId = id => document.getElementById(id);
const form = byId('prompt-form');
const dialog = byId('style-dialog');
const representativeDetails = byId('representative-details');
const languageButtons = [...document.querySelectorAll('[data-language]')];

const examplesEn = [
  'Hands pulling a rope, with a forearm pressed against a workbench',
  'A construction tarp lifting in a strong wind',
  'An evening entryway where a fallen glove overlaps the shape of a shoe',
  'The shadow of a spinning scrap of paper seen through a perforated metal plate',
  'A barbershop at dusk seen across a wet sidewalk',
  'Cracks, salt, and rust layered on a coastal handrail',
  'A greenhouse glowing white in fog',
  'A twisted, dried corn husk',
  'Terraced fields seen from a limestone plateau',
  'A diner owner cleaning up before closing',
  'A pedestrian pushing a glass door just as a diagonal shadow crosses it',
  'A newsstand and pedestrians across the street seen through bus shelter glass',
  'A blue wall at a water station with a small orange valve',
  'An alley of late-night laundries shortly before closing',
  'A friend offering a drink in a dim karaoke room',
  'The profile of a man sketching beside a window',
  'A street-corner bus stop where midday sun meets the shadow of a deep awning',
  'People assembling stalls at a summer festival in the 1970s',
  'A travel bag on the floor and a cat after coming home',
  'Station stairs and the faint traces of passing commuters',
  'Fern fronds and grass seed heads',
  'A seated gardener beside a greenhouse window',
  'A bright pasture and hedges under a dark sky',
  'Carnival lights dragged diagonally across a night scene',
  'A double exposure of riverside reeds inside the outline of a hand',
  'A thin red light trail along a forest road at night',
  'A breakdancer’s footwork viewed from near the ground',
  'A long jumper crossing the frame at a track and field stadium',
  'A clump of flour breaking apart in midair',
  'The outer texture and inner seeds of a cut-open poppy pod',
  'An old key beside a window at night with streetlights beyond',
  'A white pleated dress against the layers of a stone quarry',
  'A chest-up portrait of a seated older man looking to the side',
  'A fashion scene with a giant paper moon and a silver jacket',
  'Secondhand denim and rubber boots on the stairs of an apartment building',
  'Pale mint eye makeup against an off-white background',
  'A horticulturist in a greenhouse with rows of seedlings and watering tools',
  'Outdoor salsa dancers and spectators keeping time in a plaza',
  'A small polished brass lamp',
  'Roasted figs and their juice on a ceramic dish',
  'A drainage channel separating the edge of a housing development from farmland',
  'Six bus shelters from different towns',
  'A stone railway station concourse with repeating arches',
  'A lone post in a foggy lake',
  'Fields at different stages of harvest divided by narrow paths',
  'Shoreline pebbles and overhanging branches in a mountain lake',
  'A mountain hut roof and a star field above the ridge',
  'An illuminated airport passageway late at night',
  'An open bag in an empty sitting room and a figure paused in the hallway',
  'Cargo cranes in a harbor and people walking along the quay',
];

const optionNames = {
  usage: {
    photo: ['一枚の写真', 'standalone photograph'],
    poster: ['ポスター', 'poster'],
    cover: ['表紙', 'cover image'],
    sns: ['SNS投稿画像', 'social media image'],
    slide: ['スライド表紙', 'presentation title slide'],
  },
  composition: {
    center: ['中央配置', 'centered composition'],
    thirds: ['三分割構図', 'rule-of-thirds composition'],
    symmetry: ['左右対称', 'bilateral symmetry'],
    'negative-space': ['余白を広くとる', 'ample negative space'],
  },
};

let selected;
let language = 'ja';
let activeCategory = '';
let dialogStyle;
let galleryCards = [];

function normalize(text) {
  return text.normalize('NFKC').toLocaleLowerCase();
}

function styleTemplate(style, lang) {
  const [subject, expression, options] = style.prompts['reusable_' + lang].split('\n');
  return {
    subjectLabel: subject.slice(0, subject.indexOf(':') + 1),
    styleLine: expression,
    styleText: expression.slice(expression.indexOf(':') + 1).trimStart(),
    optionsLabel: options.slice(0, options.indexOf(':') + 1),
  };
}

function promptOptions(input, lang) {
  const options = [];
  const english = lang === 'en';
  const index = english ? 1 : 0;
  if (input.usage) {
    options.push(english ? 'Purpose: ' + optionNames.usage[input.usage][index] : '用途：' + optionNames.usage[input.usage][index]);
  }
  if (input.ratio) options.push((english ? 'Aspect ratio: ' : '画面比率：') + input.ratio);
  if (input.composition) {
    options.push(english ? 'Composition: ' + optionNames.composition[input.composition][index] : '構図：' + optionNames.composition[input.composition][index]);
  }

  // When there are no overrides, retain the photographic treatment from the template.
  if (!options.length && !input.extra) {
    options.push(english ? 'Follow the Style for composition and format.' : '構図・画面比率などはStyleに合わせる。');
  }
  if (input.title || input.subtitle) {
    options.push(english ? 'Include the following exact text, legibly placed:' : '次の文字を正確に、読みやすく配置する。');
    if (input.title) options.push(english ? 'Title: “' + input.title + '”' : 'タイトル：「' + input.title + '」');
    if (input.subtitle) options.push(english ? 'Subtitle: “' + input.subtitle + '”' : 'サブタイトル：「' + input.subtitle + '」');
  } else {
    options.push(english ? 'No text, logos, or watermarks.' : '文字・ロゴ・透かしは入れない。');
  }
  if (input.extra) options.push((english ? 'Additional direction: ' : '追加の指定：') + input.extra);
  return options.join('\n');
}

function renderPrompt() {
  if (!selected) return;

  const input = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
  const template = styleTemplate(selected, language);
  const subject = input.subject || (language === 'ja' ? '［主題・場面を入力］' : '[Enter your subject or scene]');
  byId('selected-title').textContent = language === 'ja' ? selected.name_ja : selected.name_en;
  byId('selected-title').lang = language;
  byId('style-block').textContent = template.styleText;
  byId('style-block').lang = language;
  byId('result').lang = language;
  byId('result').value = [
    template.subjectLabel + ' ' + subject,
    template.styleLine,
    template.optionsLabel + '\n' + promptOptions(input, language),
  ].join('\n\n');
  byId('copy').disabled = !input.subject;
  byId('copy-status').textContent = '';
}

function makeCard(style, index) {
  const card = byId('style-card').content.firstElementChild.cloneNode(true);
  const choose = card.querySelector('.style-select');
  choose.setAttribute('aria-label', style.name_ja + 'を選ぶ');
  choose.addEventListener('click', () => selectStyle(style, true));

  const detail = card.querySelector('.card-detail');
  detail.setAttribute('aria-label', style.name_ja + 'の詳細・拡大');
  detail.addEventListener('click', () => showDetails(style));

  const photo = card.querySelector('img');
  photo.src = './' + style.image.path;
  photo.width = style.image.width;
  photo.height = style.image.height;
  photo.alt = style.review.image_observation || style.name_ja + 'の代表写真';
  photo.loading = index < 10 ? 'eager' : 'lazy';

  card.querySelector('strong').textContent = style.name_ja;
  card.querySelector('.card-en').textContent = style.name_en;
  card.dataset.styleId = style.id;

  const keywords = normalize([
    style.id, style.category, style.name_ja, style.name_en, style.definition,
    style.visual_elements, style.invariants, styleTemplate(style, 'en').styleText,
  ].join(' '));
  return { card, choose, style, keywords, marker: card.querySelector('.selected-marker') };
}

function filterGallery() {
  const terms = normalize(byId('search').value).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { card, style, keywords } of galleryCards) {
    card.hidden = (activeCategory !== '' && style.category !== activeCategory) ||
      !terms.every(term => keywords.includes(term));
    if (!card.hidden) count += 1;
  }
  byId('count').textContent = count + ' / ' + galleryCards.length + ' Styles';
  const message = byId('gallery-message');
  message.textContent = count ? '' : '該当する写真スタイルがありません。検索語やカテゴリを変えてお試しください。';
  message.hidden = count > 0;
}

function selectStyle(style, jumpToForm) {
  selected = style;
  for (const entry of galleryCards) {
    const isSelected = entry.style === selected;
    entry.choose.setAttribute('aria-pressed', String(isSelected));
    entry.marker.hidden = !isSelected;
  }
  renderPrompt();
  if (jumpToForm) {
    byId('workspace').focus({ preventScroll: true });
    byId('workspace').scrollIntoView({ block: 'start' });
  }
}

function setZoom(zoomed) {
  dialog.classList.toggle('zoomed', zoomed);
  const label = zoomed ? '拡大を戻す' : '写真を拡大';
  byId('zoom').setAttribute('aria-pressed', String(zoomed));
  byId('zoom').setAttribute('aria-label', zoomed ? label : '代表写真を拡大');
  byId('zoom-control').setAttribute('aria-pressed', String(zoomed));
  byId('zoom-control').textContent = label;
}

function showDetails(style, openPrompt = false) {
  dialogStyle = style;
  setZoom(false);
  byId('detail-title').textContent = style.name_ja;
  byId('detail-en').textContent = style.name_en;
  byId('detail-category').textContent = style.category;
  byId('detail-definition').textContent = style.definition;
  byId('detail-elements').textContent = style.visual_elements;
  byId('detail-distinction').textContent = style.distinction;
  byId('detail-invariants').textContent = style.invariants;

  const photo = byId('detail-image');
  photo.src = './' + style.image.path;
  photo.width = style.image.width;
  photo.height = style.image.height;
  photo.alt = style.review.image_observation || style.name_ja + 'の代表写真';

  const original = byId('representative-prompt');
  original.lang = style.prompts.representative_language;
  original.textContent = style.prompts.representative;
  byId('representative-language').textContent = '実行時の原文（' + (original.lang === 'ja' ? '日本語' : '英語') + '）';
  representativeDetails.open = openPrompt;
  dialog.showModal();
  dialog.scrollTop = 0;
  if (openPrompt) {
    representativeDetails.querySelector('summary').focus({ preventScroll: true });
    representativeDetails.scrollIntoView({ block: 'end' });
  }
}

async function copyPrompt() {
  const result = byId('result');
  const text = result.value;
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    result.focus();
    result.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      // Keep the prompt selected so it can be copied manually.
    }
  }
  if (result.value === text) {
    byId('copy-status').textContent = copied ? 'コピーしました。' : '選択したプロンプトを手動でコピーしてください。';
  }
}

async function start() {
  const response = await fetch('./styles.json');
  if (!response.ok) throw new Error('styles.json: HTTP ' + response.status);
  const data = await response.json();
  const byStyleId = new Map(data.styles.map(style => [style.id, style]));
  galleryCards = data.gallery_order.map((id, index) => makeCard(byStyleId.get(id), index));
  byId('styles').replaceChildren(...galleryCards.map(entry => entry.card));

  const buttons = ['', ...data.categories].map(category => {
    const button = document.createElement('button');
    button.className = 'category';
    button.type = 'button';
    button.textContent = category || 'すべて';
    button.setAttribute('aria-pressed', String(category === activeCategory));
    button.addEventListener('click', () => {
      activeCategory = category;
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      filterGallery();
    });
    return button;
  });
  byId('categories').replaceChildren(...buttons);
  filterGallery();
  selectStyle(galleryCards[0].style, false);
  byId('workspace').hidden = false;
}

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    language = button.dataset.language;
    for (const other of languageButtons) other.setAttribute('aria-pressed', String(other === button));
    renderPrompt();
  });
}

form.addEventListener('input', renderPrompt);
form.addEventListener('submit', event => event.preventDefault());
byId('reset').addEventListener('click', () => {
  form.reset();
  renderPrompt();
});
byId('search').addEventListener('input', filterGallery);
byId('example').addEventListener('click', () => {
  const number = Number(selected.id.slice(2));
  byId('subject').value = language === 'ja' ? selected.review.alternate_subject_ja : examplesEn[number - 1];
  renderPrompt();
});

byId('copy').addEventListener('click', copyPrompt);
byId('show-original').addEventListener('click', () => showDetails(selected, true));
byId('use-style').addEventListener('click', () => {
  dialog.close();
  selectStyle(dialogStyle, true);
});
for (const id of ['zoom', 'zoom-control']) {
  byId(id).addEventListener('click', () => setZoom(!dialog.classList.contains('zoomed')));
}

start().catch(error => {
  console.error('写真スタイルの読み込みに失敗しました。', error);
  byId('gallery-message').textContent = location.protocol === 'file:'
    ? '写真スタイルを読み込むには、GitHub PagesまたはREADMEのローカルサーバーから開いてください。'
    : '写真スタイルを読み込めませんでした。ページを再読み込みしてください。';
  byId('gallery-message').hidden = false;
});
