/* =====================================
   Header: Hamburger Menu
===================================== */
const menuButton = document.querySelector('.js-header__menuButton');
const hamburgerContent = document.querySelector('.p-header__hamburgerContent');

if (menuButton && hamburgerContent) {
  // メニューの開閉処理
  const closeMenu = () => {
    menuButton.classList.remove('is-active');
    hamburgerContent.classList.remove('is-active');
    // 背景側のスクロールを解除
    document.body.classList.remove('is-menuOpen');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'メニューを開く');
  };

  menuButton.addEventListener('click', () => {
    const isActive = menuButton.classList.toggle('is-active');
    hamburgerContent.classList.toggle('is-active', isActive);
    // メニュー展開中は背景側のスクロールを禁止
    document.body.classList.toggle('is-menuOpen', isActive);
    menuButton.setAttribute('aria-expanded', isActive);
    menuButton.setAttribute(
      'aria-label',
      isActive ? 'メニューを閉じる' : 'メニューを開く'
    );
  });

  // Escapeキーでメニューを閉じる
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

/* =====================================
   Common: Clock (.p-dayAria__timeClock)
===================================== */
const clocks = document.querySelectorAll('.p-dayAria__timeClock');

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const currentTime = `${h}:${m}:${s}`;

  clocks.forEach((clock) => {
    clock.textContent = currentTime;
  });
}

updateClock();
setInterval(updateClock, 1000);

/* =====================================
   Main: Brand Logo Animation
===================================== */
const logo = document.querySelector('.p-brandLogo__svg');

if (logo) {
  // S・U・I のグループ
  const group1 = {
    S: logo.querySelector('#letter-S'),
    U: logo.querySelector('#letter-U'),
    I: logo.querySelector('#letter-I')
  };

  // T・D・O のグループ
  const group2 = {
    T: logo.querySelector('#letter-T'),
    D: logo.querySelector('#letter-D'),
    O: logo.querySelector('#letter-O')
  };

  // 各文字のカラー
  const colors = {
    S: '#FF8C00', // オレンジ
    U: '#FFD700', // 黄色
    I: '#87CEEB', // 水色
    T: '#FF8C00', // オレンジ
    D: '#FFD700', // 黄色
    O: '#87CEEB'  // 水色
  };

  // 全文字を黒に戻す
  const resetColor = () => {
    [...Object.values(group1), ...Object.values(group2)].forEach((letter) => {
      if (letter) {
        letter.style.fill = '#000000';
      }
    });
  };

  // S・U・I の色を変更
  const changeGroup1 = () => {
    resetColor();
    Object.entries(group1).forEach(([letter, element]) => {
      if (element) {
        element.style.fill = colors[letter];
      }
    });
  };

  // T・D・O の色を変更
  const changeGroup2 = () => {
    resetColor();
    Object.entries(group2).forEach(([letter, element]) => {
      if (element) {
        element.style.fill = colors[letter];
      }
    });
  };

  // アニメーションのパターン
  const animationPatterns = [
    resetColor,
    changeGroup1,
    changeGroup2
  ];

  let currentIndex = 0;

  // 1秒ごとにアニメーションを切り替える
  setInterval(() => {
    currentIndex = (currentIndex + 1) % animationPatterns.length;
    animationPatterns[currentIndex]();
  }, 2000);
}

/* =====================================
   Main: Fade Up Observer
===================================== */
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    // 画面の下端から15%ほど入ったタイミングで発火
    rootMargin: '0px 0px -15% 0px'
  });

  targets.forEach((target) => observer.observe(target));
});

/* =====================================
   Main: Feature projects Auto Slide
===================================== */
document.addEventListener('DOMContentLoaded', () => {
  const guidanceItems = document.querySelectorAll(
    '.p-featureProjects__guidance > div'
  );
  const imageItems = document.querySelectorAll(
    '.p-featureProjects__image--slider > .p-featureProjects__image--slide'
  );

  if (
    guidanceItems.length === 0 ||
    guidanceItems.length !== imageItems.length
  ) {
    console.error('テキストと画像の数が一致していません');
    return;
  }

  let currentIndex = 0;
  let imageIndex = 0;

  // 初期状態
  guidanceItems.forEach((item, index) => {
    item.classList.toggle('is-active', index === 0);
  });
  imageItems.forEach((item) => {
    item.classList.remove('is-removed');
  });

  function changeSlide() {
    // テキスト切り替え
    guidanceItems[currentIndex].classList.remove('is-active');
    currentIndex = (currentIndex + 1) % guidanceItems.length;
    guidanceItems[currentIndex].classList.add('is-active');

    // 画像を①→②→③の順番に消す
    const targetItem = imageItems[imageIndex];
    targetItem.classList.add('is-removed');
    imageIndex++;

    // 3枚すべて消えたら再表示
    if (imageIndex >= imageItems.length) {
      setTimeout(() => {
        imageItems.forEach((item) => {
          item.classList.remove('is-removed');
        });
        imageIndex = 0;
      }, 1000);
    }
  }

  setInterval(changeSlide, 5000);
});

