import { themed } from './theme';
import { path } from '@/data/site';

import { Container, Button, Typography, Box, Grid } from '@mui/material';
import { ServiceItem, type IServiceItem } from "@/shared/ui";

const serviceItems: IServiceItem[] = [
  {
    image: path('images/icon-05.png'),
    title: 'Терапия',
    text: 'Приём терапевта: диагностика, лечение и наблюдение.',
  },
  {
    image: path('images/icon-07.png'),
    title: 'Гинекология',
    text: 'Консультации и осмотр в комфортных условиях.',
  },
  {
    image: path('images/icon-06.png'),
    title: 'Урология',
    text: 'Диагностика и лечение урологических заболеваний.',
  },
  {
    image: path('images/icon-04.png'),
    title: 'УЗИ и лабораторная диагностика',
    text: 'Точные анализы и УЗИ — без лишних очередей.',
  },
]

function Benefits() {

return (
      <Box sx={{ py: { xs: 3, md: 5 } }} className="bg-[#F5F8F9]">
        <Container>
          <Grid container spacing={3} alignItems={"center"}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '3rem' } }}>
                Почему пациенты выбирают нашу клинику?
              </Typography>
              <Typography sx={{ my: { xs: 2, md: 4 } }}>
                Клиника «Здоровье+» работает с 1999 года. За 26 лет мы принимаем терапевт, гинеколог и уролог — те, кого вы знаете по имени, а не по номеру талона.
              </Typography>
              <Button variant="contained" sx={{ mb: { xs: 3, md: 0 } }} href={path('about/')}>Подробнее о нас</Button>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }} offset={{ xs: 0, md: 1 }}>
              <Grid container spacing={{ xs: 0, md: 0 }}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: { xs: 'center', md: 'end' },
                    pr: { xs: 0, md: 3 },
                    gap: 2
                  }}>
                    {serviceItems.filter((_, i) => i < 2).map(item => (
                      <ServiceItem key={item.title} {...item} />
                    ))}
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }} sx={{ mt: { xs: 2, md: 0 } }}>
                  <Box sx={{
                    pt: { xs: 0, md: 5 },
                    mt: { xs: 0, md: 3 },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: { xs: 'center', md: 'flex-start' },
                    gap: 2
                  }}>
                    {serviceItems.filter((_, i) => i >= 2).map(item => (
                      <ServiceItem key={item.title} {...item} />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
);
}
export default themed(Benefits);
