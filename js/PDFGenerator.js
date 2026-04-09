class PDFGenerator {
  constructor(doc, $form, language = 'en') {
    this.doc = doc;
    this.$form = $form;
    this.language = language;
    this.yPosition = 25;
    this.pageHeight = 270; // Reduzido para dar mais margem inferior
    this.leftMargin = 20;
    this.rightMargin = 190;
    this.topMargin = 25; // Nova margem superior
    this.bottomMargin = 25; // Nova margem inferior
    this.translationManager = TranslationManager.getInstance();
    this.imageCache = new Map(); // Cache para imagens convertidas
    this.highQualityMode = true; // Flag para modo de alta qualidade
  }

  setLanguage(language) {
    this.language = language;
    this.translationManager.setLanguage(language);
  }

  resetPosition() {
    this.yPosition = this.topMargin;
  }



  // Método para obter a imagem selecionada de um campo radio
  async getSelectedImage(fieldName) {
    const $checkedField = this.$form.find(`[name="${fieldName}"]:checked`);
    if ($checkedField.length) {
      // Procurar a imagem no label associado ao radio button
      const $label = $checkedField.siblings('label').add($checkedField.next('label'));
      let $img = $label.find('img.option-image');

      // Se não encontrou, procurar no elemento pai (para estruturas diferentes)
      if (!$img.length) {
        $img = $checkedField.closest('.checkbox-item').find('img.option-image');
      }

      if ($img.length) {
        const imgSrc = $img.attr('src');

        // Verificar cache primeiro
        if (this.imageCache.has(imgSrc)) {
          return this.imageCache.get(imgSrc);
        }

        // Converter imagem para base64 com fundo branco e obter dimensões
        const imageData = await this.imageToBase64WithDimensions($img[0]);
        if (imageData) {
          this.imageCache.set(imgSrc, imageData);
          return imageData;
        }
      }
    }
  }

  // Método para obter múltiplas imagens selecionadas de campos checkbox
  async getMultipleSelectedImages(fieldName) {
    const $checkedFields = this.$form.find(`[name="${fieldName}"]:checked`);
    if ($checkedFields.length) {
      const images = [];

      for (let i = 0; i < $checkedFields.length; i++) {
        const $checkedField = $($checkedFields[i]);

        // Procurar a imagem no label associado ao checkbox
        const $label = $checkedField.siblings('label').add($checkedField.next('label'));
        let $img = $label.find('img.option-image');

        // Se não encontrou, procurar no elemento pai (para estruturas diferentes)
        if (!$img.length) {
          $img = $checkedField.closest('.checkbox-item').find('img.option-image');
        }

        if ($img.length) {
          const imgSrc = $img.attr('src');

          // Verificar cache primeiro
          let imageData;
          if (this.imageCache.has(imgSrc)) {
            imageData = this.imageCache.get(imgSrc);
          } else {
            // Converter imagem para base64 com fundo branco e obter dimensões
            imageData = await this.imageToBase64WithDimensions($img[0]);
            if (imageData) {
              this.imageCache.set(imgSrc, imageData);
            }
          }

          if (imageData) {
            images.push(imageData);
          }
        }
      }

      return images.length > 0 ? images : null;
    }
    return null;
    return null;
  }

  // Método para converter imagem para base64 com fundo branco e retornar dimensões
  async imageToBase64WithDimensions(imgElement) {
    return new Promise((resolve) => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Criar uma nova imagem para garantir que está carregada
        const img = new Image();
        img.crossOrigin = 'anonymous';

        img.onload = function () {
          // Usar as dimensões originais da imagem
          const originalWidth = img.naturalWidth || img.width;
          const originalHeight = img.naturalHeight || img.height;

          canvas.width = originalWidth;
          canvas.height = originalHeight;

          // Preencher com fundo branco para evitar transparência preta
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Configurar contexto para melhor qualidade
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // Desenhar a imagem sobre o fundo branco
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          try {
            // Usar JPEG com alta qualidade para evitar problemas de transparência
            const dataURL = canvas.toDataURL('image/jpeg', 0.92);
            resolve({
              base64: dataURL,
              width: originalWidth,
              height: originalHeight
            });
          } catch (error) {
            console.warn('Erro ao converter imagem para base64:', error);
            resolve(null);
          }
        };

        img.onerror = function () {
          console.warn('Erro ao carregar imagem:', imgElement.src);
          resolve(null);
        };

        img.src = imgElement.src;
      } catch (error) {
        console.warn('Erro no processamento da imagem:', error);
        resolve(null);
      }
    });
  }

  // Método para calcular dimensões mantendo proporção
  calculateImageDimensions(originalWidth, originalHeight, maxWidth, maxHeight) {
    const aspectRatio = originalWidth / originalHeight;

    let newWidth = maxWidth;
    let newHeight = maxWidth / aspectRatio;

    // Se a altura calculada exceder o máximo, ajustar pela altura
    if (newHeight > maxHeight) {
      newHeight = maxHeight;
      newWidth = maxHeight * aspectRatio;
    }

    return {
      width: newWidth,
      height: newHeight
    };
  }



  getTranslation(key) {
    return this.translationManager.getTranslation(key);
  }

  getOptionTranslation(fieldName, optionValue) {
    return this.translationManager.getOptionTranslation(fieldName, optionValue);
  }

  // Check if a field group is disabled/greyed out
  isFieldGroupDisabled(fieldName) {
    const $allFields = this.$form.find(`[name="${fieldName}"]`);
    if (!$allFields.length) return false;

    // First check if the field group is hidden - if hidden, it's not disabled, it's just not shown
    const $fieldGroup = $allFields.first().closest('.form-group, .checkbox-group, [id$="Group"]');
    if ($fieldGroup.length && ($fieldGroup.is(':hidden') || $fieldGroup.hasClass('hidden'))) {
      return false; // Hidden fields should not show "no selection" message
    }

    // Special case: Tooling Pattern when "plain" tooled coverage is selected
    // In this case, tooling pattern should be considered disabled regardless of individual option states
    if (fieldName === 'toolingPattern') {
      const selectedTooledCoverage = this.$form.find('input[name="tooledCoverage"]:checked').val();
      if (selectedTooledCoverage === 'plain') {
        return true; // Show "no Tooling Pattern is selected" when plain coverage is chosen
      }
    }

    // Special case: Tooling Pattern Border when "plain" tooled coverage is selected
    if (fieldName === 'toolingPatternBorder') {
      const selectedTooledCoverage = this.$form.find('input[name="tooledCoverage"]:checked').val();
      if (selectedTooledCoverage === 'plain') {
        return true; // Show "no Border Tooling is selected" when plain coverage is chosen
      }
    }

    // Automatically detect if this field group has partial disabling
    // Count how many fields are disabled vs enabled
    let disabledCount = 0;
    let enabledCount = 0;

    $allFields.each(function () {
      const $field = $(this);
      const $checkboxItem = $field.closest('.checkbox-item');

      // Check if this specific field/option is disabled
      const isFieldDisabled = $field.prop('disabled') || $checkboxItem.hasClass('disabled');

      if (isFieldDisabled) {
        disabledCount++;
      } else {
        enabledCount++;
      }
    });

    // If ALL fields are disabled, then the group is disabled
    if (disabledCount > 0 && enabledCount === 0) {
      return true;
    }

    // If some fields are disabled but others are enabled (partial disabling),
    // then the group is not considered disabled - individual options are just limited
    if (disabledCount > 0 && enabledCount > 0) {
      return false;
    }

    // If no fields are individually disabled, check for group-level disabling
    // (like opacity styling on the entire group)
    const $parent = $allFields.first().closest('.form-group, .checkbox-group, [id$="Group"]');
    const opacity = $parent.css('opacity');
    if (opacity && parseFloat(opacity) <= 0.5) {
      return true;
    }

    return false;
  }

  // Get the "no selection" message for a disabled field
  getNoSelectionMessage(fieldName) {
    const messageKey = `noSelectionMessages.${fieldName}`;
    return this.translationManager.getTranslation(messageKey) || `no ${fieldName} is selected`;
  }

  async generate() {
    this.addHeader();
    this.addCustomerInfo();
    await this.addSaddleSpecs();
    await this.addDesignCustomization();
    await this.addToolingOptions();
    await this.addLiningRigging();
    await this.addAccessories();
    this.addPaymentShipping();
    this.addFooter();

    const pdfBlob = this.doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');

    const fileName = this.generateFileName(this.language);
    this.doc.save(fileName);
  }

  async generateSingleLanguage(language) {
    try {
      // Show user feedback
      const message = language === 'en'
        ? 'Generating PDF in English...'
        : 'Gerando PDF em Português...';
      this.showGenerationFeedback(message, 'info');

      // Ensure translations are loaded
      await this.translationManager.loadTranslations();

      // Generate PDF in specified language
      this.setLanguage(language);
      this.resetPosition();
      this.addHeader();
      this.addCustomerInfo();
      await this.addSaddleSpecs();
      await this.addDesignCustomization();
      await this.addToolingOptions();
      await this.addLiningRigging();
      await this.addAccessories();
      this.addPaymentShipping();
      this.addFooter();

      const blob = this.doc.output('blob');
      const url = URL.createObjectURL(blob);
      const fileName = this.generateFileName(language);

      // Open PDF in new tab
      window.open(url, '_blank');

      // Download PDF
      this.doc.save(fileName);

      // Show success message
      const successMessage = language === 'en'
        ? 'PDF generated successfully!'
        : 'PDF gerado com sucesso!';
      this.showGenerationFeedback(successMessage, 'success');

    } catch (error) {
      console.error('Error generating PDF:', error);
      const errorMessage = language === 'en'
        ? 'Error generating PDF. Please try again.'
        : 'Erro ao gerar PDF. Tente novamente.';
      this.showGenerationFeedback(errorMessage, 'error');
    }
  }

  async generateDualLanguage() {
    try {
      // Show user feedback
      this.showGenerationFeedback('Generating PDFs in both languages...');

      // Ensure translations are loaded
      await this.translationManager.loadTranslations();

      // Generate English PDF
      this.setLanguage('en');
      this.resetPosition();
      this.addHeader();
      this.addCustomerInfo();
      await this.addSaddleSpecs();
      await this.addDesignCustomization();
      await this.addToolingOptions();
      await this.addLiningRigging();
      await this.addAccessories();
      this.addPaymentShipping();
      this.addFooter();

      const englishBlob = this.doc.output('blob');
      const englishUrl = URL.createObjectURL(englishBlob);
      const englishFileName = this.generateFileName('en');

      // Open English PDF in new tab
      window.open(englishUrl, '_blank');

      // Download English PDF
      this.doc.save(englishFileName);

      // Create new document for Portuguese PDF with delay
      setTimeout(async () => {
        try {
          const { jsPDF } = window.jspdf;
          const portugueseDoc = new jsPDF();
          const portuguesePDF = new PDFGenerator(portugueseDoc, this.$form, 'pt');

          // Ensure translations are loaded for Portuguese PDF
          await portuguesePDF.translationManager.loadTranslations();

          // Generate Portuguese PDF
          portuguesePDF.setLanguage('pt');
          portuguesePDF.resetPosition();
          portuguesePDF.addHeader();
          portuguesePDF.addCustomerInfo();
          await portuguesePDF.addSaddleSpecs();
          await portuguesePDF.addDesignCustomization();
          await portuguesePDF.addToolingOptions();
          await portuguesePDF.addLiningRigging();
          await portuguesePDF.addAccessories();
          portuguesePDF.addPaymentShipping();
          portuguesePDF.addFooter();

          const portugueseBlob = portuguesePDF.doc.output('blob');
          const portugueseUrl = URL.createObjectURL(portugueseBlob);
          const portugueseFileName = portuguesePDF.generateFileName('pt');

          // Open Portuguese PDF in new tab
          window.open(portugueseUrl, '_blank');

          // Download Portuguese PDF
          portuguesePDF.doc.save(portugueseFileName);

          // Show success feedback
          this.showGenerationFeedback('Both PDFs generated successfully!', 'success');

        } catch (error) {
          console.error('Error generating Portuguese PDF:', error);
          this.showGenerationFeedback('Error generating Portuguese PDF. Please try again.', 'error');
        }
      }, 1000); // 1 second delay between downloads

    } catch (error) {
      console.error('Error generating English PDF:', error);
      this.showGenerationFeedback('Error generating PDFs. Please try again.', 'error');
    }
  }

  generateFileName(language) {
    const customerName = this.getFieldValue('customerName') || 'Customer';
    const timestamp = new Date().toISOString().slice(0, 10);
    const languageCode = language.toUpperCase();
    return `Tomahawk_Saddle_Order_${customerName.replace(/\s+/g, '_')}_${timestamp}_${languageCode}.pdf`;
  }

  showGenerationFeedback(message, type = 'info') {
    // Create or update feedback element
    let feedbackElement = document.getElementById('pdf-generation-feedback');
    if (!feedbackElement) {
      feedbackElement = document.createElement('div');
      feedbackElement.id = 'pdf-generation-feedback';
      feedbackElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      `;
      document.body.appendChild(feedbackElement);
    }

    // Set background color based on type
    const colors = {
      info: '#3498db',
      success: '#27ae60',
      error: '#e74c3c'
    };
    feedbackElement.style.backgroundColor = colors[type] || colors.info;
    feedbackElement.textContent = message;

    // Auto-hide after delay (except for info messages during generation)
    if (type !== 'info') {
      setTimeout(() => {
        this.hideGenerationFeedback();
      }, 5000);
    }
  }

  hideGenerationFeedback() {
    const feedbackElement = document.getElementById('pdf-generation-feedback');
    if (feedbackElement && feedbackElement.parentNode) {
      feedbackElement.parentNode.removeChild(feedbackElement);
    }
  }

  resetPosition() {
    this.yPosition = 20;
  }

  addHeader() {
    const pageW = 210;
    const headerH = 38;

    // Background dark leather
    this.doc.setFillColor(75, 36, 18);
    this.doc.rect(0, 0, pageW, headerH, 'F');

    // Gold accent stripe at bottom of header
    this.doc.setFillColor(201, 160, 106);
    this.doc.rect(0, headerH - 2.5, pageW, 2.5, 'F');

    // Title in gold
    this.doc.setTextColor(247, 213, 141);
    this.doc.setFontSize(20);
    this.doc.setFont(undefined, 'bold');
    this.doc.text(this.getTranslation('title'), pageW / 2, 14, { align: 'center' });

    // Subtitle in light cream
    this.doc.setTextColor(255, 235, 200);
    this.doc.setFontSize(10);
    this.doc.setFont(undefined, 'normal');
    this.doc.text(this.getTranslation('subtitle'), pageW / 2, 22, { align: 'center' });

    // Date in muted cream
    const now = new Date();
    const locale = this.language === 'pt' ? 'pt-BR' : 'en-US';
    this.doc.setFontSize(8);
    this.doc.setTextColor(200, 170, 140);
    this.doc.text(
      `${this.getTranslation('generated')} ${now.toLocaleDateString(locale)} ${now.toLocaleTimeString(locale)}`,
      pageW / 2, 30, { align: 'center' }
    );

    // Reset colors
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont(undefined, 'normal');
    this.doc.setFontSize(10);

    this.yPosition = headerH + 10;
  }

  addCustomerInfo() {
    this.addSectionTitle(this.getTranslation('customerInfo'));

    const customerData = [
      [this.getTranslation('customerName'), this.getFieldValue('customerName')],
      [this.getTranslation('phoneNumber'), this.getFieldValue('phone')],
      [this.getTranslation('email'), this.getFieldValue('email')],
      [this.getTranslation('shippingAddress'), this.getFieldValue('address')],
    ];

    this.addDataTable(customerData);
    this.addSectionDivider();
  }

  async addSaddleSpecs() {
    this.addSectionTitle(this.getTranslation('saddleSpecs'));

    const gulletSize = this.getFieldValue('gulletSize');
    const gulletOther = this.getFieldValue('gulletOther');
    const treeType = this.getCheckedRadioValue('treeType');

    // Obter imagens selecionadas
    const treeTypeImage = await this.getSelectedImage('treeType');
    const saddleBuildImage = await this.getSelectedImage('saddleBuild');
    const styleImage = await this.getSelectedImage('style');
    const neopreneTypeImage = await this.getSelectedImage('neopreneType');
    const neopreneColorImage = await this.getSelectedImage('neopreneColor');

    const specsData = [
      [this.getTranslation('seatSize'), this.getFieldValue('seatSize') + '"'],
      [this.getTranslation('treeType'), this.getOptionTranslation('treeType', treeType), treeTypeImage],
      [this.getTranslation('gulletSize'), gulletSize === 'other' ? `${this.getOptionTranslation('gulletSize', gulletSize)} - ${gulletOther}` : gulletSize],
      [this.getTranslation('saddleBuild'), this.getNumberedRadioValue('saddleBuild'), saddleBuildImage],
      [this.getTranslation('style'), this.getNumberedRadioValue('style'), styleImage],
      [this.getTranslation('neopreneTypeLabel'), this.getNumberedRadioValue('neopreneType'), neopreneTypeImage],
      [this.getTranslation('neopreneColorLabel'), this.getNumberedRadioValue('neopreneColor'), neopreneColorImage],
    ];

    this.addDataTable(specsData.filter(item => item[1]));
    this.addSectionDivider();
  }

  async addDesignCustomization() {
    this.addSectionTitle(this.getTranslation('designCustomization'));

    // Obter imagens selecionadas
    const skirtStyleImage = await this.getSelectedImage('skirtStyle');
    const cantleStyleImage = await this.getSelectedImage('cantleStyle');
    const fenderStyleImage = await this.getSelectedImage('fenderStyle');
    const stirrupImage = await this.getSelectedImage('stirrups');
    const jockeySeatImage = await this.getSelectedImage('jockeySeat');
    const seatStyleImage = await this.getSelectedImage('seatStyle');
    const seatOptionsImage = await this.getSelectedImage('seatOptions');

    // Obter dados do stirrup
    const stirrupType = this.getNumberedRadioValue('stirrups');
    const stirrupSize = this.getFieldValue('stirrupSize');
    const stirrupMeasurements = this.getStirrupMeasurements(stirrupSize);

    const designData = [
      [this.getTranslation('skirtStyle'), this.getNumberedRadioValue('skirtStyle'), skirtStyleImage],
      [this.getTranslation('cantleStyle'), this.getNumberedRadioValue('cantleStyle'), cantleStyleImage],
      [this.getTranslation('fenderStyle'), this.getNumberedRadioValue('fenderStyle'), fenderStyleImage],
      [this.getTranslation('fenderHeightLabel'), this.getCombinedFenderHeight()],
      [this.getTranslation('stirrupsLabel'), stirrupType, stirrupImage],
      [this.getTranslation('stirrupMeasurementsLabel'), stirrupMeasurements],
      [this.getTranslation('jockeySeat'), this.getNumberedRadioValue('jockeySeat'), jockeySeatImage],
      [this.getTranslation('seatStyle'), this.getNumberedRadioValue('seatStyle'), seatStyleImage],
      [this.getTranslation('seatOptions'), this.getNumberedRadioValue('seatOptions'), seatOptionsImage],
    ];

    this.addDataTable(designData.filter(item => item[1]));
    this.addSectionDivider();
  }

  async addToolingOptions() {
    // Verificar se o Saddle Build selecionado é "Full Neoprene" (que não tem tooling)
    const saddleBuild = this.getCheckedRadioValue('saddleBuild');
    if (saddleBuild === 'Full Neoprene') {
      // Se for Full Neoprene, não mostrar as opções de tooling
      return;
    }

    // Para Hybrid, não verificar tooledCoverage pois não é usado
    // Para Full Leather, verificar se tooledCoverage foi selecionado
    if (saddleBuild === 'Full Leather') {
      const toolingOption = this.getCheckedRadioValue('tooledCoverage');
      if (!toolingOption) return;
    }

    this.addSectionTitle(this.getTranslation('toolingOptions'));

    // Collect all tooling data in a single array
    const toolingData = [];

    // Grupo 1 – Cobertura (apenas para Full Leather)
    if (saddleBuild === 'Full Leather') {
      const toolingOption = this.getCheckedRadioValue('tooledCoverage');
      const tooledCoverageImage = await this.getSelectedImage('tooledCoverage');
      if (toolingOption) {
        toolingData.push([this.getTranslation('tooledCoverage'), this.getOptionTranslation('tooledCoverage', toolingOption), tooledCoverageImage]);
      }
    }

    // Grupo 2 – Plain Parts (apenas para Full Leather)
    if (saddleBuild === 'Full Leather') {
      const leatherColorImage = await this.getSelectedImage('leatherColor');
      const plainPartsValue = this.getNumberedRadioValue('leatherColor');
      if (plainPartsValue) {
        toolingData.push([this.getTranslation('leatherColorLabel'), plainPartsValue, leatherColorImage]);
      }
    }

    // Grupo 3 – Tooled Parts (para Full Leather e Hybrid)
    const leatherColorTooledImage = await this.getSelectedImage('leatherColorTooled');
    const tooledPartsValue = this.getNumberedRadioValue('leatherColorTooled');
    if (tooledPartsValue) {
      toolingData.push([this.getTranslation('leatherColorTooled'), tooledPartsValue, leatherColorTooledImage]);
    }

    // Grupo 4 – General Tooling (para Full Leather e Hybrid)
    const toolingPatternImage = await this.getSelectedImage('toolingPattern');
    const generalToolingValue = this.getNumberedRadioValue('toolingPattern');
    if (generalToolingValue) {
      toolingData.push([this.getTranslation('toolingPattern'), generalToolingValue, toolingPatternImage]);
    }

    // Grupo 5 – Border Tooling (para Full Leather e Hybrid)
    const toolingPatternBorderImage = await this.getSelectedImage('toolingPatternBorder');
    const borderToolingValue = this.getNumberedRadioValue('toolingPatternBorder');
    if (borderToolingValue) {
      toolingData.push([this.getTranslation('toolingPatternBorder'), borderToolingValue, toolingPatternBorderImage]);
    }

    // Add all tooling data as a single table with proper option dividers
    if (toolingData.length > 0) {
      this.addDataTable(toolingData);
    }

    this.addSectionDivider();
  }

  async addLiningRigging() {
    this.addSectionTitle(this.getTranslation('liningRigging'));

    // Obter imagens selecionadas
    const liningTypeImage = await this.getSelectedImage('liningType');
    const riggingStyleImage = await this.getSelectedImage('riggingStyle');

    const liningData = [
      [this.getTranslation('liningType'), this.getNumberedRadioValue('liningType'), liningTypeImage],
      [this.getTranslation('riggingStyle'), this.getNumberedRadioValue('riggingStyle'), riggingStyleImage],
    ];

    this.addDataTable(liningData.filter(item => item[1]));
    this.addSectionDivider();
  }

  async addAccessories() {
    this.addSectionTitle(this.getTranslation('accessoriesOptions'));

    // Obter imagens selecionadas
    const accessoriesGroupImage = await this.getMultipleSelectedImages('accessoriesGroup');
    const buckstitchingImage = await this.getSelectedImage('buckstitching');
    const studsImage = await this.getSelectedImage('studs');
    const studsColorsImage = await this.getSelectedImage('studsColors');
    const backCinchImage = await this.getSelectedImage('backCinch');
    const backSkirtImage = await this.getSelectedImage('backSkirt');
    const conchosImage = await this.getSelectedImage('conchos');

    // Verificar se buckstitching foi selecionado
    const buckstitchingSelected = this.getCheckedRadioValue('buckstitching');

    // Verificar se studs foi selecionado
    const studsSelected = this.getCheckedRadioValue('studs');

    const accessoriesData = [
      [this.getTranslation('additionalFeatures'), this.getMultipleCheckedValues('accessoriesGroup'), accessoriesGroupImage],
      [this.getTranslation('buckStitchingStyle'), this.getNumberedRadioValue('buckstitching'), buckstitchingImage],
      [this.getTranslation('studs'), this.getNumberedRadioValue('studs'), studsImage],
      [this.getTranslation('backCinch'), this.getNumberedRadioValue('backCinch'), backCinchImage],
      [this.getTranslation('backOfSkirt'), this.getNumberedRadioValue('backSkirt'), backSkirtImage],
      [this.getTranslation('conchos'), this.getCheckedValue('conchos'), conchosImage],
    ];

    // Adicionar Buck Stitching Color apenas se buckstitching foi selecionado
    if (buckstitchingSelected) {
      accessoriesData.splice(2, 0, [this.getTranslation('buckStitchColor'), this.getFieldValue('buckStitchColor')]);
    }

    // Adicionar Studs Colors apenas se studs foi selecionado
    if (studsSelected) {
      const studsColorIndex = buckstitchingSelected ? 4 : 3; // Ajustar índice baseado na presença do Buck Stitching Color
      accessoriesData.splice(studsColorIndex, 0, [this.getTranslation('studsColorsLabel'), this.getNumberedRadioValue('studsColors'), studsColorsImage]);
    }

    this.addDataTable(accessoriesData.filter(item => item[1]));

    const specialNotes = this.getFieldValue('specialNotes');
    if (specialNotes) {
      this.checkPageBreak(20);
      this.doc.setFont(undefined, 'bold');
      this.doc.text(this.getTranslation('specialNotes'), this.leftMargin, this.yPosition);
      this.yPosition += 7;
      this.doc.setFont(undefined, 'normal');
      const splitNotes = this.doc.splitTextToSize(specialNotes, this.rightMargin - this.leftMargin);
      this.doc.text(splitNotes, this.leftMargin, this.yPosition);
      this.yPosition += splitNotes.length * 5;
    }

    this.addSectionDivider();
  }

  addPaymentShipping() {
    // Não incluir seção PAYMENT & SHIPPING para PDFs em português
    if (this.language === 'pt') {
      return;
    }

    this.addSectionTitle(this.getTranslation('paymentShipping'));

    const paymentData = [
      [this.getTranslation('calculatedPrice'), '$' + (this.getFieldValue('price') || '0.00')],
      [this.getTranslation('deposit'), '$' + (this.getFieldValue('deposit') || '0.00')],
      [this.getTranslation('balanceDue'), '$' + (this.getFieldValue('balanceDue') || '0.00')],
      [this.getTranslation('shippingMethod'), this.getNumberedRadioValue('shippingMethod')],
      [this.getTranslation('paymentMethod'), this.getNumberedRadioValue('paymentMethod')],
      [this.getTranslation('otherPayment'), this.getFieldValue('otherPaymentMethod')],
    ];

    this.addDataTable(paymentData.filter(item => item[1] && item[1] !== '$'));

    this.checkPageBreak(10);
    this.doc.setFont(undefined, 'bold');
    this.doc.setFontSize(12);
    this.yPosition += 10;
    this.doc.setFontSize(10);

    this.addSectionDivider();
  }

  addFooter() {
    const footerY = 297 - this.bottomMargin + 4;

    // Gold line above footer
    this.doc.setDrawColor(124, 67, 34);
    this.doc.setLineWidth(0.6);
    this.doc.line(this.leftMargin, footerY - 5, this.rightMargin, footerY - 5);

    this.doc.setFontSize(8);
    this.doc.setFont(undefined, 'italic');
    this.doc.setTextColor(100, 70, 50);
    this.doc.text(this.getTranslation('footerText'), 105, footerY, { align: 'center' });

    // Reset
    this.doc.setTextColor(0, 0, 0);
    this.doc.setDrawColor(0, 0, 0);
    this.doc.setLineWidth(0.2);
  }

  addSectionTitle(title) {
    this.checkPageBreak(18);
    const sectionW = this.rightMargin - this.leftMargin;
    const sectionH = 8;

    // Background bar
    this.doc.setFillColor(124, 67, 34);
    this.doc.rect(this.leftMargin, this.yPosition - 5.5, sectionW, sectionH, 'F');

    // Left accent strip (darker)
    this.doc.setFillColor(75, 36, 18);
    this.doc.rect(this.leftMargin, this.yPosition - 5.5, 3, sectionH, 'F');

    // Title text in white
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont(undefined, 'bold');
    this.doc.setFontSize(10);
    this.doc.text(title.toUpperCase(), this.leftMargin + 6, this.yPosition, {});

    // Reset
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont(undefined, 'normal');
    this.doc.setFontSize(10);

    this.yPosition += 8;
  }

  addDataTable(data) {
    const validData = data.filter(([label, value]) => value);
    const labelColW = 62;
    const imgColW = 42;
    const rowPadV = 3; // vertical padding inside each row

    validData.forEach(([label, value, imageData], index) => {
      const hasImage = imageData && imageData !== null;
      const isMultiImage = hasImage && Array.isArray(imageData);
      const isSingleImage = hasImage && !isMultiImage;

      // ── Calculate single image dimensions first (needed for row height) ──
      let singleImgW = 0, singleImgH = 0, singleBase64 = null, singleFormat = null;
      if (isSingleImage) {
        const maxImgW = imgColW - 2;
        const maxImgH = 28;
        if (typeof imageData === 'object' && imageData.base64) {
          singleBase64 = imageData.base64;
          const d = this.calculateImageDimensions(imageData.width, imageData.height, maxImgW, maxImgH);
          singleImgW = d.width;
          singleImgH = d.height;
        } else {
          singleBase64 = imageData;
          singleImgW = maxImgW;
          singleImgH = maxImgH;
        }
        singleFormat = singleBase64.startsWith('data:image/png') ? 'PNG' : 'JPEG';
      }

      // ── Calculate text dimensions ──
      const valueColW = isSingleImage
        ? (this.rightMargin - this.leftMargin - labelColW - imgColW)
        : (this.rightMargin - this.leftMargin - labelColW);
      const splitValue = this.doc.splitTextToSize(String(value), valueColW);
      const textHeight = Math.max(splitValue.length * 5, 6);

      // ── Row height ──
      const contentH = isSingleImage
        ? Math.max(textHeight, singleImgH)
        : textHeight;
      const rowH = contentH + rowPadV * 2;

      this.checkPageBreak(rowH + 2);

      // ── Alternating row background ──
      if (index % 2 === 0) {
        this.doc.setFillColor(250, 246, 242);
        this.doc.rect(this.leftMargin, this.yPosition - rowPadV, this.rightMargin - this.leftMargin, rowH, 'F');
      }

      // ── Left accent dot ──
      this.doc.setFillColor(201, 160, 106);
      this.doc.rect(this.leftMargin, this.yPosition - rowPadV, 2, rowH, 'F');

      const textBaseline = this.yPosition + rowPadV;

      // ── Label ──
      this.doc.setFont(undefined, 'bold');
      this.doc.setFontSize(9);
      this.doc.setTextColor(75, 36, 18);
      this.doc.text(label, this.leftMargin + 4, textBaseline);

      // ── Value ──
      this.doc.setFont(undefined, 'normal');
      this.doc.setFontSize(9);
      this.doc.setTextColor(50, 50, 50);
      this.doc.text(splitValue, this.leftMargin + labelColW, textBaseline);

      // ── Single image on the right ──
      if (isSingleImage && singleBase64) {
        try {
          const imgX = this.rightMargin - singleImgW - 1;
          const imgY = this.yPosition - rowPadV + (rowH - singleImgH) / 2;
          this.doc.addImage(singleBase64, singleFormat, imgX, imgY, singleImgW, singleImgH);
        } catch (e) {
          console.warn('Erro ao adicionar imagem ao PDF:', e);
        }
      }

      // Reset colors
      this.doc.setTextColor(0, 0, 0);
      this.doc.setFont(undefined, 'normal');
      this.doc.setFontSize(10);

      this.yPosition += rowH;

      // ── Multiple images below the row ──
      if (isMultiImage) {
        const maxImgW = 38;
        const maxImgH = 28;
        let currentX = this.leftMargin + labelColW;
        let maxLineH = 0;
        this.checkPageBreak(maxImgH + 6);

        imageData.forEach((singleImageData) => {
          let imgW = maxImgW, imgH = maxImgH, b64 = singleImageData;
          if (typeof singleImageData === 'object' && singleImageData.base64) {
            b64 = singleImageData.base64;
            const d = this.calculateImageDimensions(singleImageData.width, singleImageData.height, maxImgW, maxImgH);
            imgW = d.width; imgH = d.height;
          }
          if (currentX + imgW > this.rightMargin) {
            this.yPosition += maxLineH + 3;
            currentX = this.leftMargin + labelColW;
            maxLineH = 0;
            this.checkPageBreak(maxImgH + 4);
          }
          try {
            const fmt = b64.startsWith('data:image/png') ? 'PNG' : 'JPEG';
            this.doc.addImage(b64, fmt, currentX, this.yPosition, imgW, imgH);
          } catch (e) {
            console.warn('Erro ao adicionar imagem ao PDF:', e);
          }
          currentX += imgW + 4;
          maxLineH = Math.max(maxLineH, imgH);
        });
        this.yPosition += maxLineH + 5;
      }

      // ── Option divider (except last row) ──
      if (index < validData.length - 1) {
        this.addOptionDivider();
      }
    });
  }

  addSectionDivider() {
    this.checkPageBreak(16);
    this.yPosition += 4;
    this.doc.setDrawColor(201, 160, 106);
    this.doc.setLineWidth(0.6);
    this.doc.line(this.leftMargin, this.yPosition, this.rightMargin, this.yPosition);
    this.doc.setDrawColor(0, 0, 0);
    this.doc.setLineWidth(0.2);
    this.yPosition += 12;
  }

  addOptionDivider() {
    this.checkPageBreak(8);
    this.doc.setDrawColor(225, 210, 195);
    this.doc.setLineWidth(0.2);
    this.doc.line(this.leftMargin + 4, this.yPosition, this.rightMargin - 4, this.yPosition);
    this.doc.setDrawColor(0, 0, 0);
    this.yPosition += 7;
  }

  checkPageBreak(requiredSpace) {
    if (this.yPosition + requiredSpace > this.pageHeight) {
      this.doc.addPage();
      this.yPosition = this.topMargin;
    }
  }

  getFieldValue(fieldName) {
    const $field = this.$form.find(`[name="${fieldName}"]`);
    return $field.length ? $field.val() : '';
  }

  getCheckedRadioValue(fieldName) {
    const $field = this.$form.find(`[name="${fieldName}"]:checked`);
    return $field.length ? $field.val() : '';
  }

  getCombinedFenderHeight() {
    const fenderHeight = this.getFieldValue('fenderHeight');
    if (!fenderHeight) return '';

    // Mapear altura para tamanho baseado na tabela HTML
    const heightToSizeMap = {
      '45cm': 'Adult',
      '39cm': 'Youth',
      '33.5cm': 'Child'
    };

    // Se o valor já está no formato "Size - Height", extrair apenas o tamanho
    if (fenderHeight.includes(' - ')) {
      const size = fenderHeight.split(' - ')[0];
      return size;
    }

    // Se é apenas a altura, mapear para o tamanho correspondente
    const size = heightToSizeMap[fenderHeight];
    if (size) {
      const translatedSize = this.getTranslation(`stirrup${size}`) || size;
      return translatedSize;
    }

    // Se não conseguir mapear, retornar o valor original
    return fenderHeight;
  }

  getStirrupMeasurements(stirrupSize) {
    if (!stirrupSize) return '';

    // Mapear tamanho para tradução
    const sizeKey = stirrupSize.toLowerCase();
    const sizeLabel = this.getTranslation(`stirrup${stirrupSize.charAt(0).toUpperCase() + stirrupSize.slice(1)}`) || stirrupSize;

    // Retornar apenas o nome do tamanho traduzido (sem medidas)
    return sizeLabel;
  }

  getTranslatedFieldValue(fieldName) {
    const value = this.getFieldValue(fieldName);
    if (!value) return '';
    return this.getOptionTranslation(fieldName, value);
  }

  getTranslatedRadioValue(fieldName) {
    const value = this.getCheckedRadioValue(fieldName);
    if (!value) return '';
    return this.getOptionTranslation(fieldName, value);
  }

  getNumberedRadioValue(fieldName) {
    // Check if the field group is disabled first
    if (this.isFieldGroupDisabled(fieldName)) {
      return this.getNoSelectionMessage(fieldName);
    }

    const $field = this.$form.find(`[name="${fieldName}"]:checked`);
    if ($field.length) {
      const allFields = this.$form.find(`[name="${fieldName}"]`);
      const checkedIndex = allFields.index($field) + 1; // Start from 1
      const formattedIndex = checkedIndex.toString().padStart(2, '0'); // Format as 01, 02, etc.
      const originalValue = $field.val();
      const translatedValue = this.getOptionTranslation(fieldName, originalValue);
      return `${formattedIndex} - ${translatedValue}`;
    }
    return '';
  }

  getCheckedValue(fieldName) {
    // Check if the field group is disabled first
    if (this.isFieldGroupDisabled(fieldName)) {
      return this.getNoSelectionMessage(fieldName);
    }

    const $field = this.$form.find(`[name="${fieldName}"]:checked`);
    if ($field.length) {
      const allFields = this.$form.find(`[name="${fieldName}"]`);
      const checkedIndex = allFields.index($field) + 1; // Start from 1
      const formattedIndex = checkedIndex.toString().padStart(2, '0'); // Format as 01, 02, etc.
      const originalValue = $field.val();
      const translatedValue = this.getOptionTranslation(fieldName, originalValue);
      return `${formattedIndex} - ${translatedValue}`;
    }
    return '';
  }

  getMultipleCheckedValues(fieldName) {
    const $checkedFields = this.$form.find(`[name="${fieldName}"]:checked`);
    if ($checkedFields.length) {
      const allFields = this.$form.find(`[name="${fieldName}"]`);
      const values = [];

      $checkedFields.each((index, field) => {
        const $field = $(field);
        const checkedIndex = allFields.index($field) + 1; // Start from 1
        const formattedIndex = checkedIndex.toString().padStart(2, '0'); // Format as 01, 02, etc.
        let originalValue = $field.val();

        // Verificar se é Saddle String e adicionar a quantidade
        if (originalValue === 'Saddle String 4 or 6') {
          const saddleStringQuantity = this.$form.find('#saddleStringQuantity').val();
          if (saddleStringQuantity) {
            originalValue = `Saddle String ${saddleStringQuantity}`;
          }
        }

        const translatedValue = this.getOptionTranslation(fieldName, originalValue);
        values.push(`${formattedIndex} - ${translatedValue}`);
      });

      return values.join(', ');
    }
    return '';
  }

  getCheckedValues(fieldName) {
    const values = [];
    const self = this;
    this.$form.find(`[name="${fieldName}"]:checked`).each(function () {
      const originalValue = $(this).val();
      const translatedValue = self.getOptionTranslation(fieldName, originalValue);
      values.push(translatedValue);
    });
    return values;
  }
}