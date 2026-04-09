const pageLoadingManager = {
  minVisibleMs: 450,
  fallbackMs: 9000,
  startTime: Date.now(),
  isHidden: false,
  isInitialized: false,

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;

    window.addEventListener('load', () => this.hide(), { once: true });
    window.addEventListener('pageshow', () => this.hide(), { once: true });
    window.setTimeout(() => this.hide(), this.fallbackMs);

    if (document.readyState === 'complete') {
      this.hide();
    }
  },

  hide() {
    if (this.isHidden) return;

    const finishHide = () => {
      if (this.isHidden) return;

      const body = document.body;
      if (!body) return;

      this.isHidden = true;
      body.classList.remove('app-loading');

      window.setTimeout(() => {
        const overlay = document.getElementById('pageLoadingOverlay');
        if (overlay) {
          overlay.remove();
        }
      }, 320);
    };

    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => this.hide(), { once: true });
      return;
    }

    const elapsed = Date.now() - this.startTime;
    const remaining = Math.max(0, this.minVisibleMs - elapsed);
    window.setTimeout(finishHide, remaining);
  }
};

pageLoadingManager.init();

$(document).ready(() => {
  window.wizardManager = new WizardManager();
});

class WizardManager {
  constructor() {
    this.$form = $('#saddleForm');
    if (!this.$form.length) return;

    this.currentStep = 1;
    this.totalSteps = 7;
    this.sectionGroups = [
      [0],
      [1],
      [2],
      [3],
      [4],
      [5, 6],
      [7]
    ];

    this.steps = [
      {
        id: 1,
        label: 'Customer Info',
        labelPt: 'Cliente',
        sub: 'Name, phone, email',
        subPt: 'Nome, telefone, email',
        desc: 'Start with the contact details and delivery information for this saddle.',
        descPt: 'Comece com os dados de contato e entrega para esta sela.'
      },
      {
        id: 2,
        label: 'Saddle Specs',
        labelPt: 'Especificacoes',
        sub: 'Build, tree, gullet',
        subPt: 'Modelo, armacao, gullet',
        desc: 'Define the structure, fit and base construction before styling.',
        descPt: 'Defina a estrutura, o encaixe e a base antes de entrar no estilo.'
      },
      {
        id: 3,
        label: 'Design',
        labelPt: 'Personalizacao',
        sub: 'Skirt, fender, seat',
        subPt: 'Aba, paralama, assento',
        desc: 'Shape the look and riding feel with the main visual options.',
        descPt: 'Modele a aparencia e a pilotagem com as principais escolhas visuais.'
      },
      {
        id: 4,
        label: 'Tooling',
        labelPt: 'Bordado',
        sub: 'Leather & patterns',
        subPt: 'Couro e padroes',
        desc: 'Choose tooled coverage, leather tones and pattern details.',
        descPt: 'Escolha a cobertura, os tons de couro e os detalhes do bordado.'
      },
      {
        id: 5,
        label: 'Lining & Rigging',
        labelPt: 'Forro & Rigging',
        sub: 'Lining, rigging',
        subPt: 'Forro e argolas',
        desc: 'Finish the saddle base with the right lining and rigging setup.',
        descPt: 'Finalize a base da sela com o forro e as argolas corretas.'
      },
      {
        id: 6,
        label: 'Accessories',
        labelPt: 'Acessorios',
        sub: 'Stitching, studs',
        subPt: 'Tenteado e tachas',
        desc: 'Add finishing accents, stitching details and accessories.',
        descPt: 'Adicione acabamentos, tenteado, tachas e acessorios.'
      },
      {
        id: 7,
        label: 'Finish & PDF',
        labelPt: 'Revisao & PDF',
        sub: 'Conchos, payment',
        subPt: 'Conchos e pagamento',
        desc: 'Review the final options, payment details and export the order.',
        descPt: 'Revise as escolhas finais, o pagamento e exporte o pedido.'
      }
    ];

    this._init();
  }

  _init() {
    this._buildLayout();
    this._groupSections();
    this._decorateHeader();
    this._addNavButtons();
    this._bindEvents();
    this._initSummary();
    this._showStep(1, { scroll: false });
    document.dispatchEvent(new CustomEvent('wizardReady'));
  }

