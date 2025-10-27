import { NameStep } from "./NameStep";
import { InterestStep } from "./InterestStep";
import { BrandsStep } from "./BrandsStep";
import { SummaryStep } from "./SummaryStep";

export const Steps = [{
    id: 1,
    label: 'NameStep',
    component: NameStep,
    Next: 'Next',
}, {
    id: 2,
    label: 'InterestStep',
    component: InterestStep,
    Back: 'Back',
    Next: 'Next',
}, {
    id: 3,
    label: 'BrandsStep',
    component: BrandsStep,
    Back: 'Back',
    Next: 'Finish',
}, {
    id: 4,
    label: 'SummaryStep',
    component: SummaryStep,
    Back: 'Back',
}]