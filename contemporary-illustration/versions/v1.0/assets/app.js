'use strict';

const byId = (id) => document.getElementById(id);
const styleDialog = byId('style-dialog');
const zoomDialog = byId('zoom-dialog');
const stylePicker = byId('style-picker');
const result = byId('result');
const search = byId('search');
const gallery = byId('gallery-grid');
const fields = new Map();
const cardEntries = [];
let stylesById;
let activeStyle;
let detailStyle;
let zoomStyle;
let exampleSubject;
let activeCategory = '';
let language = 'ja';
let detailLanguage = 'ja';
const toastTimers = new WeakMap();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(text, className, action) {
  const node = element('button', className, text);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase();
}

function imageFor(art, options = {}) {
  const { preview, lazy = false, alt = '' } = options;
  const img = document.createElement('img');
  const [width, height] = art.image_dimensions;
  img.alt = alt;
  img.width = width;
  img.height = height;
  img.decoding = 'async';
  if (lazy) img.loading = 'lazy';
  if (preview) {
    const filename = art.id + '.webp';
    img.sizes = preview;
    img.srcset = './assets/previews/420/' + filename + ' 420w, ./assets/previews/760/' + filename + ' 760w';
    img.src = './assets/previews/420/' + filename;
  } else {
    img.src = './' + art.image_file;
  }
  return img;
}

function imageButton(art, title, style, options = {}) {
  const control = button('', options.preview ? 'card-image' : 'art-button', () => openZoom(art, title, style));
  control.setAttribute('aria-label', title + 'の画像を拡大');
  const alt = art.approved_image_observation_ja || art.correspondence_ja;
  const mark = element('span', 'zoom-icon', '+');
  mark.setAttribute('aria-hidden', 'true');
  control.append(imageFor(art, { ...options, alt }), mark);
  return control;
}

function renderFeatured() {
  const featured = [
    ['CI-30', '(max-width: 710px) 150px, (max-width: 1080px) 15vw, 180px'],
    ['CI-31', '(max-width: 710px) 315px, (max-width: 1080px) 29vw, 350px'],
  ];
  for (const [id, sizes] of featured) {
    const style = stylesById.get(id);
    const print = button('', 'feature-print', () => openDetail(style));
    const caption = element('span', 'feature-caption');
    caption.append(element('span', 'style-id', id), element('span', '', style.title_ja));
    const img = imageFor(style, { preview: sizes });
    if (id === 'CI-31') img.fetchPriority = 'high';
    print.append(img, caption);
    print.setAttribute('aria-label', style.title_ja + 'の画風詳細');
    byId('intro-art').append(print);
  }
}

function createCard(style, index) {
  const card = element('article', 'card');
  card.id = style.id;
  card.setAttribute('aria-labelledby', style.id + '-title');
  const sizes = '(max-width: 480px) 92vw, (max-width: 710px) 45vw, (max-width: 1080px) 30vw, (max-width: 1420px) 22vw, 311px';
  const copy = element('div', 'card-copy');
  const meta = element('p', 'card-meta');
  meta.append(element('span', 'style-id', style.id), element('span', '', style.category));
  const title = element('h3', '', style.title_ja);
  title.id = style.id + '-title';
  const english = element('p', 'english-title', style.title_en);
  english.lang = 'en';
  const details = button('詳細・拡大', 'text-button', () => openDetail(style));
  details.setAttribute('aria-label', style.title_ja + 'の詳細を見る');
  const use = button('この画風を選ぶ', 'text-button', () => useStyle(style));
  use.setAttribute('aria-label', style.title_ja + 'でプロンプトを作る');
  const actions = element('div', 'card-controls');
  actions.append(details, use);
  copy.append(meta, title, english, element('p', 'card-summary', style.summary), actions);
  const choose = button('', 'card-image', () => useStyle(style));
  choose.setAttribute('aria-label', style.title_ja + 'を選ぶ');
  choose.append(imageFor(style, { preview: sizes, lazy: index > 3, alt: style.approved_image_observation_ja }));
  card.append(choose, copy);
  const keywordText = [
    style.id, style.title_ja, style.title_en, style.category, style.summary, ...style.techniques,
    style.definition_ja, ...style.core_features.ja, ...style.core_features.en,
    style.style_prompt.ja, style.style_prompt.en,
  ].join(' ');
  return { card, category: style.category, keywords: normalize(keywordText) };
}

function filterGallery() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const { card, category, keywords } of cardEntries) {
    const visible = (!activeCategory || activeCategory === category) && terms.every((term) => keywords.includes(term));
    card.hidden = !visible;
    if (visible) matches++;
  }
  byId('match-count').textContent = matches + ' / ' + cardEntries.length + ' 画風';
  byId('no-matches').hidden = matches !== 0;
  byId('filters-reset').hidden = !activeCategory && !terms.length;
  for (const option of byId('categories').children) {
    option.setAttribute('aria-pressed', String(option.dataset.category === activeCategory));
  }
}

