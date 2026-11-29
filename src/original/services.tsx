import { themed } from './theme';
import {path,chat,clinic} from '@/data/site';
import { PageLayout } from "@/shared/ui";
import { Box, Container, Grid, Typography } from "@mui/material";

const ServicesPage = () => {
  return (
    <>

      <PageLayout title="Услуги">
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 1 }}>
            Наши услуги
          </Typography>
          <Typography sx={{ mb: 5, color: '#585858' }}>
            По вопросам стоимости — уточняйте по телефону{' '}
            <a href="tel:+79287997399">+7 928 799-73-99</a>
          </Typography>
          <Grid container spacing={3}>
            {clinic.services.map(service => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.name}>
                <Box sx={{
                  p: 4,
                  height: '100%',
                  border: '1px solid rgba(133,150,167,0.36)',
                  borderRadius: 'var(--border-radius)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}>
                  <Box
                    component="img"
                    src={path('images/' + service.icon)}
                    alt={service.name}
                    sx={{ width: 48, height: 48, objectFit: 'contain' }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {service.page ? <a href={path(service.page)}>{service.name}</a> : service.name}
                  </Typography>
                  <Typography sx={{ color: '#585858', fontSize: 14 }}>
                    {service.text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </PageLayout>
    </>
  )
}

export default themed(ServicesPage);
