import { themed } from './theme';

import { Box } from '@mui/material';
import { SectionLayout, CarouselNews } from "@/shared/ui";

function News() {

return (
      <Box id="news">
        <SectionLayout title="Наши новости" container={false} mobilePadding>
          <Box sx={{
            marginLeft: {
              xs: '0',
              md: 'calc((100% - min(90%, 70.5rem))/2)'
            },
            overflow: 'hidden'
          }}>
            <CarouselNews />
          </Box>
        </SectionLayout>
      </Box>
);
}
export default themed(News);