  _buildLayout() {
    const stepperItems = this.steps.map((step) => `
      <button type="button" class="wizard-step-nav" data-step="${step.id}" title="${this._getStepLabel(step)}">
        <span class="step-bubble">${step.id}</span>
        <span class="step-info">
          <span class="step-lbl">${this._getStepLabel(step)}</span>
          <span class="step-sub">${this._getStepSub(step)}</span>
        </span>
        <span class="step-tick">✓</span>
      </button>
    `).join('');

    const stepperHtml = `
      <nav class="wizard-stepper" id="wizardStepper" aria-label="${this._t('stepperAria')}">
        <div class="wizard-mobile-sheet-head">
          <h3>Tomahawk</h3>
          <button type="button" class="wizard-mobile-close" id="wizardMobileClose">${this._t('close')}</button>
        </div>
        <div class="wizard-mobile-brand-card">
          <span>${this._t('studioKicker')}</span>
          <strong>${this._t('studioTitle')}</strong>
          <p>${this._t('studioDescription')}</p>
        </div>
        <div class="wizard-mobile-sheet-summary">
          <div class="wizard-mobile-language-slot" id="wizardMobileLanguageSlot"></div>
          <div class="wizard-mobile-meta-card">
            <span class="wizard-mobile-meta-label">${this._t('stepLabel')}</span>
            <strong id="wizardStepIndicatorMobile">${this._t('stepOf', { current: 1, total: this.totalSteps })}</strong>
          </div>
          <div class="wizard-mobile-meta-card">
            <span class="wizard-mobile-meta-label">${this._t('heroNoteLabel')}</span>
            <strong id="wizardCurrentStepTitleMobile">${this._getStepLabel(this.steps[0])}</strong>
          </div>
        </div>
        <div class="wizard-stepper-intro">
          <span class="wizard-stepper-kicker">${this._t('studioKicker')}</span>
          <h3>${this._t('studioTitle')}</h3>
          <p>${this._t('studioDescription')}</p>
        </div>
        <div class="wizard-stepper-title">${this._t('stepsTitle')}</div>
        ${stepperItems}
      </nav>
    `;

    const summaryHtml = `
      <aside class="wizard-summary" id="wizardSummary">
        <div class="summary-head">
          <div>
            <span class="summary-kicker">${this._t('summaryKicker')}</span>
            <h3>${this._t('summaryTitle')}</h3>
          </div>
          <button type="button" class="summary-toggle-btn" id="summaryToggleBtn" title="${this._t('toggleSummary')}">+</button>
        </div>
        <div class="summary-stats">
          <div class="summary-stat">
            <strong id="summaryCompletedCount">0/${this.totalSteps}</strong>
            <span>${this._t('summaryStepsReady')}</span>
          </div>
          <div class="summary-stat">
            <strong id="summaryCurrentStepLabel">${this._getStepLabel(this.steps[0])}</strong>
            <span>${this._t('summaryCurrentFocus')}</span>
          </div>
        </div>
        <div class="summary-body" id="summaryBody">
          <p class="summary-empty">${this._t('summaryEmpty')}</p>
        </div>
      </aside>
    `;

    const $sections = this.$form.children('.section');
    const $layout = $('<div class="wizard-layout" id="wizardLayout"></div>');
    const $main = $('<div class="wizard-main" id="wizardMain"></div>');

    $main.append($sections);
    $layout.append('<button type="button" class="wizard-mobile-overlay" id="wizardMobileOverlay" aria-hidden="true" tabindex="-1"></button>');
    $layout.append(stepperHtml);
    $layout.append($main);
    $layout.append(summaryHtml);
    this.$form.append($layout);

    this.$layout = $layout;
    this.$main = $main;
  }

  _groupSections() {
    const $topSections = this.$main.children('.section');
    this.steps.forEach((step, index) => {
      const groupIndexes = this.sectionGroups[index] || [];
      const $wrapper = $(`
        <section class="wizard-step-content" data-step="${step.id}">
          <div class="wizard-step-hero">
            <div>
              <span class="wizard-step-tag">${this._t('stepTag', { step: step.id })}</span>
              <h2>${this._getStepLabel(step)}</h2>
              <p>${this._getStepDescription(step)}</p>
            </div>
            <div class="wizard-step-hero-meta">
              <span>${this._t('requiredHint')}</span>
              <strong>${this._t('stepChecklist')}</strong>
            </div>
          </div>
          <div class="wizard-step-alert" data-alert-for="${step.id}"></div>
          <div class="wizard-step-body"></div>
        </section>
      `);

      const $body = $wrapper.find('.wizard-step-body');
      groupIndexes.forEach((sectionIndex) => {
        const $section = $topSections.eq(sectionIndex);
        if ($section.length) {
          $body.append($section);
        }
      });

      this.$main.append($wrapper);
    });
  }

