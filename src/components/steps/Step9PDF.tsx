import { useState } from 'react';
import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import { imageToBase64, getImagePath } from '../../hooks/usePDFImages';
import type { ShippingMethod, PaymentMethod } from '../../types/saddle';
import stepStyles from './Step.module.css';
import styles from './Step9PDF.module.css';

type PDFStatus = 'idle' | 'generating' | 'done' | 'error';
type ImgData = { base64: string; width: number; height: number } | null;

export function Step9PDF() {
  const { formData, updateFinish, reset } = useSaddleForm();
  const { showOtherPayment } = useConditionalFields();
  const { t, tOption, language } = useTranslation();
  const isPt = language === 'pt';
  const [status, setStatus] = useState<PDFStatus>('idle');

  const { customer, specs, design, tooling, liningRigging, accessories, finish } = formData;
  const f = finish;

  // Load image for a field
  const loadImg = async (field: string, value?: string): Promise<ImgData> => {
    const path = getImagePath(field, value);
    if (!path) return null;
    return imageToBase64(path);
  };

  const generatePDF = async (lang: 'en' | 'pt') => {
    setStatus('generating');
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      const isP = lang === 'pt';
      const lm = 14;
      const rm = 196;
      const cur = isP ? 'R$' : '$';
      const now = new Date();

      const [treeI,buildI,skirtI,cantleI,fenderI,jockeyI,seatStyleI,stirrupI,liningI,backCinchI,backSkirtI,buckI,studsI,studsColorI] = await Promise.all([
        loadImg('treeType', specs.treeType), loadImg('saddleBuild', specs.saddleBuild),
        loadImg('skirtStyle', design.skirtStyle), loadImg('cantleStyle', design.cantleStyle),
        loadImg('fenderStyle', design.fenderStyle), loadImg('jockeySeat', design.jockeySeat),
        loadImg('seatStyle', design.seatStyle), loadImg('stirrups', design.stirrups),
        loadImg('liningType', liningRigging.liningType), loadImg('backCinch', finish.backCinch),
        loadImg('backSkirt', finish.backSkirt), loadImg('buckstitching', accessories.buckstitching),
        loadImg('studs', accessories.studs), loadImg('studsColors', accessories.studsColors),
      ]);

      let y = 14;
      const checkPage = (h: number) => { if (y + h > 280) { doc.addPage(); y = 14; } };

      doc.setTextColor(0); doc.setFontSize(15); doc.setFont('helvetica', 'bold');
      doc.text('Tomahawk Barrel Saddle', lm, y); y += 5;
      doc.setFontSize(8); doc.setFont('helvetica', 'normal'); doc.setTextColor(100,100,100);
      doc.text(isP ? 'Pedido Personalizado' : 'Custom Order', lm, y);
      doc.text(now.toLocaleDateString(isP ? 'pt-BR' : 'en-US'), rm, y, { align: 'right' });
      y += 2; doc.setDrawColor(0); doc.setLineWidth(0.3); doc.line(lm, y, rm, y); y += 5;

      type Item = { label: string; value: string; img?: ImgData };

      const addTitle = (t: string) => {
        checkPage(8); doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(0);
        doc.text(t.toUpperCase(), lm, y); y += 1;
        doc.setLineWidth(0.2); doc.line(lm, y, rm, y); y += 3;
      };

      const addTextGrid = (items: Item[]) => {
        const f = items.filter(i => i.value.length > 0 && !i.img);
        if (!f.length) return;
        const half = (rm - lm) / 2; const lw = 26;
        for (let i = 0; i < f.length; i += 2) {
          checkPage(4.5);
          const a = f[i], b = f[i+1];
          doc.setFont('helvetica', 'bold'); doc.setFontSize(6.5); doc.setTextColor(90,90,90);
          doc.text(a.label, lm, y);
          doc.setFont('helvetica', 'normal'); doc.setTextColor(0);
          doc.text(doc.splitTextToSize(a.value, half - lw - 1), lm + lw, y);
          if (b) {
            const rx = lm + half;
            doc.setFont('helvetica', 'bold'); doc.setTextColor(90,90,90);
            doc.text(b.label, rx, y);
            doc.setFont('helvetica', 'normal'); doc.setTextColor(0);
            doc.text(doc.splitTextToSize(b.value, half - lw - 1), rx + lw, y);
          }
          y += 4;
        }
      };

      const addCards = (items: Item[]) => {
        const f = items.filter(i => i.value.length > 0 && i.img);
        if (!f.length) return;
        const cardW = 28; const cardImgH = 18; const cardH = cardImgH + 7; const gap = 3;
        const perRow = Math.floor((rm - lm + gap) / (cardW + gap));
        let cx = lm; let col = 0;
        checkPage(cardH + 2);
        f.forEach((item) => {
          if (col >= perRow) { y += cardH + 1; cx = lm; col = 0; checkPage(cardH + 2); }
          // Card border
          doc.setDrawColor(180, 170, 160);
          doc.setLineWidth(0.3);
          doc.roundedRect(cx - 0.5, y - 1, cardW + 1, cardH, 2, 2, 'S');

          if (item.img) {
            try {
              const ratio = item.img.width / item.img.height;
              let iw = cardW, ih = cardW / ratio;
              if (ih > cardImgH) { ih = cardImgH; iw = cardImgH * ratio; }
              doc.addImage(item.img.base64, 'JPEG', cx + (cardW - iw) / 2, y, iw, ih);
            } catch { /* skip */ }
          }
          doc.setFontSize(5); doc.setTextColor(60,60,60); doc.setFont('helvetica', 'bold');
          const lines = doc.splitTextToSize(item.label + ': ' + item.value, cardW - 2);
          doc.text(lines, cx + cardW / 2, y + cardImgH + 2, { align: 'center' });
          cx += cardW + gap; col++;
        });
        y += cardH + 2;
      };

      const addSection = (title: string, items: Item[]) => {
        const filled = items.filter(i => i.value.length > 0);
        if (!filled.length) return;
        addTitle(title); addTextGrid(filled); addCards(filled); y += 1;
      };

      addSection(isP ? 'Cliente' : 'Customer', [
        { label: isP ? 'Nome' : 'Name', value: customer.customerName ?? '' },
        { label: isP ? 'Telefone' : 'Phone', value: customer.phone ?? '' },
        { label: 'Email', value: customer.email ?? '' },
        { label: isP ? 'Endereco' : 'Address', value: (customer.address ?? '').replace(/\n/g, ', ') },
      ]);

      addSection(isP ? 'Especificacoes' : 'Specifications', [
        { label: isP ? 'Assento' : 'Seat', value: specs.seatSize ? specs.seatSize + '"' : '' },
        { label: isP ? 'Armacao' : 'Tree', value: specs.treeType ?? '', img: treeI },
        { label: 'Gullet', value: specs.gulletSize === 'other' ? (specs.gulletOther ?? '') : (specs.gulletSize ?? '') },
        { label: isP ? 'Modelo' : 'Build', value: specs.saddleBuild ?? '', img: buildI },
        { label: isP ? 'Estilo' : 'Style', value: specs.style ? 'Style ' + specs.style : '' },
        { label: 'Neoprene', value: specs.neopreneType ?? '' },
        { label: isP ? 'Cor Neo.' : 'Neo. Col', value: specs.neopreneColor ?? '' },
      ]);

      addSection(isP ? 'Personalizacao' : 'Design', [
        { label: isP ? 'Aba' : 'Skirt', value: design.skirtStyle ?? '', img: skirtI },
        { label: 'Cantle', value: design.cantleStyle ?? '', img: cantleI },
        { label: isP ? 'Paralama' : 'Fender', value: design.fenderStyle ?? '', img: fenderI },
        { label: isP ? 'Altura' : 'Fender H.', value: design.fenderHeight ?? '' },
        { label: isP ? 'Estribos' : 'Stirrups', value: design.stirrups ?? '', img: stirrupI },
        { label: 'Jockey', value: design.jockeySeat ?? '', img: jockeyI },
        { label: isP ? 'Assento' : 'Seat', value: design.seatStyle ?? '', img: seatStyleI },
        { label: isP ? 'Cor' : 'Seat Color', value: design.seatOptions ?? '' },
      ]);

      if (specs.saddleBuild !== 'Full Neoprene') {
        addSection(isP ? 'Bordado' : 'Tooling', [
          { label: isP ? 'Cobertura' : 'Coverage', value: tooling.tooledCoverage ?? '' },
          { label: isP ? 'Couro' : 'Leather', value: tooling.leatherColor ?? '' },
          { label: isP ? 'Padrao' : 'Pattern', value: tooling.toolingPattern ?? '' },
          { label: isP ? 'Borda' : 'Border', value: tooling.toolingPatternBorder ?? '' },
          { label: isP ? 'Couro Bord.' : 'Tooled', value: tooling.leatherColorTooled ?? '' },
        ]);
      }

      addSection(isP ? 'Forro & Rigging' : 'Lining & Rigging', [
        { label: isP ? 'Forro' : 'Lining', value: liningRigging.liningType ?? '', img: liningI },
        { label: 'Rigging', value: liningRigging.riggingStyle ?? '' },
      ]);

      addSection(isP ? 'Acessorios' : 'Accessories', [
        { label: isP ? 'Tenteado' : 'Buckstitch', value: accessories.buckstitching ?? '', img: buckI },
        { label: isP ? 'Cor' : 'Stitch Col.', value: accessories.buckStitchColor ?? '' },
        { label: isP ? 'Tachas' : 'Studs', value: accessories.studs ?? '', img: studsI },
        { label: isP ? 'Cor Tachas' : 'Studs Col.', value: accessories.studsColors ?? '', img: studsColorI },
        { label: isP ? 'Adicionais' : 'Extras', value: accessories.accessoriesGroup?.join(', ') ?? '' },
      ]);

      addSection(isP ? 'Acabamento Traseiro' : 'Saddle Back', [
        { label: isP ? 'Barrigueira' : 'Back Cinch', value: finish.backCinch ?? '', img: backCinchI },
        { label: isP ? 'Aba Tras.' : 'Back Skirt', value: finish.backSkirt ?? '', img: backSkirtI },
        { label: 'Concho', value: finish.conchos ? '#' + finish.conchos : '' },
        { label: isP ? 'Observacoes' : 'Notes', value: finish.specialNotes ?? '' },
      ]);

      addSection(isP ? 'Envio & Pagamento' : 'Shipping & Payment', [
        { label: isP ? 'Envio' : 'Shipping', value: finish.shippingMethod ?? (isP ? 'Nao informado' : 'Not specified') },
        { label: isP ? 'Pagamento' : 'Payment', value: finish.paymentMethod ?? (isP ? 'Nao informado' : 'Not specified') },
        { label: isP ? 'Preco' : 'Price', value: finish.price ? cur + ' ' + finish.price.toFixed(2) : '' },
        { label: isP ? 'Deposito' : 'Deposit', value: finish.deposit ? cur + ' ' + finish.deposit.toFixed(2) : '' },
        { label: isP ? 'Saldo' : 'Balance', value: finish.balanceDue ? cur + ' ' + finish.balanceDue.toFixed(2) : '' },
      ]);

      const pages = doc.getNumberOfPages();
      for (let p = 1; p <= pages; p++) {
        doc.setPage(p); doc.setDrawColor(0); doc.setLineWidth(0.15); doc.line(lm, 285, rm, 285);
        doc.setFontSize(5.5); doc.setFont('helvetica', 'normal'); doc.setTextColor(130,130,130);
        doc.text('Tomahawk Barrel Saddle', lm, 289);
        doc.text(p + '/' + pages, rm, 289, { align: 'right' });
      }

      const blob = doc.output('blob');
      window.open(URL.createObjectURL(blob), '_blank');
      const cname = customer.customerName?.replace(/\s+/g, '_') || 'Customer';
      doc.save('Tomahawk_' + cname + '_' + now.toISOString().slice(0,10) + '_' + lang.toUpperCase() + '.pdf');
      setStatus('done');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <WizardStep stepId={9}>
      <div className={styles.container}>
        <div className={stepStyles.field}>
          <label>{t('specialNotesLabel')}</label>
          <textarea rows={3} value={f.specialNotes ?? ''} onChange={(e) => updateFinish({ specialNotes: e.target.value })} />
        </div>

        <div className={stepStyles.field}>
          <label>{t('shippingMethodLabel')} <span className={stepStyles.req}>*</span></label>
          <RadioGrid<ShippingMethod>
            name="shippingMethod" value={f.shippingMethod}
            onChange={(v) => updateFinish({ shippingMethod: v })}
            textOnly
            options={[
              { value: 'Local Pickup',    label: tOption('shippingMethod', 'Local Pickup') },
              { value: 'Ship to Address', label: tOption('shippingMethod', 'Ship to Address') },
            ]}
          />
        </div>

        <div className={stepStyles.field}>
          <label>{t('paymentMethodLabel')} <span className={stepStyles.req}>*</span></label>
          <RadioGrid<PaymentMethod>
            name="paymentMethod" value={f.paymentMethod}
            onChange={(v) => updateFinish({ paymentMethod: v, otherPaymentMethod: v !== 'Other' ? undefined : f.otherPaymentMethod })}
            textOnly
            options={[
              { value: 'PayPal',      label: tOption('paymentMethod', 'PayPal') },
              { value: 'Venmo',       label: tOption('paymentMethod', 'Venmo') },
              { value: 'e-Transfer',  label: tOption('paymentMethod', 'e-Transfer') },
              { value: 'Credit Card', label: tOption('paymentMethod', 'Credit Card') },
              { value: 'Other',       label: tOption('paymentMethod', 'Other') },
            ]}
          />
        </div>

        {showOtherPayment && (
          <div className={stepStyles.field}>
            <label>{t('otherPaymentMethodLabel')} <span className={stepStyles.req}>*</span></label>
            <input type="text" value={f.otherPaymentMethod ?? ''} onChange={(e) => updateFinish({ otherPaymentMethod: e.target.value })} />
          </div>
        )}

        <div className={stepStyles.grid2}>
          <div className={stepStyles.field}>
            <label>{t('calculatedPriceLabel')}</label>
            <input type="text" value={(f.price ?? 0).toFixed(2)} disabled style={{ background: '#e6ddd2', cursor: 'not-allowed' }} />
          </div>
          <div className={stepStyles.field}>
            <label>{isPt ? 'Entrada (%)' : 'Deposit (%)'}</label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={f.depositPercent ?? ''}
              placeholder="50"
              onChange={(e) => updateFinish({ depositPercent: e.target.value === '' ? undefined : Number(e.target.value) })}
            />
          </div>
          <div className={stepStyles.field}>
            <label>{t('balanceDueLabel')}</label>
            <input type="text" value={(f.balanceDue ?? 0).toFixed(2)} disabled style={{ background: '#e6ddd2', cursor: 'not-allowed' }} />
          </div>
        </div>

        <div className={styles.actionRow}>
          <button
            type="button"
            className={`${styles.generateBtn} ${status === 'generating' ? styles.generating : ''}`}
            onClick={() => generatePDF(language)}
            disabled={status === 'generating'}
          >
            {status === 'generating'
              ? (isPt ? '⏳ Gerando...' : '⏳ Generating...')
              : status === 'done'
              ? (isPt ? '✅ PDF Gerado!' : '✅ PDF Generated!')
              : (isPt ? '📄 Gerar PDF' : '📄 Generate PDF')}
          </button>
          <button type="button" className={styles.newOrderBtn} onClick={reset}>
            {isPt ? '🔄 Personalizar um Novo' : '🔄 Customize a New One'}
          </button>
        </div>

        {status === 'done' && (
          <div className={styles.successMsg}>
            <p>{isPt ? 'PDF aberto em nova aba e salvo!' : 'PDF opened in new tab and saved!'}</p>
          </div>
        )}
        {status === 'error' && (
          <p className={styles.errorMsg}>{isPt ? '❌ Erro ao gerar PDF.' : '❌ Error generating PDF.'}</p>
        )}
      </div>
    </WizardStep>
  );
}