function makeGallery() {
  for (const category of ['', ...atlasData.categories]) {
    const filter = button(category || 'すべて', '', () => {
      activeCategory = category;
      if (!category) search.value = '';
      filterGallery();
    });
    filter.dataset.category = category;
    byId('categories').append(filter);
  }
  const cards = document.createDocumentFragment();
  atlasData.styles.forEach((style, index) => {
    const entry = createCard(style, index);
    cardEntries.push(entry);
    cards.append(entry.card);
  });
  gallery.append(cards);
  byId('loading-state').hidden = true;
  filterGallery();
}

const optionNames = {
  USAGE: { illustration: ['一枚のイラスト', 'standalone illustration'], poster: ['ポスター', 'poster'], cover: ['表紙', 'cover image'], sns: ['SNS投稿画像', 'social media image'], slide: ['スライド表紙', 'presentation title slide'] },
  COMPOSITION: { center: ['中央配置', 'centered composition'], thirds: ['三分割構図', 'rule-of-thirds composition'], symmetry: ['左右対称', 'bilateral symmetry'], 'negative-space': ['余白を広くとる', 'ample negative space'] },
};
const ratios = {'1:1':'正方形（1:1）','3:2':'横長（3:2）','16:9':'横長（16:9）','3:4':'縦長（3:4）','4:5':'縦長（4:5）','9:16':'縦長（9:16）'};
function makeFields() {
  const specs = [
    ['SUBJECT','主題・場面（必須）','textarea',null,true],
    ['USAGE','用途','select',Object.fromEntries(Object.entries(optionNames.USAGE).map(([k,v])=>[k,v[0]]))],
    ['ASPECT_RATIO','画面比率','select',ratios],
    ['COMPOSITION','構図','select',Object.fromEntries(Object.entries(optionNames.COMPOSITION).map(([k,v])=>[k,v[0]])),true],
    ['TITLE','入れたい文字（タイトル）（任意）','input',null,true],
    ['SUBTITLE','サブタイトル・キャッチコピー（任意）','input',null,true],
    ['EXTRA','追加の指定（任意）','textarea',null,true],
  ];
  for (const [key,labelText,tag,options,wide] of specs) {
    const field = element('label','field'+(wide?' field-wide':''));
    const label = element('span','',labelText);
    const input = element(tag);
    input.id = key.toLowerCase(); input.name = key;
    if(tag==='textarea') input.rows = 2;
    if(tag==='input') {input.type='text'; input.autocomplete='off';}
    if(key==='SUBJECT') input.required=true;
    if(key==='TITLE') input.placeholder='例：Lightning Talk 14th';
    if(key==='EXTRA') input.placeholder='例：青と白を基調に、夕暮れの街を背景にする';
    if(options) {
      const empty=element('option','','指定しない'); empty.value=''; input.append(empty);
      for(const [value,name] of Object.entries(options)) {const opt=element('option','',name); opt.value=value; input.append(opt);}
    }
    const hint=element('span','sr-only'); hint.id=input.id+'-hint'; input.setAttribute('aria-describedby',hint.id);
    field.append(label,input,hint); byId('studio-fields').append(field); fields.set(key,{input,hint});
  }
  for (const style of atlasData.styles) {
    const option = element('option', '', style.id + ' · ' + style.title_ja);
    option.value = style.id; stylePicker.append(option);
  }
}

function renderPrompt() {
  const v=Object.fromEntries([...fields].map(([key,{input}])=>[key,input.value.trim()]));
  const en=language==='en', i=en?1:0;
  const subject=v.SUBJECT || (en?'[Enter your subject or scene]':'［主題・場面を入力］');
  const options=[];
  if(v.USAGE) options.push((en?'Purpose: ':'用途：')+optionNames.USAGE[v.USAGE][i]);
  if(v.ASPECT_RATIO) options.push((en?'Aspect ratio: ':'画面比率：')+v.ASPECT_RATIO);
  if(v.COMPOSITION) options.push((en?'Composition: ':'構図：')+optionNames.COMPOSITION[v.COMPOSITION][i]);
  if(!options.length && !v.EXTRA) options.push(en?'Follow the Style for composition and format.':'構図・画面比率などはStyleに合わせる。');
  if(v.TITLE || v.SUBTITLE) {
    options.push(en?'Include the following exact text, legibly placed:':'次の文字を正確に、読みやすく配置する。');
    if(v.TITLE) options.push(en?'Title: “'+v.TITLE+'”':'タイトル：「'+v.TITLE+'」');
    if(v.SUBTITLE) options.push(en?'Subtitle: “'+v.SUBTITLE+'”':'サブタイトル：「'+v.SUBTITLE+'」');
  } else options.push(en?'No text, logos, or watermarks.':'文字・ロゴ・透かしは入れない。');
  if(v.EXTRA) options.push((en?'Additional direction: ':'追加の指定：')+v.EXTRA);
  result.lang=language;
  result.value=[(en?'Subject: ':'Subject（被写体・場面）: ')+subject,(en?'Style: ':'Style（表現）: ')+activeStyle.style_prompt[language],(en?'Options (optional):':'Options（任意）:')+'\n'+options.join('\n')].join('\n\n');
  byId('copy-result').disabled=!v.SUBJECT;
}