/* =====================================
   Main: Journal Contents Carousel
===================================== */
const scrollBox = document.getElementById('scroll-box');
const prevBtn = document.getElementById('prevPage');
const nextBtn = document.getElementById('nextPage');
const step = 368;

prevBtn.addEventListener('click', () => {
  scrollBox.scrollBy({ left: -step, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  scrollBox.scrollBy({ left: step, behavior: 'smooth' });
});

/* =====================================
   Footer: Magnetic Icon
===================================== */
const footer = document.querySelector('.l-footer');
const magnetic = footer?.querySelector('.p-footer__magnetic');

if (footer && magnetic) {
  footer.addEventListener('mousemove', (e) => {
    const rect = magnetic.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // マウスと要素の中心との距離を計算
    const deltaX = (e.clientX - centerX) * 5.0;
    const deltaY = (e.clientY - centerY) * 5.0;

    magnetic.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  });

  footer.addEventListener('mouseleave', () => {
    magnetic.style.transform = 'translate(0, 0)';
  });
}

/* =====================================
   Responsive Scaling: Page
===================================== */
// PCレイアウトの基準幅
const baseWidth = 1600;

function updatePageScale() {
  const page = document.querySelector('.l-page');
  if (!page) return;

  const windowWidth = window.innerWidth;

  // 画面幅いっぱいに広げる要素
  const fullWidthElements = document.querySelectorAll(
    '.p-main__belt, .p-main__illustration'
  );

  // 768px以下はスマートフォン表示
  if (windowWidth <= 768) {
    page.style.zoom = '1';

    fullWidthElements.forEach((element) => {
      element.style.width = '';
      element.style.marginLeft = '';
      element.style.marginRight = '';
    });

    return;
  }

  // PCレイアウト全体の縮小率
  const scale = Math.min(windowWidth / baseWidth, 1);
  page.style.zoom = scale;

  // zoom後の表示幅が画面幅と一致するように計算
  const fullWidth = windowWidth / scale;

  // 1600pxの中央から左右へ広げる
  const offset = (baseWidth - fullWidth) / 2;

  fullWidthElements.forEach((element) => {
    element.style.width = `${fullWidth}px`;
    element.style.marginLeft = `${offset}px`;
    element.style.marginRight = '0';
  });
}

updatePageScale();
window.addEventListener('resize', updatePageScale);

/* =====================================
   Responsive Scaling: FV
===================================== */
function updateFVScale() {
  const fvSection = document.querySelector('.p-main__fvSection');
  const logoSection = document.querySelector('.p-main__logoSection');

  if (!fvSection || !logoSection) return;

  const baseWidth = 768;
  const viewportWidth = document.documentElement.clientWidth;

  // ロゴはCSS側で比率維持縮小させるためzoomを解除
  logoSection.style.zoom = '';

  if (viewportWidth > 768) {
    fvSection.style.zoom = '';
    return;
  }

  const scale = viewportWidth / baseWidth;
  fvSection.style.zoom = String(scale);
}

updateFVScale();
window.addEventListener('resize', updateFVScale);

/* =====================================
   Responsive Scaling: Sections
===================================== */
function updateSectionScale() {
  const sections = document.querySelectorAll(
    '.p-ourStatement, .p-featureProjects, .p-ourService, .p-journalContents'
  );

  const baseWidth = 768;
  const viewportWidth = document.documentElement.clientWidth;

  sections.forEach((section) => {
    const isJournal = section.classList.contains('p-journalContents');

    if (viewportWidth > baseWidth) {
      section.style.zoom = '';
      section.style.width = '';
      section.style.maxWidth = '';
      return;
    }

    const scale = viewportWidth / baseWidth;
    section.style.zoom = String(scale);

    if (isJournal) {
      section.style.width = '';
      section.style.maxWidth = '';
    } else {
      section.style.width = `${baseWidth}px`;
      section.style.maxWidth = 'none';
    }
  });
}

updateSectionScale();
window.addEventListener('resize', updateSectionScale);