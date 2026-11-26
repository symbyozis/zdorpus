import { themed } from './theme';

import { SectionLayout, CarouselDoctors } from "@/shared/ui";

function DoctorsSlider() {

return (
      <SectionLayout title="Наши доктора">
        <CarouselDoctors />
      </SectionLayout>
);
}
export default themed(DoctorsSlider);
