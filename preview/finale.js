/* Pencil finale: an optional ending added without changing the original scene. */
(function () {
  'use strict';
  const reader = document.getElementById('reader');
  const letter = document.getElementById('plain');
  if (!reader || !letter || document.getElementById('pencil-finale')) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phrase = 'Спасибо, что ты есть';
  const section = document.createElement('section');
  section.id = 'pencil-finale';
  section.hidden = true;
  section.setAttribute('aria-label', 'Двое встречаются и обнимаются под падающим снегом');
  const snow = Array.from({length: 32}, (_, i) => {
    const x = (19 + i * 173) % 512;
    const y = (i * 73) % 310 - 310;
    const r = i % 4 === 0 ? 1.8 : i % 3 === 0 ? 1.2 : .8;
    const d = (6 + i % 6) + 's';
    const delay = -(i * .71 % 9) + 's';
    return '<circle class="paper-flake" cx="' + x + '" cy="' + y + '" r="' + r
      + '" style="--fall-time:' + d + ';--fall-delay:' + delay + ';--drift:' 
      + ((i % 5) * 4 - 8) + 'px"/>';
  }).join('');
  section.innerHTML =
    '<p class="pencil-words" aria-label="' + phrase + '"><span id="pencil-written"></span></p>'
    + '<svg class="pencil-stage" viewBox="0 0 520 330" role="img" aria-label="Карандашный рисунок: девушка и парень подходят друг к другу и обнимаются" xmlns="http://www.w3.org/2000/svg">'
    + '<g class="pencil-snow">' + snow + '</g>'
    + '<path class="pencil-ground" d="M18 303 Q160 300 260 305 T503 302"/>'
    + '<g class="pencil-figure pencil-girl" transform="translate(120 0)">'
    + '<g class="pencil-shift pencil-girl-shift">'
    + '<g class="pencil-pencil">'
    + '<path d="M-17 112 Q-28 91 -14 83 Q-8 73 4 78 Q23 76 24 99 Q29 117 20 141" />'
    + '<ellipse cx="0" cy="107" rx="18" ry="24"/>'
    + '<path d="M-16 96 Q-7 85 1 88 Q10 91 19 94 M18 108 L23 110 L18 113 M10 119 Q14 122 17 118"/>'
    + '<path d="M-24 149 Q-11 138 0 139 Q16 138 24 150 L30 240 Q0 248 -30 240 Z"/>'
    + '<path d="M-16 145 L0 158 L14 145 M-10 159 Q-2 166 4 159 M-12 179 Q0 185 12 178" />'
    + '<path class="pencil-rest-arms" d="M-24 153 Q-39 177 -35 209 L-27 223 M24 151 Q35 172 29 209 L22 222" />'
    + '<path class="pencil-hug-arms" d="M21 151 Q45 152 58 166 Q68 172 78 173 M-23 155 Q-8 173 18 174 Q38 179 56 177" />'
    + '<g class="pencil-walk-leg pencil-leg-a"><path d="M-13 243 Q-17 265 -18 284 L-19 294 L-33 296 Q-35 299 -29 300 L-11 300"/></g>'
    + '<g class="pencil-walk-leg pencil-leg-b"><path d="M12 244 Q10 265 13 288 L14 296 L26 298 Q31 301 23 301 L9 301"/></g>'
    + '<path d="M-31 241 Q0 247 30 241 M-10 191 L-10 213 M12 191 L12 213"/>'
    + '</g></g></g>'
    + '<g class="pencil-figure pencil-boy" transform="translate(396 0)">'
    + '<g class="pencil-shift pencil-boy-shift">'
    + '<g class="pencil-pencil">'
    + '<path d="M-23 96 Q-25 79 -12 78 Q1 70 13 78 Q25 75 24 94"/>'
    + '<ellipse cx="0" cy="106" rx="18" ry="24"/>'
    + '<path d="M-19 89 Q-7 80 1 84 Q9 78 20 89 M-19 109 L-25 111 L-18 113 M-16 119 Q-12 122 -8 119" />'
    + '<path d="M-24 150 Q-12 138 0 139 Q13 138 24 150 L30 249 Q1 256 -30 249 Z"/>'
    + '<path d="M-13 143 L0 164 L13 144 M0 164 L1 244 M-16 201 L-12 218 M16 201 L12 219"/>'
    + '<path class="pencil-rest-arms" d="M-24 156 Q-34 180 -30 211 L-22 221 M24 156 Q36 185 34 210 L25 222"/>'
    + '<path class="pencil-hug-arms" d="M-22 150 Q-46 155 -62 172 Q-74 183 -84 180 M22 150 Q5 165 -18 173 Q-38 178 -62 177"/>'
    + '<g class="pencil-walk-leg pencil-leg-a"><path d="M-15 253 L-17 285 L-23 296 Q-27 300 -18 300 L-5 300"/></g>'
    + '<g class="pencil-walk-leg pencil-leg-b"><path d="M15 253 L19 285 L26 297 Q29 300 19 300 L8 300"/></g>'
    + '<path d="M-29 250 Q0 254 30 250 M-13 169 L13 169"/>'
    + '</g></g></g></svg>';
  letter.after(section);

  let running = false, tasks = [], generation = 0;
  const words = section.querySelector('#pencil-written');
  function later(fn, ms) {
    const generationAtStart = generation;
    tasks.push(setTimeout(() => { if (running && generationAtStart === generation) fn(); }, ms));
  }
  function reset() {
    generation++;
    tasks.forEach(clearTimeout);
    tasks = [];
    running = false;
    words.textContent = '';
    section.className = '';
    section.hidden = true;
  }
  function start() {
    if (running) return;
    generation++;
    running = true;
    section.hidden = false;
    section.className = 'pencil-begun';
    // The existing letter finishes before this new ending begins.
    later(() => section.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'center'}), 360);
    if (reduced) {
      words.textContent = phrase;
      section.classList.add('pencil-show-girl', 'pencil-show-boy', 'pencil-meeting', 'pencil-hug');
      return;
    }
    for (let i = 1; i <= phrase.length; i++) {
      later(() => { words.textContent = phrase.slice(0, i); }, 510 + i * 105);
    }
    later(() => section.classList.add('pencil-show-girl'), 3150);
    later(() => section.classList.add('pencil-show-boy'), 4350);
    later(() => section.classList.add('pencil-meeting'), 5900);
    later(() => section.classList.add('pencil-hug'), 12600);
  }
  new MutationObserver(() => {
    if (reader.hidden || !reader.classList.contains('finished')) {
      if (running) reset();
    } else if (!running) start();
  }).observe(reader, {attributes: true, attributeFilter: ['class', 'hidden']});
})();
