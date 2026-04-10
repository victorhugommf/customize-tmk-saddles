
import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import type { LiningType, RiggingStyle } from '../../types/saddle';
import styles from './Step.module.css';

export function Step5Lining() {
  const { formData, updateLining } = useSaddleForm();
  const { showLeatherRigging, showNeopreneRigging, showInskirtPlate } = useConditionalFields();
  const { t, tOption, language } = useTranslation();
  const lr = formData.liningRigging;

  const riggingOptions = [
    ...(showLeatherRigging ? [
      { value: 'Double' as RiggingStyle,      label: tOption('riggingStyle','Double Square'),    image: '/imgs/15-RiggingStyle/01-DoubleSquare_opt.webp' },
      ...(showInskirtPlate ? [{ value: 'InskirtPlate' as RiggingStyle, label: tOption('riggingStyle','InskirtPlate'), image: '/imgs/15-RiggingStyle/03-InskirtPlate_opt.webp' }] : []),
      { value: 'Drop Down' as RiggingStyle,   label: tOption('riggingStyle','Drop Down'),        image: '/imgs/15-RiggingStyle/04-Drop Down_opt.webp' },
    ] : []),
    ...(showNeopreneRigging ? [
      { value: 'Drop Double Square' as RiggingStyle,  label: tOption('riggingStyle','Drop Double Square'),  image: '/imgs/15-RiggingStyle/02-DropDoubleSquare_opt.webp' },
      { value: 'Drop Down Neoprene' as RiggingStyle,  label: tOption('riggingStyle','Drop Down Neoprene'),  image: '/imgs/15-RiggingStyle/06-DropDown_opt.webp' },
      { value: 'Double Round' as RiggingStyle,        label: tOption('riggingStyle','Double Round Rigging'),image: '/imgs/15-RiggingStyle/05-DoubleRoundRigging_opt.webp' },
    ] : []),
  ];

  return (
    <WizardStep stepId={5}>
      {/* Lining Type */}
      <div className={styles.field}>
        <label>{t('liningTypeLabel') || 'Lining Type'} <span className={styles.req}>*</span></label>
        <RadioGrid<LiningType>
          name="liningType" value={lr.liningType}
          onChange={(v) => updateLining({ liningType: v, riggingStyle: undefined })}
          options={[
            { value: 'Suede',  label: tOption('liningType','Suede'),  image: '/imgs/14-LiningType/01_suede_opt.webp' },
            { value: 'Fleece', label: tOption('liningType','Fleece'), image: '/imgs/14-LiningType/02_Fleece_opt.webp' },
          ]}
        />
      </div>

      {riggingOptions.length > 0 && (
        <div className={styles.field}>
          <label>{t('riggingStyleLabel') || 'Rigging Style'} <span className={styles.req}>*</span></label>
          <RadioGrid<RiggingStyle>
            name="riggingStyle" value={lr.riggingStyle} onChange={(v) => updateLining({ riggingStyle: v })}
            options={riggingOptions}
          />
        </div>
      )}
    </WizardStep>
  );
}
