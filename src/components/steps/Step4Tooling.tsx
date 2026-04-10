
import { useSaddleForm } from '../../store/useSaddleForm';
import { useConditionalFields } from '../../hooks/useConditionalFields';
import { useTranslation } from '../../i18n/useTranslation';
import { WizardStep } from '../wizard/WizardStep';
import { RadioGrid } from '../fields/RadioGrid';
import type { TooledCoverage, LeatherColor, LeatherColorTooled, ToolingPattern, ToolingPatternBorder } from '../../types/saddle';
import styles from './Step.module.css';

export function Step4Tooling() {
  const { formData, updateTooling } = useSaddleForm();
  const { showTooledCoverage, showLeatherColor, showToolingPattern, showToolingBorder, showLeatherColorTooled } = useConditionalFields();
  const { t, tOption, language } = useTranslation();
  const tl = formData.tooling;

  return (
    <WizardStep stepId={4}>
      {/* Tooled Coverage — Full Leather only */}
      {showTooledCoverage && (
        <div className={styles.field}>
          <label>{t('tooledCoverageLabel') || 'Tooled Coverage'} <span className={styles.req}>*</span></label>
          <RadioGrid<TooledCoverage>
            name="tooledCoverage" value={tl.tooledCoverage}
            onChange={(v) => updateTooling({ tooledCoverage: v, toolingPattern: undefined, toolingPatternBorder: undefined, leatherColorTooled: undefined })}
            options={[
              { value: 'plain', label: 'Plain',       image: '/imgs/09-ToolingCover/01-Plain_opt.webp' },
              { value: '1/6',   label: '1/6',         image: '/imgs/09-ToolingCover/02-1_6_opt.webp' },
              { value: '1/8',   label: '1/8',         image: '/imgs/09-ToolingCover/03-1_8_opt.webp' },
              { value: '3/4',   label: '3/4',         image: '/imgs/09-ToolingCover/05-3_4_opt.webp' },
              { value: '7/8',   label: '7/8',         image: '/imgs/09-ToolingCover/09-7_8_opt.webp' },
              { value: 'Full',  label: 'Full',        image: '/imgs/09-ToolingCover/11-full_opt.webp' },
            ]}
          />
        </div>
      )}

      {/* Leather Color */}
      {showLeatherColor && (
        <div className={styles.field}>
          <label>{t('leatherColorLabel') || 'Leather Color (Plain Parts)'} <span className={styles.req}>*</span></label>
          <RadioGrid<LeatherColor>
            name="leatherColor" value={tl.leatherColor} onChange={(v) => updateTooling({ leatherColor: v })}
            options={[
              { value: 'Roughout 01', label: 'Roughout Natural',   image: '/imgs/10-PlainParts/01-RoughoutLeather/Roughout 01-Natural_opt.webp' },
              { value: 'Roughout 02', label: 'Roughout Chocolate', image: '/imgs/10-PlainParts/01-RoughoutLeather/Roughout 02-Chocolate_opt.webp' },
              { value: 'Roughout 03', label: 'Roughout Black',     image: '/imgs/10-PlainParts/01-RoughoutLeather/Roughout 03-Black_opt.webp' },
              { value: 'Roughout 04', label: 'Roughout Chestnut',  image: '/imgs/10-PlainParts/01-RoughoutLeather/Roughout 04-Chestnut_opt.webp' },
              { value: 'Smooth 01 Chocolate', label: 'Smooth Chocolate', image: '/imgs/10-PlainParts/02-SmoothLeather/Smooth 01-Chocolate_opt.webp' },
              { value: 'Smooth 02 Tan',       label: 'Smooth Tan',       image: '/imgs/10-PlainParts/02-SmoothLeather/Smooth 02-Tan_opt.webp' },
              { value: 'Smooth 03 Natural',   label: 'Smooth Natural',   image: '/imgs/10-PlainParts/02-SmoothLeather/Smooth 03-Natural_opt.webp' },
              { value: 'Smooth 04 Black',     label: 'Smooth Black',     image: '/imgs/10-PlainParts/02-SmoothLeather/Smooth 04-Black_opt.webp' },
            ]}
          />
        </div>
      )}

      {/* Tooling Pattern */}
      {showToolingPattern && (
        <div className={styles.field}>
          <label>{t('toolingPatternLabel') || 'Tooling Pattern'} <span className={styles.req}>*</span></label>
          <RadioGrid<ToolingPattern>
            name="toolingPattern" value={tl.toolingPattern}
            onChange={(v) => updateTooling({ toolingPattern: v, leatherColorTooled: v === 'None' ? undefined : tl.leatherColorTooled })}
            columns={5}
            options={[
              { value: 'None', label: 'None' },
              ...(['F01','F02','F03','F04','F05','F06','F07','F08','F09','F10','F11','F12','F13','F14','F15','F16'] as ToolingPattern[]).map((v) => ({
                value: v, label: v, image: `/imgs/12-GeneralTooling/01-Floral/Floral_TMK_${v}_opt.webp`,
              })),
              { value: 'F18' as ToolingPattern,  label: 'F18',  image: '/imgs/12-GeneralTooling/01-Floral/F-18_opt.webp' },
              { value: 'F020' as ToolingPattern, label: 'F020', image: '/imgs/12-GeneralTooling/01-Floral/F-20_opt.webp' },
              ...(['G01','G02','G03','G04','G05','G06','G07','G08','G09','G10','G11','G12','G13','G14'] as ToolingPattern[]).map((v) => ({
                value: v, label: v, image: `/imgs/12-GeneralTooling/02-Geometric/Geometric_TMK_${v}_opt.webp`,
              })),
              { value: 'G15' as ToolingPattern, label: 'G15', image: '/imgs/12-GeneralTooling/02-Geometric/G-15_opt.webp' },
              { value: 'G16' as ToolingPattern, label: 'G16', image: '/imgs/12-GeneralTooling/02-Geometric/G-16_opt.webp' },
              { value: 'H01' as ToolingPattern, label: 'H01', image: '/imgs/12-GeneralTooling/03-Hybrid/Hybrid_TMK_H01_opt.webp' },
            ]}
          />
        </div>
      )}

      {/* Tooling Pattern Border */}
      {showToolingBorder && (
        <div className={styles.field}>
          <label>{t('toolingPatternBorderLabel') || 'Border Tooling'} <span className={styles.req}>*</span></label>
          <RadioGrid<ToolingPatternBorder>
            name="toolingPatternBorder" value={tl.toolingPatternBorder} onChange={(v) => updateTooling({ toolingPatternBorder: v })}
            options={(['B01','B02','B03','B04','B05','B06','B07'] as ToolingPatternBorder[]).map((v) => ({
              value: v, label: v, image: `/imgs/13-BorderTooling/Borders_TMK_${v}_opt.webp`,
            }))}
          />
        </div>
      )}

      {/* Leather Color Tooled */}
      {showLeatherColorTooled && (
        <div className={styles.field}>
          <label>{t('leatherColorTooled') || 'Leather Color (Tooled Parts)'} <span className={styles.req}>*</span></label>
          <RadioGrid<LeatherColorTooled>
            name="leatherColorTooled" value={tl.leatherColorTooled} onChange={(v) => updateTooling({ leatherColorTooled: v })}
            options={(['1','2','3','4','5','6','7','8'] as LeatherColorTooled[]).map((v, i) => ({
              value: v, label: `Color ${v}`, image: `/imgs/11-TooledParts/${String(i+1).padStart(2,'0')}_opt.webp`,
            }))}
          />
        </div>
      )}
    </WizardStep>
  );
}
