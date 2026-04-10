import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import type { BuckstitchingStyle, StudsStyle, StudsColor, AccessoryItem } from '../../types/saddle';
import styles from './Step.module.css';
import accStyles from './Step6Accessories.module.css';

// ── Buck Stitch Colors ────────────────────────
const BUCK_COLORS: { value: string; label: string; css: string }[] = [
  { value: '519 Branco',            label: '519 Branco',            css: 'white' },
  { value: '529 Marfim',            label: '529 Marfim',            css: '#FFF8DC' },
  { value: '583 Vermelho Tomate',   label: '583 Vermelho Tomate',   css: 'tomato' },
  { value: '813 Rosa Bebê',         label: '813 Rosa Bebê',         css: 'pink' },
  { value: '517 Laranja',           label: '517 Laranja',           css: 'orange' },
  { value: '550 Púrpura',           label: '550 Púrpura',           css: 'purple' },
  { value: '988 Rosê',              label: '988 Rosê',              css: '#EEC9B7' },
  { value: '527 Pink',              label: '527 Pink',              css: 'deeppink' },
  { value: '542 Rosa Escuro',       label: '542 Rosa Escuro',       css: '#C71585' },
  { value: '549 Magenta',           label: '549 Magenta',           css: 'magenta' },
  { value: '528 Lilás',             label: '528 Lilás',             css: '#C8A2C8' },
  { value: '503 Azul Celeste',      label: '503 Azul Celeste',      css: 'skyblue' },
  { value: '501 Azul Turquesa',     label: '501 Azul Turquesa',     css: 'turquoise' },
  { value: '531 Marrom',            label: '531 Marrom',            css: 'saddlebrown' },
  { value: '520 Preto',             label: '520 Preto',             css: 'black' },
  { value: '822 Verde Country',     label: '822 Verde Country',     css: 'mediumaquamarine' },
  { value: '511 Verde Bandeira',    label: '511 Verde Bandeira',    css: 'green' },
];

// ── Accessories with images ───────────────────
const ACCESSORY_OPTIONS: { value: AccessoryItem; label: string; image: string }[] = [
  { value: 'Hoof Pick Holder',        label: 'Hoof Pick Holder',        image: '/imgs/16-AcessoriesOptions/01-Hoof Pick Holder_opt.webp' },
  { value: 'Hoof Pick Holder on Skirt', label: 'Hoof Pick Holder on Skirt', image: '/imgs/16-AcessoriesOptions/01-Hoof Pick Holder_opt.webp' },
  { value: 'Rig Guard',               label: 'Rig Guard',               image: '/imgs/16-AcessoriesOptions/03-Rig Guard_opt.webp' },
  { value: 'Full Back Cinch',         label: 'Full Back Cinch',         image: '/imgs/16-AcessoriesOptions/04-Full Back Cinch_opt.webp' },
  { value: 'Saddle String 4 or 6',    label: 'Saddle String 4 or 6',    image: '/imgs/16-AcessoriesOptions/05-Saddle String 4 or 6_opt.webp' },
  { value: 'Back Cinch Hole Only',    label: 'Back Cinch Hole Only',    image: '/imgs/16-AcessoriesOptions/06-BackCinchHoleOnly_opt.webp' },
];

