
import { useSaddleForm } from './store/useSaddleForm';
import { usePriceCalculator } from './hooks/usePriceCalculator';
import { WizardLayout } from './components/wizard/WizardLayout';
import { Step1Customer } from './components/steps/Step1Customer';
import { Step2Specs } from './components/steps/Step2Specs';
import { Step3Design } from './components/steps/Step3Design';
import { Step4Tooling } from './components/steps/Step4Tooling';
import { Step5Lining } from './components/steps/Step5Lining';
import { Step6Accessories } from './components/steps/Step6Accessories';
import { Step7Finish } from './components/steps/Step7Finish';
import { Step8Review } from './components/steps/Step8Review';
import { Step9PDF } from './components/steps/Step9PDF';

export default function App() {
  const currentStep = useSaddleForm((s) => s.currentStep);
  usePriceCalculator();

  return (
    <WizardLayout>
      {currentStep === 1 && <Step1Customer />}
      {currentStep === 2 && <Step2Specs />}
      {currentStep === 3 && <Step3Design />}
      {currentStep === 4 && <Step4Tooling />}
      {currentStep === 5 && <Step5Lining />}
      {currentStep === 6 && <Step6Accessories />}
      {currentStep === 7 && <Step7Finish />}
      {currentStep === 8 && <Step8Review />}
      {currentStep === 9 && <Step9PDF />}
    </WizardLayout>
  );
}
