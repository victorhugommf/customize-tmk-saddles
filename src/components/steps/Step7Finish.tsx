import { useSaddleForm } from '../../store/useSaddleForm';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import { ConchoCard } from '../fields/ConchoCard';
import type { BackCinch, BackSkirt } from '../../types/saddle';
import styles from './Step.module.css';
import conchoStyles from './Step7Conchos.module.css';

// 1-9: 0-padded _opt  |  10-21: _opt  |  22: _png  |  23-111: _opt  |  112-171: _web
const CONCHOS = Array.from({ length: 171 }, (_, i) => {
  const n = i + 1;
  let img: string;
  if (n <= 111) {
    const pad = n < 10 ? `0${n}` : `${n}`;
    const filename = n === 22 ? '22_png.webp' : `${pad}_opt.webp`;
    img = `/imgs/22-ConchosNew/${filename}`;
  } else {
    img = `/imgs/21-Conchos/${n}_web.webp`;
  }
  return { n: String(n), img };
});

export function Step7Finish() {
  const { formData, updateFinish } = useSaddleForm();
  const { t, tOption } = useTranslation();
  const f = formData.finish;

  return (
    <WizardStep stepId={7}>

      {/* Back Cinch */}
      <div className={styles.field}>
        <label>{t('backCinchLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<BackCinch>
          name="backCinch" value={f.backCinch} onChange={(v) => updateFinish({ backCinch: v })}
          options={[
            { value: 'No Back Cinch',   label: tOption('backCinch', 'No Back Cinch'),   image: '/imgs/18-BackCinchOptions/01-No Back Cinch.webp' },
            { value: 'Full Back Cinch', label: tOption('backCinch', 'Full Back Cinch'), image: '/imgs/18-BackCinchOptions/03-Full Back Cinch_opt.webp' },
          ]}
        />
      </div>

      {/* Back Skirt */}
      <div className={styles.field}>
        <label>{t('backOfSkirtLabel')} <span className={styles.req}>*</span></label>
        <RadioGrid<BackSkirt>
          name="backSkirt" value={f.backSkirt} onChange={(v) => updateFinish({ backSkirt: v })}
          options={[
            { value: 'Spinal Relief', label: tOption('backSkirt', 'SpinalRelief'), image: '/imgs/20-BackSkirt/01 Spinal-Relief_opt.webp' },
            { value: 'Regular',       label: tOption('backSkirt', 'Regular'),      image: '/imgs/20-BackSkirt/02-Regular_opt.webp' },
          ]}
        />
      </div>

      {/* Conchos */}
      <div className={styles.field}>
        <label>{t('conchosLabel')} <span className={styles.req}>*</span></label>
        <div className={conchoStyles.grid}>
          {CONCHOS.map(({ n, img }) => (
            <ConchoCard
              key={n}
              number={n}
              image={img}
              selected={f.conchos === n}
              onSelect={() => updateFinish({ conchos: n })}
            />
          ))}
        </div>
      </div>

    </WizardStep>
  );
}
