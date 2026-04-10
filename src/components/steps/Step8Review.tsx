import { useSaddleForm } from '../../store/useSaddleForm';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import styles from './Step8Review.module.css';

interface ReviewRow { label: string; value?: string }
interface ReviewSection { title: string; rows: ReviewRow[] }

export function Step8Review() {
  const { formData, setStep } = useSaddleForm();
  const { t, tOption, language } = useTranslation();
  const isPt = language === 'pt';
  const { customer, specs, design, tooling, liningRigging, accessories, finish } = formData;

  const sections: ReviewSection[] = [
    {
      title: isPt ? '👤 Cliente' : '👤 Customer',
      rows: [
        { label: isPt ? 'Nome' : 'Name',           value: customer.customerName },
        { label: isPt ? 'Telefone' : 'Phone',       value: customer.phone },
        { label: 'Email',                            value: customer.email },
        { label: isPt ? 'Endereço' : 'Address',     value: customer.address?.replace(/\n/g, ', ') },
      ],
    },
    {
      title: isPt ? '🏇 Especificações' : '🏇 Saddle Specs',
      rows: [
        { label: t('seatSizeLabel'),   value: specs.seatSize ? `${specs.seatSize}"` : undefined },
        { label: t('treeTypeLabel'),   value: specs.treeType ? tOption('treeType', specs.treeType) : undefined },
        { label: t('gulletSizeLabel'), value: specs.gulletSize === 'other' ? specs.gulletOther : specs.gulletSize },
        { label: t('saddleBuildLabel'),value: specs.saddleBuild ? tOption('saddleBuild', specs.saddleBuild) : undefined },
        { label: t('styleLabel'),      value: specs.style ? `Style ${specs.style}` : undefined },
        { label: t('neopreneTypeLabel'), value: specs.neopreneType },
        { label: t('neopreneColorLabel'), value: specs.neopreneColor },
      ],
    },
    {
      title: isPt ? '🎨 Personalização' : '🎨 Design',
      rows: [
        { label: t('skirtStyleLabel'),  value: design.skirtStyle ? tOption('skirtStyle', design.skirtStyle) : undefined },
        { label: t('cantleStyleLabel'), value: design.cantleStyle ? tOption('cantleStyle', design.cantleStyle) : undefined },
        { label: t('fenderStyleLabel'), value: design.fenderStyle ? tOption('fenderStyle', design.fenderStyle) : undefined },
        { label: t('fenderHeightLabel'),value: design.fenderHeight },
        { label: t('stirrupsLabel'),    value: design.stirrups ? tOption('stirrups', design.stirrups) : undefined },
        { label: t('jockeySeatLabel'),  value: design.jockeySeat ? tOption('jockeySeat', design.jockeySeat) : undefined },
        { label: t('seatStyleLabel'),   value: design.seatStyle ? tOption('seatStyle', design.seatStyle) : undefined },
        { label: t('seatOptionsLabel'), value: design.seatOptions },
      ],
    },
    {
      title: isPt ? '🔨 Bordado' : '🔨 Tooling',
      rows: [
        { label: t('tooledCoverageLabel'),      value: tooling.tooledCoverage },
        { label: t('leatherColorLabel'),         value: tooling.leatherColor },
        { label: t('toolingPatternLabel'),       value: tooling.toolingPattern },
        { label: t('toolingPatternBorderLabel'), value: tooling.toolingPatternBorder },
        { label: t('leatherColorTooled'),        value: tooling.leatherColorTooled },
      ],
    },
    {
      title: isPt ? '🪡 Forro & Rigging' : '🪡 Lining & Rigging',
      rows: [
        { label: t('liningTypeLabel'),   value: liningRigging.liningType ? tOption('liningType', liningRigging.liningType) : undefined },
        { label: t('riggingStyleLabel'), value: liningRigging.riggingStyle },
      ],
    },
    {
      title: isPt ? '✨ Acessórios' : '✨ Accessories',
      rows: [
        { label: t('buckStitchingStyleLabel'), value: accessories.buckstitching ? tOption('buckstitching', accessories.buckstitching) : undefined },
        { label: t('buckStitchColorLabel'),    value: accessories.buckStitchColor },
        { label: t('studsLabel'),              value: accessories.studs ? tOption('studs', accessories.studs) : undefined },
        { label: t('studsColorsLabel'),        value: accessories.studsColors ? tOption('studsColors', accessories.studsColors) : undefined },
        { label: t('additionalFeaturesLabel'), value: accessories.accessoriesGroup?.join(', ') },
      ],
    },
    {
      title: isPt ? '🏁 Acabamento Traseiro' : '🏁 Saddle Back',
      rows: [
        { label: t('backCinchLabel'),      value: finish.backCinch ? tOption('backCinch', finish.backCinch) : undefined },
        { label: t('backOfSkirtLabel'),    value: finish.backSkirt ? tOption('backSkirt', finish.backSkirt) : undefined },
        { label: t('conchosLabel'),        value: finish.conchos ? `#${finish.conchos}` : undefined },
        { label: t('shippingMethodLabel'), value: finish.shippingMethod ? tOption('shippingMethod', finish.shippingMethod) : undefined },
        { label: t('paymentMethodLabel'),  value: finish.paymentMethod ? tOption('paymentMethod', finish.paymentMethod) : undefined },
        { label: t('specialNotesLabel'),   value: finish.specialNotes },
      ],
    },
  ];

  return (
    <WizardStep stepId={8}>
      <p className={styles.intro}>
        {isPt
          ? 'Revise todas as informações antes de gerar o PDF. Clique em qualquer seção para editar.'
          : 'Review all information before generating the PDF. Click any section to edit.'}
      </p>

      {sections.map((sec) => {
        const filled = sec.rows.filter((r) => r.value);
        if (!filled.length) return null;

        // Map section title to step number for edit button
        const stepMap: Record<string, number> = {
          '👤': 1, '🏇': 2, '🎨': 3, '🔨': 4, '🪡': 5, '✨': 6, '🏁': 7,
        };
        const emoji = sec.title.split(' ')[0];
        const stepNum = stepMap[emoji] ?? 1;

        return (
          <div key={sec.title} className={styles.section}>
            <div className={styles.sectionHead}>
              <h3>{sec.title}</h3>
              <button
                type="button"
                className={styles.editBtn}
                onClick={() => setStep(stepNum as any)}
              >
                {isPt ? 'Editar' : 'Edit'}
              </button>
            </div>
            <div className={styles.rows}>
              {filled.map(({ label, value }) => (
                <div key={label} className={styles.row}>
                  <span className={styles.rowLabel}>{label}</span>
                  <span className={styles.rowValue}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </WizardStep>
  );
}