  _decorateHeader() {
    const $header = $('.header');
    if (!$header.length) return;

    if (!$('#wizardMobileMenuBtn').length) {
      $header.prepend(`
        <div class="wizard-mobile-toolbar">
          <button type="button" class="wizard-mobile-menu-btn" id="wizardMobileMenuBtn">${this._t('openMenu')}</button>
        </div>
      `);
    }

    if (!$header.find('.wizard-hero-meta').length) {
      $header.append(`
        <div class="wizard-hero-meta">
          <div class="wizard-progress-badge">
            <span class="wpb-dot"></span>
            <strong id="wizardStepIndicator">${this._t('stepOf', { current: 1, total: this.totalSteps })}</strong>
          </div>
          <div class="wizard-hero-note">
            <span class="wizard-hero-note-label">${this._t('heroNoteLabel')}</span>
            <strong id="wizardCurrentStepTitle">${this._getStepLabel(this.steps[0])}</strong>
          </div>
          <button type="button" id="wizardResetBtn" class="wizard-reset-btn" title="${this._t('resetTitle')}">
            ${this._t('resetButton')}
          </button>
        </div>
      `);

      $(document).on('click', '#wizardResetBtn', () => this._confirmReset());
    }
  }

  _confirmReset() {
    const msg = this._isPortugueseUI()
      ? 'Tem certeza que deseja reiniciar? Todas as escolhas serão apagadas.'
      : 'Are you sure you want to reset? All choices will be cleared.';
    if (!confirm(msg)) return;

    // Clear localStorage
    localStorage.removeItem('saddleFormData');

    // Reset all form fields
    this.$form[0].reset();

    // Reset dynamic sections and required fields via form manager
    const fm = window.saddleFormManager;
    if (fm) {
      if (typeof fm.hideAllDynamicSections === 'function') fm.hideAllDynamicSections();
      if (typeof fm.hideAllRiggings === 'function') fm.hideAllRiggings();
      if (typeof fm.updateRequiredFields === 'function') fm.updateRequiredFields();
    }

    // Reset to step 1
    this.currentStep = 1;
    this._showStep(1);
  }

  _addNavButtons() {
    this.$main.find('.wizard-step-content').each((index, element) => {
      const step = index + 1;
      const $body = $(element).find('.wizard-step-body');
      const prevBtn = step > 1 ? `<button type="button" class="btn-wiz btn-wiz-prev" data-step="${step}">${this._t('prevButton')}</button>` : '';
      const nextBtn = step < this.totalSteps ? `<button type="button" class="btn-wiz btn-wiz-next" data-step="${step}">${this._t('nextButton')}</button>` : '';

      if (prevBtn || nextBtn) {
        $body.append(`<div class="step-nav-buttons">${prevBtn}${nextBtn}</div>`);
      }
    });
  }

  _bindEvents() {
    $(document).on('click', '.btn-wiz-next', (event) => {
      const step = parseInt($(event.currentTarget).data('step'), 10);
      if (!this._attemptAdvance(step)) return;
      this._showStep(step + 1);
    });

    $(document).on('click', '.btn-wiz-prev', (event) => {
      const step = parseInt($(event.currentTarget).data('step'), 10);
      this._showStep(step - 1);
    });

    $(document).on('click', '.wizard-step-nav', (event) => {
      const targetStep = parseInt($(event.currentTarget).data('step'), 10);
      this._closeMobileSheet();
      // Forward navigation: validate current step and move only one step ahead
      if (targetStep > this.currentStep) {
        if (!this._attemptAdvance(this.currentStep)) return;
        this._showStep(this.currentStep + 1);
        return;
      }
      this._showStep(targetStep);
    });

    $(document).on('click', '#wizardMobileMenuBtn', () => {
      this._setMobileSheetState(true);
    });

    $(document).on('click', '#wizardMobileClose, #wizardMobileOverlay', () => {
      this._closeMobileSheet();
    });

    $(document).on('click', '#summaryToggleBtn', () => {
      const $summary = $('#wizardSummary');
      $summary.toggleClass('is-collapsed');
      const isCollapsed = $summary.hasClass('is-collapsed');
      $('#summaryToggleBtn').text(isCollapsed ? '+' : '−');
    });

    this.$form.on('change input', 'input, select, textarea', (event) => {
      const $field = $(event.target);
      this._clearFieldError($field);
      clearTimeout(this.summaryTimer);
      this.summaryTimer = setTimeout(() => this._updateSummary(), 60);

      if ($field.attr('name') === 'saddleBuild') {
        this._updateStepper(this.currentStep);
        if (this.currentStep === 4 && this._isToolingSkipped()) {
          this._showStep(5);
        }
      }
    });

    $(window).on('resize', () => {
      if (!this._isMobileViewport()) {
        this._closeMobileSheet();
      }
      this._syncSummaryViewportState();
    });

    document.addEventListener('languageChanged', () => {
      this._refreshStaticCopy();
      this._updateSummary();
      this._updateHeroMeta();
      this._syncSummaryViewportState();
    });
  }

