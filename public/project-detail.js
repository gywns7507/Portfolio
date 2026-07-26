(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.visual-card'));
  var imageCards = cards.filter(function (card) {
    return card.querySelector('img.visual-image');
  });
  if (!imageCards.length) return;

  var lightbox = document.createElement('div');
  lightbox.className = 'visual-lightbox';
  lightbox.hidden = true;
  lightbox.innerHTML =
    '<div class="visual-lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="visual-lightbox-title">' +
      '<div class="visual-lightbox-image-wrap"><img class="visual-lightbox-image" alt=""></div>' +
      '<div class="visual-lightbox-copy">' +
        '<strong class="visual-lightbox-title" id="visual-lightbox-title"></strong>' +
        '<p class="visual-lightbox-desc"></p>' +
        '<button class="visual-lightbox-close" type="button" aria-label="닫기">×</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(lightbox);

  var img = lightbox.querySelector('.visual-lightbox-image');
  var title = lightbox.querySelector('.visual-lightbox-title');
  var desc = lightbox.querySelector('.visual-lightbox-desc');
  var close = lightbox.querySelector('.visual-lightbox-close');
  var lastFocus = null;

  function text(card, selector) {
    var el = card.querySelector(selector);
    return el ? el.textContent.trim() : '';
  }

  function open(card, source) {
    lastFocus = document.activeElement;
    img.src = source.currentSrc || source.src;
    img.alt = source.alt || '';
    title.textContent = text(card, '.visual-caption b') || source.alt || '시각화 자료';
    desc.textContent = text(card, '.visual-caption p');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus({ preventScroll: true });
  }

  function hide() {
    lightbox.hidden = true;
    img.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  imageCards.forEach(function (card) {
    var label = text(card, '.visual-caption b') || '시각화 자료';
    var sources = Array.prototype.slice.call(card.querySelectorAll('img.visual-image'));
    if (sources.length > 1) {
      sources.forEach(function (source, index) {
        source.classList.add('has-lightbox');
        source.setAttribute('role', 'button');
        source.setAttribute('tabindex', '0');
        source.setAttribute('aria-label', label + ' ' + (index + 1) + ' 크게 보기');
        source.addEventListener('click', function (event) {
          event.stopPropagation();
          open(card, source);
        });
        source.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.stopPropagation();
            open(card, source);
          }
        });
      });
      return;
    }

    var source = sources[0];
    card.classList.add('has-lightbox');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', label + ' 크게 보기');
    card.addEventListener('click', function () { open(card, source); });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(card, source);
      }
    });
  });

  close.addEventListener('click', hide);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) hide();
  });
  document.addEventListener('keydown', function (event) {
    if (!lightbox.hidden && event.key === 'Escape') hide();
  });
}());