function updateToggles(id, currentLanguage) {
  for (const control of byId(id).querySelectorAll('button')) {
    control.setAttribute('aria-pressed', String(control.dataset.language === currentLanguage));
  }
}

function renderStudio() {
  stylePicker.value = activeStyle.id;
  for (const { card } of cardEntries) {
    if (card.id === activeStyle.id) card.setAttribute('aria-current', 'true');
    else card.removeAttribute('aria-current');
  }
  const subjectField=fields.get('SUBJECT');
  subjectField.input.placeholder=(language==='ja'?'例：':'Example: ')+activeStyle.example_subject[language];
  subjectField.hint.textContent='描きたいものや場面を入力してください。';
  const guidance = activeStyle.subject_guidance;
  byId('subject-guidance').hidden = !guidance;
  byId('guidance-text').textContent = guidance?.[language] || '';
  byId('guidance-text').lang = language;
  byId('active-style').textContent = language === 'ja' ? activeStyle.title_ja : activeStyle.title_en;
  byId('active-style').lang = language;
  byId('active-style-prompt').textContent = activeStyle.style_prompt[language];
  byId('active-style-prompt').lang = language;
  updateToggles('language-controls', language);
  renderPrompt();
}

function useStyle(style) {
  if (styleDialog.open) styleDialog.close();
  activeStyle = style;
  renderStudio();
  byId('studio-heading').focus({ preventScroll: true });
  byId('studio').scrollIntoView({ block: 'start' });
}

function loadExample(subject) {
  exampleSubject = subject;
  fields.get('SUBJECT').input.value = exampleSubject[language];
  renderPrompt();
  fields.get('SUBJECT').input.focus();
}

function renderDetailLanguage() {
  byId('detail-style-prompt').textContent = detailStyle.style_prompt[detailLanguage];
  byId('detail-style-prompt').lang = detailLanguage;
  updateToggles('detail-language', detailLanguage);
}

function listItems(values) {
  return values.map((value) => element('li', '', value));
}

function originalDisclosure(prompt) {
  const disclosure = element('details', 'source-disclosure');
  const original = element('pre', 'prompt-text', prompt);
  original.lang = 'ja';
  disclosure.append(element('summary', '', '補足作例の生成プロンプト原文'), original);
  disclosure.append(button('補足作例の生成原文をコピー', 'button secondary', () => copyText(prompt, original)));
  return disclosure;
}

function renderTrials(style) {
  const trials = atlasData.trial_examples.filter(({ style_id: id }) => id === style.id);
  byId('supplemental').hidden = trials.length === 0;
  const items = trials.map((trial) => {
    const item = element('article', 'trial-item');
    const text = element('div');
    text.append(
      element('h4', '', trial.subject_ja),
      element('p', 'trial-caption', trial.correspondence_ja),
      originalDisclosure(trial.generation_prompt),
    );
    item.append(imageButton(trial, trial.subject_ja, style, { lazy: true }), text);
    return item;
  });
  byId('supplemental-items').replaceChildren(...items);
}

function openDetail(style) {
  detailStyle = style;
  detailLanguage = language;
  byId('detail-category').textContent = style.id + ' · ' + style.category;
  byId('detail-title').textContent = style.title_ja;
  byId('detail-title-en').textContent = style.title_en;
  byId('detail-image').replaceChildren(imageButton(style, style.title_ja, style));
  byId('detail-caption').textContent = style.approved_image_observation_ja;
  byId('detail-definition').textContent = style.definition_ja;
  byId('detail-features').replaceChildren(...listItems(style.core_features.ja));
  byId('detail-techniques').replaceChildren(...listItems(style.techniques));
  byId('sample-details').open = false;
  byId('sample-prompt').textContent = style.sample_prompt;
  byId('detail-toast').textContent = '';
  renderDetailLanguage();
  renderTrials(style);
  styleDialog.showModal();
  styleDialog.scrollTop = 0;
}