  _showStep(stepNum, { scroll = true } = {}) {
    this._closeMobileSheet();

    if (stepNum === 4 && this._isToolingSkipped()) {
      stepNum = stepNum > this.currentStep ? 5 : 3;
    }

    stepNum = Math.max(1, Math.min(stepNum, this.totalSteps));
    this.currentStep = stepNum;

    this.$main.find('.wizard-step-content').removeClass('active').hide();
    const $target = this._getStepContainer(stepNum);
    $target.addClass('active').show();

    this._clearStepAlert(stepNum);
    this._updateStepper(stepNum);
    this._updateHeroMeta();
    this._updateSummary();

    if (scroll) {
      $('html, body').animate({ scrollTop: 0 }, 180);
    }
  }

  _attemptAdvance(stepNum) {
    const validation = this._validateStep(stepNum);
    return validation.isValid;
  }

  _validateStep(stepNum, { showFeedback = true, markErrors = true } = {}) {
    if (stepNum === 4 && this._isToolingSkipped()) {
      return { isValid: true, missingFields: [] };
    }

    if (window.saddleFormManager && typeof window.saddleFormManager.updateRequiredFields === 'function') {
      window.saddleFormManager.updateRequiredFields();
    }

    const $container = this._getStepContainer(stepNum);
    const $fields = $container.find('[required]').filter((_, element) => this._isFieldRelevant($(element)));
    const missingFields = [];
    const processedRadioNames = new Set();

    $fields.each((_, element) => {
      const $field = $(element);

      if ($field.is(':radio')) {
        const name = $field.attr('name');
        if (!name || processedRadioNames.has(name)) return;
        processedRadioNames.add(name);

        const $group = $container.find(`input[name="${name}"]`).filter((__, item) => this._isFieldRelevant($(item)));
        if (!$group.filter(':checked').length) {
          missingFields.push($field);
        }
        return;
      }

      const value = ($field.val() || '').toString().trim();
      if (!value) {
        missingFields.push($field);
      }
    });

    if (!missingFields.length) {
      this._clearStepAlert(stepNum);
      return { isValid: true, missingFields: [] };
    }

    if (markErrors) {
      missingFields.forEach(($field) => this._markFieldError($field));
    }

    if (showFeedback) {
      this._showStepValidationFeedback(stepNum, missingFields);
      this._focusField(missingFields[0]);
    }

    return { isValid: false, missingFields };
  }

  _showStepValidationFeedback(stepNum, missingFields) {
    const $alert = this._getStepContainer(stepNum).find('.wizard-step-alert');
    const firstField = missingFields[0];
    const buttonText = this._isPortugueseUI() ? 'Ir para o primeiro campo' : 'Go to first field';
    const message = this._isPortugueseUI()
      ? `Faltam ${missingFields.length} campo(s) obrigatorio(s) antes de continuar.`
      : `${missingFields.length} required field(s) still need attention before you continue.`;

    $alert
      .html(`
        <div class="step-alert-copy">${message}</div>
        <button type="button" class="step-alert-action">${buttonText}</button>
      `)
      .addClass('visible')
      .data('firstField', this._fieldSelector(firstField));

    $alert.off('click.stepAlert').on('click.stepAlert', '.step-alert-action', () => {
      this._focusField(firstField);
    });
  }

  _clearStepAlert(stepNum) {
    this._getStepContainer(stepNum).find('.wizard-step-alert').removeClass('visible').empty().removeData('firstField');
  }

  _fieldSelector($field) {
    const id = $field.attr('id');
    if (id) return `#${id}`;

    const name = $field.attr('name');
    if (name) return `[name="${name}"]`;

    return '';
  }

  _focusField($field) {
    if (!$field || !$field.length) return;
    const element = $field.get(0);
    const $container = this._getErrorContainer($field);

    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (!$field.is(':radio')) {
      setTimeout(() => $field.trigger('focus'), 120);
    }

    $container.addClass('highlight-field');
    setTimeout(() => $container.removeClass('highlight-field'), 1800);
  }

  _markFieldError($field) {
    const $container = this._getErrorContainer($field);
    $container.addClass('has-error');
    $field.addClass('field-invalid').attr('aria-invalid', 'true');
  }

  _clearFieldError($field) {
    const $container = this._getErrorContainer($field);
    $container.removeClass('has-error');
    $field.removeClass('field-invalid').removeAttr('aria-invalid');

    const validation = this._validateStep(this.currentStep, { showFeedback: false, markErrors: false });
    if (validation.isValid) {
      this._clearStepAlert(this.currentStep);
    }
  }

  _getErrorContainer($field) {
    return $field.closest('.form-group, .checkbox-item, .stirrup-measurements-container, .fender-height-container, .payment-section, .signature-section');
  }

  _isFieldRelevant($field) {
    if (!$field.length) return false;
    if ($field.is(':disabled')) return false;
    if (!$field.is(':visible')) return false;

    const type = ($field.attr('type') || '').toLowerCase();
    if (type === 'hidden') return false;
    return true;
  }