export function Step6Accessories() {
  const { formData, updateAccessories } = useSaddleForm();
  const { showBuckStitchColor, showStudsColors, showStringQuantity } = useConditionalFields();
  const { t, tOption, language } = useTranslation();
  const acc = formData.accessories;

  const toggleAccessory = (item: AccessoryItem) => {
    const current = acc.accessoriesGroup ?? [];
    const next = current.includes(item)
      ? current.filter((a) => a !== item)
      : [...current, item];
    updateAccessories({ accessoriesGroup: next });
  };

  return (
    <WizardStep stepId={6}>

      {/* ── Buckstitching ── */}
      <div className={styles.field}>
        <label>{t('buckStitchingStyleLabel') || 'Buck Stitching'} <span className={styles.req}>*</span></label>
        <RadioGrid<BuckstitchingStyle>
          name="buckstitching"
          value={acc.buckstitching}
          onChange={(v) => updateAccessories({ buckstitching: v, buckStitchColor: v === 'None' ? undefined : acc.buckStitchColor })}
          options={[
            { value: 'None',              label: tOption('buckstitching','None') },
            { value: 'Single Buckstitch', label: tOption('buckstitching','Single Buckstitch'), image: '/imgs/17-BuckStitchingStyle/01-Single Buckstich_opt.webp' },
            { value: 'Double Buckstitch', label: tOption('buckstitching','Double Buckstitch'), image: '/imgs/17-BuckStitchingStyle/02-Double Buckstich_opt.webp' },
            { value: 'X Buckstitch',      label: tOption('buckstitching','X Buckstitch'),      image: '/imgs/17-BuckStitchingStyle/05-X Buckstich_opt.webp' },
          ]}
        />
      </div>

      {/* ── Buck Stitch Color (color dots) ── */}
      {showBuckStitchColor && (
        <div className={styles.field}>
          <label>{t('buckStitchColorLabel') || 'Buck Stitch Color'} <span className={styles.req}>*</span></label>
          <div className={accStyles.colorPalette}>
            {BUCK_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                title={c.label}
                className={`${accStyles.colorDot} ${acc.buckStitchColor === c.value ? accStyles.colorSelected : ''}`}
                style={{ background: c.css }}
                onClick={() => updateAccessories({ buckStitchColor: c.value })}
              />
            ))}
          </div>
          {acc.buckStitchColor && (
            <small className={accStyles.colorLabel}>{acc.buckStitchColor}</small>
          )}
        </div>
      )}

      {/* ── Studs ── */}
      <div className={styles.field}>
        <label>{t('studsLabel') || 'Studs'} <span className={styles.req}>*</span></label>
        <RadioGrid<StudsStyle>
          name="studs"
          value={acc.studs}
          onChange={(v) => updateAccessories({ studs: v, studsColors: v === 'None' ? undefined : acc.studsColors })}
          zoomable
          options={[
            { value: 'None',                       label: tOption('studs','None') },
            { value: 'Single Studs',               label: tOption('studs','Single Studs'),               image: '/imgs/17.2-Studs/01-Studs/01-SingleStuds_web.webp' },
            { value: 'Double Studs',               label: tOption('studs','Double Studs'),               image: '/imgs/17.2-Studs/01-Studs/02-DoubleStuds_web.webp' },
            { value: 'Single Buckstitching Studs', label: tOption('studs','Single Buckstitching Studs'), image: '/imgs/17.2-Studs/01-Studs/03-SingleBuckstitchingStuds_web.webp' },
            { value: 'Double Buckstitching Studs', label: tOption('studs','Double Buckstitching Studs'), image: '/imgs/17.2-Studs/01-Studs/04-DoubleBuckstitchingStuds_web.webp' },
          ]}
        />
      </div>

      {/* ── Studs Color ── */}
      {showStudsColors && (
        <div className={styles.field}>
          <label>{t('studsColorsLabel') || 'Studs Color'} <span className={styles.req}>*</span></label>
          <RadioGrid<StudsColor>
            name="studsColors"
            value={acc.studsColors}
            onChange={(v) => updateAccessories({ studsColors: v })}
            options={[
              { value: 'Copper', label: tOption('studsColors','Copper'), image: '/imgs/17.2-Studs/02-StudsColors/01-Copper_web.webp' },
              { value: 'Silver', label: tOption('studsColors','Silver'), image: '/imgs/17.2-Studs/02-StudsColors/02-Silver_web.webp' },
            ]}
          />
        </div>
      )}

      {/* ── Additional Accessories (checkboxes with images) ── */}
      <div className={styles.field}>
        <label>{t('additionalFeaturesLabel') || 'Additional Features'}</label>
        <div className={accStyles.accGrid}>
          {ACCESSORY_OPTIONS.map(({ value, label, image }) => {
            const checked = acc.accessoriesGroup?.includes(value) ?? false;
            return (
              <label
                key={value}
                className={`${accStyles.accItem} ${checked ? accStyles.accChecked : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAccessory(value)}
                  style={{ display: 'none' }}
                />
                <img src={image} alt={label} loading="lazy" />
                <span>{label}</span>
                <span className={accStyles.accCheck}>{checked ? '✓' : ''}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* ── Saddle String Quantity ── */}
      {showStringQuantity && (
        <div className={styles.field}>
          <label>
            {language === 'pt' ? 'Quantidade de Strings' : 'String Quantity'}
            <span className={styles.req}> *</span>
          </label>
          <input
            type="number"
            min={1}
            value={acc.saddleStringQuantity ?? ''}
            onChange={(e) => updateAccessories({ saddleStringQuantity: Number(e.target.value) })}
          />
        </div>
      )}

    </WizardStep>
  );
}
