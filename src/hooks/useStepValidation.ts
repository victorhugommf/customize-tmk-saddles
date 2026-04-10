import { useSaddleForm } from '../store/useSaddleForm';
import type { StepId, SaddleFormData } from '../types/saddle';

type Validator = (f: SaddleFormData) => string[];

const validators: Record<StepId, Validator> = {
  1: (f) => {
    const m: string[] = [];
    if (!f.customer.customerName) m.push('customerName');
    if (!f.customer.phone)        m.push('phone');
    if (!f.customer.email)        m.push('email');
    if (!f.customer.address)      m.push('address');
    return m;
  },
  2: (f) => {
    const m: string[] = [];
    if (!f.specs.seatSize)    m.push('seatSize');
    if (!f.specs.treeType)    m.push('treeType');
    if (!f.specs.gulletSize)  m.push('gulletSize');
    if (f.specs.gulletSize === 'other' && !f.specs.gulletOther) m.push('gulletOther');
    if (!f.specs.saddleBuild) m.push('saddleBuild');
    if (f.specs.saddleBuild === 'Hybrid' && !f.specs.style) m.push('style');
    if (f.specs.saddleBuild === 'Full Neoprene' && !f.specs.neopreneType) m.push('neopreneType');
    if ((f.specs.saddleBuild === 'Hybrid' || f.specs.saddleBuild === 'Full Neoprene') && !f.specs.neopreneColor) m.push('neopreneColor');
    return m;
  },
  3: (f) => {
    const m: string[] = [];
    if (!f.design.skirtStyle)   m.push('skirtStyle');
    if (!f.design.cantleStyle)  m.push('cantleStyle');
    if (!f.design.fenderStyle)  m.push('fenderStyle');
    if (!f.design.fenderHeight) m.push('fenderHeight');
    if (!f.design.stirrups)     m.push('stirrups');
    if (!f.design.jockeySeat)   m.push('jockeySeat');
    if (!f.design.seatStyle)    m.push('seatStyle');
    if (f.design.seatStyle !== 'Hard' && !f.design.seatOptions) m.push('seatOptions');
    return m;
  },
  4: (f) => {
    if (f.specs.saddleBuild === 'Full Neoprene') return [];
    const m: string[] = [];
    if (f.specs.saddleBuild === 'Full Leather' && !f.tooling.tooledCoverage) m.push('tooledCoverage');
    if (!f.tooling.leatherColor) m.push('leatherColor');
    const needsPattern = (!!f.tooling.tooledCoverage && f.tooling.tooledCoverage !== 'plain') || f.specs.saddleBuild === 'Hybrid';
    if (needsPattern && !f.tooling.toolingPattern) m.push('toolingPattern');
    if (f.tooling.tooledCoverage && f.tooling.tooledCoverage !== 'plain') {
      if (!f.tooling.toolingPatternBorder) m.push('toolingPatternBorder');
      if (f.tooling.toolingPattern !== 'None' && !f.tooling.leatherColorTooled) m.push('leatherColorTooled');
    }
    return m;
  },
  5: (f) => {
    const m: string[] = [];
    if (!f.liningRigging.liningType)   m.push('liningType');
    if (!f.liningRigging.riggingStyle) m.push('riggingStyle');
    return m;
  },
  6: (f) => {
    const m: string[] = [];
    if (!f.accessories.buckstitching) m.push('buckstitching');
    if (f.accessories.buckstitching !== 'None' && !f.accessories.buckStitchColor) m.push('buckStitchColor');
    if (!f.accessories.studs) m.push('studs');
    if (f.accessories.studs !== 'None' && !f.accessories.studsColors) m.push('studsColors');
    return m;
  },
  7: (f) => {
    const m: string[] = [];
    if (!f.finish.backCinch)  m.push('backCinch');
    if (!f.finish.backSkirt)  m.push('backSkirt');
    if (!f.finish.conchos)    m.push('conchos');
    return m;
  },
  8: () => [],
  9: (f) => {
    const m: string[] = [];
    if (!f.finish.shippingMethod) m.push('shippingMethod');
    if (!f.finish.paymentMethod)  m.push('paymentMethod');
    if (f.finish.paymentMethod === 'Other' && !f.finish.otherPaymentMethod) m.push('otherPaymentMethod');
    return m;
  },
};

export function useStepValidation(step: StepId) {
  const formData = useSaddleForm((s) => s.formData);
  const missing = validators[step](formData);
  return { isValid: missing.length === 0, missingFields: missing };
}