  _updateStepper(currentStep) {
    this.steps.forEach((step) => {
      const $nav = $(`.wizard-step-nav[data-step="${step.id}"]`);
      $nav.removeClass('active done skipped');

      if (step.id === currentStep) {
        $nav.addClass('active');
      } else if (step.id < currentStep) {
        $nav.addClass('done');
      }

      if (step.id === 4 && this._isToolingSkipped()) {
        $nav.removeClass('done active');
        $nav.addClass('skipped');
      }
    });

    this._updateStepSubLabels();
    this._updateSummaryStats();
  }

  _updateStepSubLabels() {
    const summaryData = this._collectData();
    const stepKeys = {
      1: [this._summarySection('customer')],
      2: [this._summarySection('saddleSpecs')],
      3: [this._summarySection('design')],
      4: [this._summarySection('tooling')],
      5: [this._summarySection('liningRigging')],
      6: [this._summarySection('accessories')],
      7: [this._summarySection('finish')]
    };

    this.steps.forEach((step) => {
      const keys = stepKeys[step.id] || [];
      let firstValue = '';

      keys.forEach((key) => {
        if (!firstValue && summaryData[key] && summaryData[key].length) {
          firstValue = summaryData[key][0].v;
        }
      });

      const $sub = $(`.wizard-step-nav[data-step="${step.id}"] .step-sub`);
      $sub.text(firstValue || this._getStepSub(step));
    });
  }

  _updateHeroMeta() {
    const currentStep = this.steps.find((step) => step.id === this.currentStep) || this.steps[0];
    $('#wizardStepIndicator').text(this._t('stepOf', { current: this.currentStep, total: this.totalSteps }));
    $('#wizardCurrentStepTitle').text(this._getStepLabel(currentStep));
    $('#wizardStepIndicatorMobile').text(this._t('stepOf', { current: this.currentStep, total: this.totalSteps }));
    $('#wizardCurrentStepTitleMobile').text(this._getStepLabel(currentStep));
  }

  _initSummary() {
    this._syncSummaryViewportState();
    this._updateSummary();
  }

  _syncSummaryViewportState() {
    const $summary = $('#wizardSummary');
    const collapsed = this._isMobileViewport();
    $summary.toggleClass('is-collapsed', collapsed);
    $('#summaryToggleBtn').text(collapsed ? '+' : '−');
  }

  _updateSummary() {
    const data = this._collectData();
    let html = '';

    Object.entries(data).forEach(([section, items]) => {
      if (!items.length) return;
      html += `<div class="sum-section">
        <div class="sum-section-title">${section}</div>
        <ul>
          ${items.map((item) => `<li><span class="sum-k">${item.k}:</span><span class="sum-v">${item.v}</span></li>`).join('')}
        </ul>
      </div>`;
    });

    if (!html) {
      html = `<p class="summary-empty">${this._t('summaryEmpty')}</p>`;
    }

    const price = parseFloat($('#price').val() || '0');
    if (price > 0) {
      html += `
        <div class="sum-price">
          <span class="sum-price-label">${this._t('estimatedPrice')}</span>
          <span class="sum-price-value">$${price.toFixed(2)}</span>
        </div>
      `;
    }

    const $summaryBody = $('#summaryBody');
    $summaryBody.html(html);
    this._updateStepSubLabels();
    this._updateSummaryStats();
    this._scrollSummaryToBottom();
  }

  _scrollSummaryToBottom() {
    const $summaryBody = $('#summaryBody');
    if (!$summaryBody.length) return;

    const element = $summaryBody.get(0);
    requestAnimationFrame(() => {
      element.scrollTop = element.scrollHeight;
    });
  }

  _updateSummaryStats() {
    const completed = this.steps.filter((step) => {
      if (step.id === 4 && this._isToolingSkipped()) return false;
      return step.id < this.currentStep;
    }).length;

    const currentStep = this.steps.find((step) => step.id === this.currentStep) || this.steps[0];
    $('#summaryCompletedCount').text(`${completed}/${this.totalSteps}`);
    $('#summaryCurrentStepLabel').text(this._getStepLabel(currentStep));
  }

  _collectData() {
    return {
      [this._summarySection('customer')]: this._getCustomer(),
      [this._summarySection('saddleSpecs')]: this._getSaddleSpecs(),
      [this._summarySection('design')]: this._getDesign(),
      [this._summarySection('tooling')]: this._getTooling(),
      [this._summarySection('liningRigging')]: this._getLining(),
      [this._summarySection('accessories')]: this._getAccessories(),
      [this._summarySection('finish')]: this._getFinish()
    };
  }

  _getCustomer() {
    const items = [];
    const name = this._val('#customerName');
    const phone = this._val('#phone');
    const email = this._val('#email');
    const address = this._val('#address');

    if (name) items.push({ k: this._summaryLabel('name'), v: name });
    if (phone) items.push({ k: this._summaryLabel('phone'), v: phone });
    if (email) items.push({ k: this._summaryLabel('email'), v: email });
    if (address) items.push({ k: this._summaryLabel('address'), v: address.replace(/\n/g, ', ') });
    return items;
  }

