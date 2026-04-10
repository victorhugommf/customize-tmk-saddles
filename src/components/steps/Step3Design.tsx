import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import { InteractiveTable } from '../fields/InteractiveTable';
import type { SkirtStyle, CantleStyle, FenderStyle, FenderHeight, StirrupType, JockeySeat, SeatStyle, SeatOptions } from '../../types/saddle';
import styles from './Step.module.css';

const SEAT_OPTIONS: { value: SeatOptions; image: string }[] = [
  { value: 'Suede 01 Turquoise Green', image: '/imgs/08-SeatOptions/01 Suede-Turquiose Green_opt.webp' },
  { value: 'Suede 02 Turquoise Blue',  image: '/imgs/08-SeatOptions/02 Suede-Turquiose Blue_opt.webp' },
  { value: 'Suede 03 Royal Blue',      image: '/imgs/08-SeatOptions/03 Suede-Royal Blue_opt.webp' },
  { value: 'Suede 04 Purple',          image: '/imgs/08-SeatOptions/04 Suede-Purple_opt.webp' },
  { value: 'Suede 05 Red',             image: '/imgs/08-SeatOptions/06 Suede-Red_opt.webp' },
  { value: 'Suede 06 Pink',            image: '/imgs/08-SeatOptions/05 Suede-Pink_opt.webp' },
  { value: 'Suede 07 Moss Green',      image: '/imgs/08-SeatOptions/07 Suede-Moss Green_opt.webp' },
  { value: 'Suede 08 Grey',            image: '/imgs/08-SeatOptions/08 Suede-Grey_opt.webp' },
  { value: 'Suede 09 Dark Brown',      image: '/imgs/08-SeatOptions/09 Suede-Dark Brown_opt.webp' },
  { value: 'Suede 10 Brown',           image: '/imgs/08-SeatOptions/10 Suede-Brown_opt.webp' },
  { value: 'Suede 11 Light Brown',     image: '/imgs/08-SeatOptions/11 Suede-Light Brown_opt.webp' },
  { value: 'Suede 12 Cream',           image: '/imgs/08-SeatOptions/12 Suede-Cream_opt.webp' },
  { value: 'Suede 13 Black',           image: '/imgs/08-SeatOptions/13 Suede-Black.webp' },
  { value: 'Smooth 14 Black',          image: '/imgs/08-SeatOptions/14 Smooth-Black_opt.webp' },
  { value: 'Smooth 15 Coffee',         image: '/imgs/08-SeatOptions/15 Smooth-Coffee_opt.webp' },
  { value: 'Smooth 16 Brown',          image: '/imgs/08-SeatOptions/16 Smooth-Brown_opt.webp' },
  { value: 'Smooth 17 Tan',            image: '/imgs/08-SeatOptions/17 Smooth-Tan_opt.webp' },
];

