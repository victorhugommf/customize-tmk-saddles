import { useSaddleForm } from '../store/useSaddleForm';

export function useConditionalFields() {
  const { formData } = useSaddleForm();
  const build = formData.specs?.saddleBuild;
  const tooledCoverage = formData.tooling?.tooledCoverage;
  const toolingPattern = formData.tooling?.toolingPattern;
  const liningType = formData.liningRigging?.liningType;

  return {
    // Step 2
    showGulletOther:    formData.specs?.gulletSize === 'other',
    showStyle:          build === 'Hybrid',
    showNeopreneType:   build === 'Full Neoprene',
    showNeopreneColor:  build === 'Hybrid' || build === 'Full Neoprene',

    // Step 3
    showSeatOptions:    formData.design?.seatStyle !== 'Hard',

    // Step 4
    showTooling:        build !== 'Full Neoprene',
    showTooledCoverage: build === 'Full Leather',
    showLeatherColor:   build === 'Full Leather' || build === 'Hybrid',
    showToolingPattern: (!!tooledCoverage && tooledCoverage !== 'plain') || build === 'Hybrid',
    showToolingBorder:  !!tooledCoverage && tooledCoverage !== 'plain',
    showLeatherColorTooled: build !== 'Full Neoprene' && tooledCoverage !== 'plain' && toolingPattern !== 'None',

    // Step 5 — rigging options
    showLeatherRigging: build === 'Full Leather' || (build === 'Hybrid' && ['01','02','03'].includes(formData.specs?.style ?? '')),
    showNeopreneRigging: build === 'Full Neoprene' || (build === 'Hybrid' && ['04','05','06'].includes(formData.specs?.style ?? '')),
    showInskirtPlate:   liningType === 'Fleece',

    // Step 6
    showBuckStitchColor: formData.accessories?.buckstitching !== 'None' && !!formData.accessories?.buckstitching,
    showStudsColors:     formData.accessories?.studs !== 'None' && !!formData.accessories?.studs,
    showStringQuantity:  formData.accessories?.accessoriesGroup?.includes('Saddle String 4 or 6') ?? false,

    // Step 7
    showOtherPayment:   formData.finish?.paymentMethod === 'Other',
  };
}