  _getSaddleSpecs() {
    const items = [];
    const seat = this._val('#seatSize');
    const tree = this._radio('treeType');
    const gullet = this._val('#gulletSize');
    const build = this._radio('saddleBuild');
    const style = this._radio('style');

    if (seat) items.push({ k: this._summaryLabel('seatSize'), v: `${seat}"` });
    if (tree) items.push({ k: this._summaryLabel('tree'), v: this._translatedOption('treeType', tree) });
    if (gullet) items.push({ k: this._summaryLabel('gullet'), v: gullet });
    if (build) items.push({ k: this._summaryLabel('build'), v: this._translatedOption('saddleBuild', build) });
    if (style) items.push({ k: this._summaryLabel('style'), v: this._translatedOption('style', style) });
    return items;
  }

  _getDesign() {
    const fields = [
      ['skirt', 'skirtStyle', 'skirtStyle'],
      ['cantle', 'cantleStyle', 'cantleStyle'],
      ['fenderStyle', 'fenderStyle', 'fenderStyle'],
      ['jockey', 'jockeySeat', 'jockeySeat'],
      ['seatStyle', 'seatStyle', 'seatStyle'],
      ['seatOptions', 'seatOptions', 'seatOptions']
    ];

    return fields
      .map(([labelKey, optionKey, fieldName]) => {
        const value = this._radio(fieldName);
        if (!value) return null;
        return { k: this._summaryLabel(labelKey), v: this._translatedOption(optionKey, value) };
      })
      .filter(Boolean);
  }

  _getTooling() {
    const items = [];
    const coverage = this._radio('tooledCoverage');
    const leather = this._radio('leatherColor');
    const pattern = this._radio('toolingPattern');
    const border = this._radio('toolingPatternBorder');

    if (coverage) items.push({ k: this._summaryLabel('coverage'), v: this._translatedOption('tooledCoverage', coverage) });
    if (leather) items.push({ k: this._summaryLabel('leather'), v: this._translatedOption('leatherColor', leather) });
    if (pattern) items.push({ k: this._summaryLabel('pattern'), v: this._translatedOption('toolingPattern', pattern) });
    if (border) items.push({ k: this._summaryLabel('border'), v: this._translatedOption('toolingPatternBorder', border) });
    return items;
  }

  _getLining() {
    const items = [];
    const lining = this._radio('liningType');
    const rigging = this._radio('riggingStyle');

    if (lining) items.push({ k: this._summaryLabel('lining'), v: this._translatedOption('liningType', lining) });
    if (rigging) items.push({ k: this._summaryLabel('rigging'), v: this._translatedOption('riggingStyle', rigging) });
    return items;
  }

  _getAccessories() {
    const items = [];
    const buck = this._radio('buckstitching');
    const buckColor = this._val('#buckStitchColor');
    const studs = this._radio('studs');
    const studsColor = this._radio('studsColors');
    const extras = $('input[name="accessoriesGroup"]:checked').map((_, element) => $(element).val()).get();

    if (buck) items.push({ k: this._summaryLabel('buckstitch'), v: this._translatedOption('buckstitching', buck) });
    if (buckColor) items.push({ k: this._summaryLabel('stitchColor'), v: buckColor });
    if (studs) items.push({ k: this._summaryLabel('studs'), v: this._translatedOption('studs', studs) });
    if (studsColor) items.push({ k: this._summaryLabel('studsColor'), v: this._translatedOption('studsColors', studsColor) });
    if (extras.length) {
      items.push({
        k: this._summaryLabel('extras'),
        v: extras.map((extra) => this._translatedOption('accessoriesGroup', extra)).join(', ')
      });
    }
    return items;
  }

  _getFinish() {
    const items = [];
    const backCinch = this._radio('backCinch');
    const backSkirt = this._radio('backSkirt');
    const conchos = this._radio('conchos');
    const notes = this._val('#specialNotes');
    const shipping = this._radio('shippingMethod');
    const payment = this._radio('paymentMethod');

    if (backCinch) items.push({ k: this._summaryLabel('backCinch'), v: this._translatedOption('backCinch', backCinch) });
    if (backSkirt) items.push({ k: this._summaryLabel('backSkirt'), v: this._translatedOption('backSkirt', backSkirt) });
    if (conchos) items.push({ k: this._summaryLabel('concho'), v: `#${conchos}` });
    if (notes) items.push({ k: this._summaryLabel('notes'), v: notes });
    if (shipping) items.push({ k: this._summaryLabel('shipping'), v: this._translatedOption('shippingMethod', shipping) || shipping });
    if (payment) items.push({ k: this._summaryLabel('payment'), v: this._translatedOption('paymentMethod', payment) || payment });
    return items;
  }

