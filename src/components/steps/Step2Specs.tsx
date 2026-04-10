import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import type { TreeType, SaddleBuild, HybridStyle, NeopreneType, NeopreneColor, GulletSize } from '../../types/saddle';
import styles from './Step.module.css';

const NEOPRENE_COLORS: { value: NeopreneColor; image: string }[] = [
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

export function Step2Specs() {
  const { formData, updateSpecs } = useSaddleForm();
  const { showGulletOther, showStyle, showNeopreneType, showNeopreneColor } = useConditionalFields();
  const { t, tOption } = useTranslation();
  const s = formData.specs;

  return (
    <WizardStep stepId={2}>
      {/* Seat Size */}
      <div className={styles.field}>
        <label>{t('seatSizeLabel')} <span className={styles.req}>*</span></label>
        <select value={s.seatSize ?? ''} onChange={(e) => updateSpecs({ seatSize: e.target.value as any })}>
          <option value="">{t('selectOption')}</option>
          {['12','12.5','13','13.5','14','14.5','15','15.5','16'].map((v) => (
            <option key={v} value={v}>{v}"</option>
          ))}
        </select>
      </div>

      {/* Tree Type */}
      <div className={styles.field}>
        <label>{t('treeTypeLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<TreeType>
          name="treeType" value={s.treeType} onChange={(v) => updateSpecs({ treeType: v })}
          options={(['SAFE','BEAR','PERFORMANCE','CLASSIC'] as TreeType[]).map((v) => ({
            value: v, label: tOption('treeType', v),
            image: `/imgs/00-TreeType/${v === 'SAFE' ? '01-SafeTree' : v === 'BEAR' ? '02-BearTrap' : v === 'PERFORMANCE' ? '03-Performance' : '04-Classic'}/01_opt.webp`,
          }))}
        />
      </div>

      {/* Gullet Size */}
      <div className={styles.field}>
        <label>{t('gulletSizeLabel')} <span className={styles.req}>*</span></label>
        <select value={s.gulletSize ?? ''} onChange={(e) => updateSpecs({ gulletSize: e.target.value as GulletSize })}>
          <option value="">{t('selectOption')}</option>
          {['6.5','6.75','7','7.25'].map((v) => <option key={v} value={v}>{v}"</option>)}
          <option value="other">{t('otherLabel')}</option>
        </select>
      </div>
      {showGulletOther && (
        <div className={styles.field}>
          <label>{t('gulletOtherLabel')} <span className={styles.req}>*</span></label>
          <input type="text" value={s.gulletOther ?? ''} onChange={(e) => updateSpecs({ gulletOther: e.target.value })} />
        </div>
      )}

      {/* Saddle Build */}
      <div className={styles.field}>
        <label>{t('saddleBuildLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<SaddleBuild>
          name="saddleBuild" value={s.saddleBuild}
          onChange={(v) => updateSpecs({ saddleBuild: v, style: undefined, neopreneType: undefined, neopreneColor: undefined })}
          options={(['Full Leather','Hybrid','Full Neoprene'] as SaddleBuild[]).map((v, i) => ({
            value: v, label: tOption('saddleBuild', v),
            image: `/imgs/01-SaddleBuild/0${i+1}-${v === 'Full Leather' ? 'FullLeather' : v === 'Hybrid' ? 'Hybrid' : 'FullNeoprene'}_opt.webp`,
          }))}
        />
      </div>

      {/* Hybrid Style */}
      {showStyle && (
        <div className={styles.field}>
          <label>{t('styleLabel')} <span className={styles.req}>*</span></label>
          <RadioGrid<HybridStyle>
            name="style" value={s.style} onChange={(v) => updateSpecs({ style: v })}
            options={(['01','02','03','04','05','06'] as HybridStyle[]).map((n) => ({
              value: n, label: `Style ${n}`, image: `/imgs/02-Hybrid/Hybrid_0${n}_opt.webp`,
            }))}
          />
        </div>
      )}

      {/* Neoprene Type */}
      {showNeopreneType && (
        <div className={styles.field}>
          <label>{t('neopreneTypeLabel')} <span className={styles.req}>*</span></label>
          <RadioGrid<NeopreneType>
            name="neopreneType" value={s.neopreneType} onChange={(v) => updateSpecs({ neopreneType: v })}
            options={(['Neoprene Mista','Neoprene Virada'] as NeopreneType[]).map((v, i) => ({
              value: v, label: tOption('neopreneType', v),
              image: `/imgs/01.03-NeopreneType/0${i+1}-Neoprene_${v === 'Neoprene Mista' ? 'Mista' : 'Virada'}_web.webp`,
            }))}
          />
        </div>
      )}

      {/* Neoprene Color */}
      {showNeopreneColor && (
        <div className={styles.field}>
          <label>{t('neopreneColorLabel')} <span className={styles.req}>*</span></label>
          <RadioGrid<NeopreneColor>
            name="neopreneColor" value={s.neopreneColor}
            onChange={(v) => updateSpecs({ neopreneColor: v })}
            columns={4}
            keepMobileColumns
            options={NEOPRENE_COLORS.map(({ value, image }) => ({
              value, label: tOption('neopreneColor', value), image,
            }))}
          />
        </div>
      )}
    </WizardStep>
  );
}