export function Step3Design() {
  const { formData, updateDesign } = useSaddleForm();
  const { showSeatOptions } = useConditionalFields();
  const { t, tOption, language } = useTranslation();
  const d = formData.design;
  const fh = d.fenderHeight;

  const stirrupDisabled: StirrupType[] = (fh === '39cm' || fh === '33.5cm')
    ? ['Wood Chestnut', 'Wood Latego', 'Wood Black'] : [];

  return (
    <WizardStep stepId={3}>
      {/* Skirt */}
      <div className={styles.field}>
        <label>{t('skirtStyleLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<SkirtStyle>
          name="skirtStyle" value={d.skirtStyle} onChange={(v) => updateDesign({ skirtStyle: v })}
          options={[
            { value: 'Square',         label: tOption('skirtStyle','Square'),         image: '/imgs/03-SkirtStyle/01-square_opt.webp' },
            { value: '45°',            label: tOption('skirtStyle','45°'),            image: '/imgs/03-SkirtStyle/02-45 degress_opt.webp' },
            { value: 'Square Rounded', label: tOption('skirtStyle','Square Round'),   image: '/imgs/03-SkirtStyle/03-SquareRounded_opt.webp' },
            { value: 'Rounded',        label: tOption('skirtStyle','Rounded'),        image: '/imgs/03-SkirtStyle/04-Rounded_opt.webp' },
            { value: 'Relief',         label: tOption('skirtStyle','Relief'),         image: '/imgs/03-SkirtStyle/05-Relief_opt.webp' },
          ]}
        />
      </div>

      {/* Cantle */}
      <div className={styles.field}>
        <label>{t('cantleStyleLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<CantleStyle>
          name="cantleStyle" value={d.cantleStyle} onChange={(v) => updateDesign({ cantleStyle: v })}
          options={[
            { value: 'Cheyenne Roll', label: tOption('cantleStyle','Cheyenne Roll'), image: '/imgs/04-CantleStyle/01-Cheyenne Roll_opt.webp' },
            { value: 'Pencil Roll',   label: tOption('cantleStyle','Pencil Roll'),   image: '/imgs/04-CantleStyle/02-PencilRoll_opt.webp' },
            { value: 'Silver Laced',  label: tOption('cantleStyle','Silver Laced'),  image: '/imgs/04-CantleStyle/03-Silver lace_opt.webp' },
          ]}
        />
      </div>

      {/* Fender Style */}
      <div className={styles.field}>
        <label>{t('fenderStyleLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<FenderStyle>
          name="fenderStyle" value={d.fenderStyle} onChange={(v) => updateDesign({ fenderStyle: v })}
          options={[
            { value: '45°',    label: tOption('fenderStyle','45°'),    image: '/imgs/05-FendersStyle/01-45Degrees_opt.webp' },
            { value: 'Square', label: tOption('fenderStyle','Square'), image: '/imgs/05-FendersStyle/02-Square_opt.webp' },
            { value: 'Round',  label: tOption('fenderStyle','Round'),  image: '/imgs/05-FendersStyle/03-Round_opt.webp' },
          ]}
        />
      </div>

      {/* Fender Height */}
      <div className={styles.field}>
        <label>{t('fenderHeightLabel')} <span className={styles.req}>*</span></label>
        <InteractiveTable
          value={d.fenderHeight}
          onChange={(v) => updateDesign({ fenderHeight: v as FenderHeight, stirrups: undefined, stirrupSize: undefined })}
          headers={[language === 'pt' ? 'Tamanho' : 'Size', t('fenderHeightLabel')]}
          rows={[
            { value: '45cm',   label: t('stirrupAdult'),  subLabel: '45cm' },
            { value: '39cm',   label: t('stirrupYouth'),  subLabel: '39cm' },
            { value: '33.5cm', label: t('stirrupChild'),  subLabel: '33.5cm' },
          ]}
        />
      </div>

      {/* Stirrups */}
      <div className={styles.field}>
        <label>{t('stirrupsLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<StirrupType>
          name="stirrups" value={d.stirrups}
          onChange={(v) => updateDesign({ stirrups: v })}
          disabledValues={stirrupDisabled}
          options={[
            { value: 'Wood Chestnut',       label: tOption('stirrups', 'Wood Chestnut'),       image: '/imgs/19-StirrupsOptions/02-Wood Chestnut_opt.webp' },
            { value: 'Wood Latego',         label: tOption('stirrups', 'Wood Latego'),         image: '/imgs/19-StirrupsOptions/03-Wood Latego_opt.webp' },
            { value: 'Wood Black',          label: tOption('stirrups', 'Wood Black'),          image: '/imgs/19-StirrupsOptions/04-Wood Black_opt.webp' },
            { value: 'Aluminium Black',     label: tOption('stirrups', 'Aluminium Black'),     image: '/imgs/19-StirrupsOptions/05-Aluminium Black_opt.webp' },
            { value: 'Aluminium Chocolate', label: tOption('stirrups', 'Aluminium Chocolate'), image: '/imgs/19-StirrupsOptions/06-Aluminium Chocolate_opt.webp' },
          ]}
        />
      </div>

      {/* Jockey Seat */}
      <div className={styles.field}>
        <label>{t('jockeySeatLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<JockeySeat>
          name="jockeySeat" value={d.jockeySeat} onChange={(v) => updateDesign({ jockeySeat: v })}
          options={[
            { value: 'Round',   label: tOption('jockeySeat','Round'),   image: '/imgs/06-JockeySeat/01-Round_opt.webp' },
            { value: 'Rounded', label: tOption('jockeySeat','Rounded'), image: '/imgs/06-JockeySeat/02-Rounded_opt.webp' },
            { value: 'Square',  label: tOption('jockeySeat','Square'),  image: '/imgs/06-JockeySeat/03-Square_opt.webp' },
            { value: '45°',     label: tOption('jockeySeat','45°'),     image: '/imgs/06-JockeySeat/04-45Degrees_opt.webp' },
          ]}
        />
      </div>

      {/* Seat Style */}
      <div className={styles.field}>
        <label>{t('seatStyleLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<SeatStyle>
          name="seatStyle" value={d.seatStyle}
          onChange={(v) => updateDesign({ seatStyle: v, seatOptions: v === 'Hard' ? undefined : d.seatOptions })}
          options={[
            { value: 'Inlay',         label: tOption('seatStyle','Inlay'),         image: '/imgs/07-Seat Style/01-Inlay_opt.webp' },
            { value: 'Hard',          label: tOption('seatStyle','Hard'),          image: '/imgs/07-Seat Style/02-Hard_opt.webp' },
            { value: 'Padded Smooth', label: tOption('seatStyle','Padded Smooth'), image: '/imgs/07-Seat Style/03-padded smoth_opt.webp' },
            { value: 'Stitched',      label: tOption('seatStyle','Stitched'),      image: '/imgs/07-Seat Style/04-stitched_opt.webp' },
          ]}
        />
      </div>

      {/* Seat Options */}
      {showSeatOptions && (
        <div className={styles.field}>
          <label>{t('seatOptionsLabel')} <span className={styles.req}>*</span></label>
          <RadioGrid<SeatOptions>
            name="seatOptions" value={d.seatOptions}
            onChange={(v) => updateDesign({ seatOptions: v })}
            columns={5}
            keepMobileColumns
            options={SEAT_OPTIONS.map(({ value, image }) => ({
              value, label: tOption('seatOptions', value), image,
            }))}
          />
        </div>
      )}
    </WizardStep>
  );
}