  _translatedOption(group, value) {
    if (!value) return '';
    const i18nManager = window.i18nManager;
    if (i18nManager && typeof i18nManager.getTranslation === 'function') {
      const translated = i18nManager.getTranslation(`options.${group}.${value}`);
      if (translated) return translated;
    }
    return value;
  }

  _summarySection(key) {
    const pt = {
      customer: 'Cliente',
      saddleSpecs: 'Especificacoes',
      design: 'Personalizacao',
      tooling: 'Bordado',
      liningRigging: 'Forro & Rigging',
      accessories: 'Acessorios',
      finish: 'Revisao & PDF'
    };

    const en = {
      customer: 'Customer',
      saddleSpecs: 'Saddle Specs',
      design: 'Design',
      tooling: 'Tooling',
      liningRigging: 'Lining & Rigging',
      accessories: 'Accessories',
      finish: 'Finish & PDF'
    };

    return (this._isPortugueseUI() ? pt : en)[key] || key;
  }

  _summaryLabel(key) {
    const pt = {
      name: 'Nome',
      phone: 'Telefone',
      email: 'Email',
      address: 'Endereco',
      seatSize: 'Assento',
      tree: 'Armacao',
      gullet: 'Gullet',
      build: 'Modelo',
      style: 'Estilo',
      skirt: 'Aba',
      cantle: 'Cantle',
      fenderStyle: 'Paralama',
      jockey: 'Jockey',
      seatStyle: 'Assento',
      seatOptions: 'Acabamento',
      coverage: 'Cobertura',
      leather: 'Couro',
      pattern: 'Padrao',
      border: 'Borda',
      lining: 'Forro',
      rigging: 'Rigging',
      buckstitch: 'Buckstitching',
      stitchColor: 'Cor',
      studs: 'Tachas',
      studsColor: 'Cor das tachas',
      extras: 'Extras',
      backCinch: 'Back cinch',
      backSkirt: 'Back skirt',
      concho: 'Concho',
      notes: 'Observacoes',
      shipping: 'Envio',
      payment: 'Pagamento'
    };

    const en = {
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      seatSize: 'Seat',
      tree: 'Tree',
      gullet: 'Gullet',
      build: 'Build',
      style: 'Style',
      skirt: 'Skirt',
      cantle: 'Cantle',
      fenderStyle: 'Fender',
      jockey: 'Jockey',
      seatStyle: 'Seat',
      seatOptions: 'Seat option',
      coverage: 'Coverage',
      leather: 'Leather',
      pattern: 'Pattern',
      border: 'Border',
      lining: 'Lining',
      rigging: 'Rigging',
      buckstitch: 'Buckstitching',
      stitchColor: 'Color',
      studs: 'Studs',
      studsColor: 'Studs color',
      extras: 'Extras',
      backCinch: 'Back cinch',
      backSkirt: 'Back skirt',
      concho: 'Concho',
      notes: 'Notes',
      shipping: 'Shipping',
      payment: 'Payment'
    };

    return (this._isPortugueseUI() ? pt : en)[key] || key;
  }

  _val(selector) {
    return ($(selector).val() || '').toString().trim();
  }

  _radio(name) {
    return ($(`input[name="${name}"]:checked`).val() || '').toString().trim();
  }

  _getStepContainer(stepNum) {
    return this.$main.find(`.wizard-step-content[data-step="${stepNum}"]`);
  }

  _isToolingSkipped() {
    return $('input[name="saddleBuild"]:checked').val() === 'Full Neoprene';
  }

  _isPortugueseUI() {
    return (document.documentElement.lang || '').startsWith('pt');
  }

  _isMobileViewport() {
    return window.innerWidth <= 860;
  }

  _setMobileSheetState(isOpen) {
    if (!this._isMobileViewport()) return;
    $('html, body').toggleClass('wizard-sheet-open', isOpen);
    $('#wizardMobileOverlay').attr('aria-hidden', String(!isOpen));
  }

  _closeMobileSheet() {
    $('html, body').removeClass('wizard-sheet-open');
    $('#wizardMobileOverlay').attr('aria-hidden', 'true').trigger('blur');
  }

