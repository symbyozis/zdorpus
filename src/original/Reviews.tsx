import { themed } from './theme';

import { SectionLayout, CarouselReviews } from "@/shared/ui";

function Reviews() {

return (
      <SectionLayout title="Отзывы" container={false}>
        <CarouselReviews />
      </SectionLayout>
);
}
export default themed(Reviews);