function openZoom(art, title, style) {
  zoomStyle = style;
  byId('zoom-title').textContent = style.id + ' · ' + title;
  byId('zoom-detail').hidden = styleDialog.open;
  byId('zoom-stage').replaceChildren(imageFor(art, { alt: art.approved_image_observation_ja || art.correspondence_ja }));
  zoomDialog.showModal();
  zoomDialog.scrollTop = 0;
}

function notify(message) {
  const toast = byId(styleDialog.open ? 'detail-toast' : 'toast');
  clearTimeout(toastTimers.get(toast));
  toast.textContent = message;
  toastTimers.set(toast, setTimeout(() => { toast.textContent = ''; }, 3000));
}

async function copyText(text, target) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const previousFocus = document.activeElement;
    const helper = element('textarea', 'sr-only');
    helper.value = text;
    helper.readOnly = true;
    (styleDialog.open ? styleDialog : document.body).append(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      helper.remove();
      previousFocus?.focus({ preventScroll: true });
    }
    if (!copied) {
      if (target instanceof HTMLTextAreaElement) {
        target.select();
      } else {
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      notify('プロンプトを選択しました。端末のコピー操作をお使いください。');
      return;
    }
  }
  notify('コピーしました。');
}

function renderAbout() {
  const tested = atlasData.tested_style_ids;
  const untested = atlasData.styles.length - tested.length;
  byId('validation-scope').textContent =
    tested.length + '画風では、英語プロンプトを使い、各画風につき1つの別題材で生成を確認しました。残りの' +
    untested + '画風は同じ方法での生成検証を行っていません。映写機の2枚は個別のプロンプトによる補足作例です。';
  byId('validation-list').replaceChildren(...listItems(tested.map((id) => id + ' ' + stylesById.get(id).title_ja)));
}

function bindLanguageControls(id, changeLanguage) {
  for (const control of byId(id).querySelectorAll('button')) {
    control.addEventListener('click', () => changeLanguage(control.dataset.language));
  }
}

function bindControls() {
  search.addEventListener('input', filterGallery);
  byId('filters-reset').addEventListener('click', () => {
    activeCategory = '';
    search.value = '';
    filterGallery();
    search.focus();
  });
  stylePicker.addEventListener('change', () => {
    activeStyle = stylesById.get(stylePicker.value);
    renderStudio();
  });
  byId('prompt-form').addEventListener('submit', (event) => event.preventDefault());
  byId('studio-fields').addEventListener('input', (event) => {
    if (event.target === fields.get('SUBJECT').input) exampleSubject = undefined;
    renderPrompt();
  });
  byId('load-example').addEventListener('click', () => loadExample(activeStyle.example_subject));
  byId('load-guidance').addEventListener('click', () => loadExample(activeStyle.subject_guidance.example));
  byId('reset-inputs').addEventListener('click', () => {
    exampleSubject = undefined;
    for (const { input } of fields.values()) input.value = '';
    renderPrompt();
    fields.get('SUBJECT').input.focus();
  });
  bindLanguageControls('language-controls', (nextLanguage) => {
    language = nextLanguage;
    if (exampleSubject) fields.get('SUBJECT').input.value = exampleSubject[language];
    renderStudio();
  });
  bindLanguageControls('detail-language', (nextLanguage) => {
    detailLanguage = nextLanguage;
    renderDetailLanguage();
  });
  byId('studio-details').addEventListener('click', () => openDetail(activeStyle));
  byId('use-style').addEventListener('click', () => useStyle(detailStyle));
  byId('copy-result').addEventListener('click', () => copyText(result.value, result));
  byId('copy-style').addEventListener('click', () => copyText(detailStyle.style_prompt[detailLanguage], byId('detail-style-prompt')));
  byId('copy-sample').addEventListener('click', () => copyText(detailStyle.sample_prompt, byId('sample-prompt')));
  byId('zoom-detail').addEventListener('click', () => {
    zoomDialog.close();
    openDetail(zoomStyle);
  });
  styleDialog.querySelector('[data-close]').addEventListener('click', () => styleDialog.close());
  zoomDialog.querySelector('[data-close]').addEventListener('click', () => zoomDialog.close());
  zoomDialog.addEventListener('close', () => {
    if (!zoomDialog.open) byId('zoom-stage').replaceChildren();
  });
}

if (typeof atlasData === 'undefined') {
  byId('loading-state').textContent = '画風データを読み込めませんでした。サイトのファイルがそろっているか確認してください。';
} else {
  stylesById = new Map(atlasData.styles.map((style) => [style.id, style]));
  activeStyle = atlasData.styles[0];
  renderFeatured();
  makeGallery();
  makeFields();
  bindControls();
  renderStudio();
  renderAbout();
}