  _refreshStaticCopy() {
    this.steps.forEach((step) => {
      const $nav = $(`.wizard-step-nav[data-step="${step.id}"]`);
      $nav.attr('title', this._getStepLabel(step));
      $nav.find('.step-lbl').text(this._getStepLabel(step));
      if (!$nav.find('.step-sub').text().trim()) {
        $nav.find('.step-sub').text(this._getStepSub(step));
      }

      const $content = this._getStepContainer(step.id);
      $content.find('.wizard-step-tag').first().text(this._t('stepTag', { step: step.id }));
      $content.find('.wizard-step-hero h2').first().text(this._getStepLabel(step));
      $content.find('.wizard-step-hero p').first().text(this._getStepDescription(step));
      $content.find('.wizard-step-hero-meta span').first().text(this._t('requiredHint'));
      $content.find('.wizard-step-hero-meta strong').first().text(this._t('stepChecklist'));
    });

    $('.wizard-stepper-title').text(this._t('stepsTitle'));
    $('.wizard-stepper-kicker').text(this._t('studioKicker'));
    $('.wizard-stepper-intro h3').text(this._t('studioTitle'));
    $('.wizard-stepper-intro p').text(this._t('studioDescription'));
    $('.wizard-mobile-brand-card span').text(this._t('studioKicker'));
    $('.wizard-mobile-brand-card strong').text(this._t('studioTitle'));
    $('.wizard-mobile-brand-card p').text(this._t('studioDescription'));
    $('.wizard-mobile-meta-label').eq(0).text(this._t('stepLabel'));
    $('.wizard-mobile-meta-label').eq(1).text(this._t('heroNoteLabel'));
    $('#wizardMobileMenuBtn').text(this._t('openMenu'));
    $('#wizardMobileClose').text(this._t('close'));
    $('.summary-kicker').text(this._t('summaryKicker'));
    $('.summary-head h3').text(this._t('summaryTitle'));
    $('#summaryToggleBtn').attr('title', this._t('toggleSummary'));
    $('.summary-stat').eq(0).find('span').text(this._t('summaryStepsReady'));
    $('.summary-stat').eq(1).find('span').text(this._t('summaryCurrentFocus'));
    $('.btn-wiz-prev').text(this._t('prevButton'));
    $('.btn-wiz-next').text(this._t('nextButton'));
    $('.wizard-hero-note-label').text(this._t('heroNoteLabel'));
    $('#wizardResetBtn').text(this._t('resetButton')).attr('title', this._t('resetTitle'));
  }

  _getStepLabel(step) {
    return this._isPortugueseUI() ? step.labelPt : step.label;
  }

  _getStepSub(step) {
    return this._isPortugueseUI() ? step.subPt : step.sub;
  }

  _getStepDescription(step) {
    return this._isPortugueseUI() ? step.descPt : step.desc;
  }

  _t(key, params = {}) {
    const pt = {
      stepperAria: 'Etapas do formulario',
      close: 'Fechar',
      openMenu: 'Menu',
      stepLabel: 'Etapa atual',
      studioKicker: 'Tomahawk',
      studioTitle: 'Barrel Saddle Studio',
      studioDescription: 'Configure a sela em etapas, com validacao antes do avancar e resumo ao vivo.',
      stepsTitle: 'Etapas',
      summaryKicker: 'Resumo',
      summaryTitle: 'Visao do pedido',
      toggleSummary: 'Alternar resumo',
      summaryStepsReady: 'etapas prontas',
      summaryCurrentFocus: 'foco atual',
      summaryEmpty: 'Suas escolhas vao aparecer aqui conforme voce avanca.',
      estimatedPrice: 'Preco estimado',
      prevButton: 'Voltar',
      nextButton: 'Proximo',
      requiredHint: 'Campos obrigatorios',
      stepChecklist: 'Revise antes de avancar',
      heroNoteLabel: 'Agora em',
      resetButton: 'Reiniciar',
      resetTitle: 'Apagar tudo e reiniciar o formulario',
      stepTag: `Etapa ${params.step || ''}`,
      stepOf: `Etapa ${params.current || 1} de ${params.total || this.totalSteps}`
    };

    const en = {
      stepperAria: 'Form steps',
      close: 'Close',
      openMenu: 'Menu',
      stepLabel: 'Current step',
      studioKicker: 'Tomahawk',
      studioTitle: 'Barrel Saddle Studio',
      studioDescription: 'Configure the saddle in guided steps, with validation before moving forward and a live summary.',
      stepsTitle: 'Steps',
      summaryKicker: 'Summary',
      summaryTitle: 'Order overview',
      toggleSummary: 'Toggle summary',
      summaryStepsReady: 'steps ready',
      summaryCurrentFocus: 'current focus',
      summaryEmpty: 'Your selections will appear here as you complete each step.',
      estimatedPrice: 'Estimated price',
      prevButton: 'Back',
      nextButton: 'Next',
      requiredHint: 'Required fields',
      stepChecklist: 'Review before advancing',
      heroNoteLabel: 'Now editing',
      resetButton: 'Reset',
      resetTitle: 'Clear all choices and restart the form',
      stepTag: `Step ${params.step || ''}`,
      stepOf: `Step ${params.current || 1} of ${params.total || this.totalSteps}`
    };

    const dict = this._isPortugueseUI() ? pt : en;
    return dict[key] || key;
  }
}
