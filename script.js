<<<<<<< HEAD
/**
 * КлиматПро Алматы — script.js
 * Функциональность:
 *  1. Sticky header + класс scrolled
 *  2. Бургер-меню (мобильное)
 *  3. Активный пункт меню при скролле (Intersection Observer)
 *  4. Плавная прокрутка (Smooth scroll через href="#...")
 *  5. Валидация формы заявки
 *  6. Модальное окно успеха
 *  7. Анимация появления элементов при скролле
 */

document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     1. STICKY HEADER — добавляем тень при скролле
     ============================================= */
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // запуск при загрузке


  /* =============================================
     2. БУРГЕР-МЕНЮ
     ============================================= */
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('active');
    nav.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    // Блокируем скролл страницы когда меню открыто
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Закрываем меню при клике по ссылке
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Закрываем меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('active');
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });


  /* =============================================
     3. АКТИВНЫЙ ПУНКТ МЕНЮ ПРИ СКРОЛЛЕ
     ============================================= */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-50% 0px -50% 0px', // срабатывает когда секция на середине экрана
    }
  );

  sections.forEach(sec => sectionObserver.observe(sec));

  // CSS для активного пункта навигации (добавляем динамически)
  const activeStyle = document.createElement('style');
  activeStyle.textContent = `.nav__link.active { background: var(--clr-primary-l); color: var(--clr-primary); }`;
  document.head.appendChild(activeStyle);


  /* =============================================
     4. ПЛАВНАЯ ПРОКРУТКА
     Браузеры с scroll-behavior: smooth обрабатывают это
     через CSS, но добавим JS-фолбэк для offset шапки
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header.offsetHeight;
      const targetOffset = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;

      window.scrollTo({ top: targetOffset, behavior: 'smooth' });
    });
  });


  /* =============================================
     5. ВАЛИДАЦИЯ ФОРМЫ ЗАЯВКИ
     ============================================= */
  const form      = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const phoneInput= document.getElementById('phone');
  const nameError = document.getElementById('nameError');
  const phoneError= document.getElementById('phoneError');

  /**
   * Проверяет поле на пустоту
   * @param {HTMLInputElement} field
   * @param {HTMLElement} errorEl
   * @param {string} message
   * @returns {boolean}
   */
  function validateRequired(field, errorEl, message) {
    if (!field.value.trim()) {
      showError(field, errorEl, message);
      return false;
    }
    clearError(field, errorEl);
    return true;
  }

  /**
   * Проверяет формат телефона (Казахстан / РФ)
   * Допустимые форматы: +7XXXXXXXXXX, 8XXXXXXXXXX, 7XXXXXXXXXX
   * @param {HTMLInputElement} field
   * @param {HTMLElement} errorEl
   * @returns {boolean}
   */
  function validatePhone(field, errorEl) {
    const raw     = field.value.trim();
    const cleaned = raw.replace(/[\s\-\(\)]/g, ''); // убираем пробелы, тире, скобки
    const pattern = /^(\+7|7|8)\d{10}$/;

    if (!raw) {
      showError(field, errorEl, 'Введите номер телефона');
      return false;
    }

    if (!pattern.test(cleaned)) {
      showError(field, errorEl, 'Введите корректный номер (+7 XXX XXX XX XX)');
      return false;
    }

    clearError(field, errorEl);
    return true;
  }

  function showError(field, errorEl, message) {
    field.classList.add('error');
    errorEl.textContent = message;
  }

  function clearError(field, errorEl) {
    field.classList.remove('error');
    errorEl.textContent = '';
  }

  // Валидация в реальном времени (при вводе)
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) clearError(nameInput, nameError);
  });

  phoneInput.addEventListener('input', () => {
    const cleaned = phoneInput.value.replace(/[\s\-\(\)]/g, '');
    const pattern = /^(\+7|7|8)\d{10}$/;
    if (pattern.test(cleaned)) clearError(phoneInput, phoneError);
  });

  // Отправка формы
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid  = validateRequired(nameInput,  nameError,  'Введите ваше имя');
    const isPhoneValid = validatePhone(phoneInput, phoneError);

    if (!isNameValid || !isPhoneValid) return;

    // Имитация отправки (заглушка — без реального запроса)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled   = true;
    submitBtn.textContent = '⏳ Отправляем...';

    setTimeout(() => {
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Отправить заявку';
      form.reset();
      openModal();
    }, 1200);
  });


  /* =============================================
     6. МОДАЛЬНОЕ ОКНО УСПЕХА
     ============================================= */
  const modal      = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');

  function openModal() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  // Закрытие по клику на оверлей
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });


  /* =============================================
     7. АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ПРИ СКРОЛЛЕ
     ============================================= */
  const animElements = document.querySelectorAll(
    '.service-card, .step, .advantage, .gallery-card, .review-card, .section-head'
  );

  // Добавляем начальные стили через JS чтобы не нарушать отображение при отключенном JS
  const animStyle = document.createElement('style');
  animStyle.textContent = `
    .anim-ready {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity .5s ease, transform .5s ease;
    }
    .anim-ready.anim-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(animStyle);

  animElements.forEach(el => el.classList.add('anim-ready'));

  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Стаггер-анимация для карточек в ряду
          const siblings = Array.from(entry.target.parentElement.children);
          const index    = siblings.indexOf(entry.target);

          setTimeout(() => {
            entry.target.classList.add('anim-visible');
          }, index * 80); // задержка 80ms между элементами

          animObserver.unobserve(entry.target); // наблюдаем один раз
        }
      });
    },
    { threshold: 0.1 }
  );

  animElements.forEach(el => animObserver.observe(el));

}); // end DOMContentLoaded
=======
/**
 * КлиматПро Алматы — script.js
 * Функциональность:
 *  1. Sticky header + класс scrolled
 *  2. Бургер-меню (мобильное)
 *  3. Активный пункт меню при скролле (Intersection Observer)
 *  4. Плавная прокрутка (Smooth scroll через href="#...")
 *  5. Валидация формы заявки
 *  6. Модальное окно успеха
 *  7. Анимация появления элементов при скролле
 */

document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     1. STICKY HEADER — добавляем тень при скролле
     ============================================= */
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // запуск при загрузке


  /* =============================================
     2. БУРГЕР-МЕНЮ
     ============================================= */
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('active');
    nav.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    // Блокируем скролл страницы когда меню открыто
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Закрываем меню при клике по ссылке
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Закрываем меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('active');
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });


  /* =============================================
     3. АКТИВНЫЙ ПУНКТ МЕНЮ ПРИ СКРОЛЛЕ
     ============================================= */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-50% 0px -50% 0px', // срабатывает когда секция на середине экрана
    }
  );

  sections.forEach(sec => sectionObserver.observe(sec));

  // CSS для активного пункта навигации (добавляем динамически)
  const activeStyle = document.createElement('style');
  activeStyle.textContent = `.nav__link.active { background: var(--clr-primary-l); color: var(--clr-primary); }`;
  document.head.appendChild(activeStyle);


  /* =============================================
     4. ПЛАВНАЯ ПРОКРУТКА
     Браузеры с scroll-behavior: smooth обрабатывают это
     через CSS, но добавим JS-фолбэк для offset шапки
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header.offsetHeight;
      const targetOffset = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;

      window.scrollTo({ top: targetOffset, behavior: 'smooth' });
    });
  });


  /* =============================================
     5. ВАЛИДАЦИЯ ФОРМЫ ЗАЯВКИ
     ============================================= */
  const form      = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const phoneInput= document.getElementById('phone');
  const nameError = document.getElementById('nameError');
  const phoneError= document.getElementById('phoneError');

  /**
   * Проверяет поле на пустоту
   * @param {HTMLInputElement} field
   * @param {HTMLElement} errorEl
   * @param {string} message
   * @returns {boolean}
   */
  function validateRequired(field, errorEl, message) {
    if (!field.value.trim()) {
      showError(field, errorEl, message);
      return false;
    }
    clearError(field, errorEl);
    return true;
  }

  /**
   * Проверяет формат телефона (Казахстан / РФ)
   * Допустимые форматы: +7XXXXXXXXXX, 8XXXXXXXXXX, 7XXXXXXXXXX
   * @param {HTMLInputElement} field
   * @param {HTMLElement} errorEl
   * @returns {boolean}
   */
  function validatePhone(field, errorEl) {
    const raw     = field.value.trim();
    const cleaned = raw.replace(/[\s\-\(\)]/g, ''); // убираем пробелы, тире, скобки
    const pattern = /^(\+7|7|8)\d{10}$/;

    if (!raw) {
      showError(field, errorEl, 'Введите номер телефона');
      return false;
    }

    if (!pattern.test(cleaned)) {
      showError(field, errorEl, 'Введите корректный номер (+7 XXX XXX XX XX)');
      return false;
    }

    clearError(field, errorEl);
    return true;
  }

  function showError(field, errorEl, message) {
    field.classList.add('error');
    errorEl.textContent = message;
  }

  function clearError(field, errorEl) {
    field.classList.remove('error');
    errorEl.textContent = '';
  }

  // Валидация в реальном времени (при вводе)
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) clearError(nameInput, nameError);
  });

  phoneInput.addEventListener('input', () => {
    const cleaned = phoneInput.value.replace(/[\s\-\(\)]/g, '');
    const pattern = /^(\+7|7|8)\d{10}$/;
    if (pattern.test(cleaned)) clearError(phoneInput, phoneError);
  });

  // Отправка формы
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid  = validateRequired(nameInput,  nameError,  'Введите ваше имя');
    const isPhoneValid = validatePhone(phoneInput, phoneError);

    if (!isNameValid || !isPhoneValid) return;

    // Имитация отправки (заглушка — без реального запроса)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled   = true;
    submitBtn.textContent = '⏳ Отправляем...';

    setTimeout(() => {
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Отправить заявку';
      form.reset();
      openModal();
    }, 1200);
  });


  /* =============================================
     6. МОДАЛЬНОЕ ОКНО УСПЕХА
     ============================================= */
  const modal      = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');

  function openModal() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  // Закрытие по клику на оверлей
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });


  /* =============================================
     7. АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ПРИ СКРОЛЛЕ
     ============================================= */
  const animElements = document.querySelectorAll(
    '.service-card, .step, .advantage, .gallery-card, .review-card, .section-head'
  );

  // Добавляем начальные стили через JS чтобы не нарушать отображение при отключенном JS
  const animStyle = document.createElement('style');
  animStyle.textContent = `
    .anim-ready {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity .5s ease, transform .5s ease;
    }
    .anim-ready.anim-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(animStyle);

  animElements.forEach(el => el.classList.add('anim-ready'));

  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Стаггер-анимация для карточек в ряду
          const siblings = Array.from(entry.target.parentElement.children);
          const index    = siblings.indexOf(entry.target);

          setTimeout(() => {
            entry.target.classList.add('anim-visible');
          }, index * 80); // задержка 80ms между элементами

          animObserver.unobserve(entry.target); // наблюдаем один раз
        }
      });
    },
    { threshold: 0.1 }
  );

  animElements.forEach(el => animObserver.observe(el));

}); // end DOMContentLoaded
>>>>>>> fe6d7398700c9a1c226b8d227fbedfad984d736a
