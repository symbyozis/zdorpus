import { themed } from './theme';
import {path} from '@/data/site';
import React from 'react'
import { PageLayout } from "@/shared/ui";
import { Box, Container, Grid, Typography } from "@mui/material";

const AboutPage = () => {
  return (
    <>

    <PageLayout title="О нас">
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 3 }}>
                О клинике «Здоровье+»
              </Typography>
              <Typography sx={{ mb: 2 }}>
                Мы принимаем пациентов в Назрани с 1999 года. Клиника находится рядом с Назрановской городской больницей.
              </Typography>
              <Typography sx={{ mb: 2 }}>
                Клиника «Здоровье+» — это многопрофильный центр, где терапевт, гинеколог и уролог
                работают под одной крышей вместе с собственной лабораторией и кабинетом УЗИ.
              </Typography>
              <Typography>
                Мы принимаем ежедневно, кроме воскресенья: понедельник–пятница с 9:00 до 15:00,
                суббота с 9:00 до 13:00.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src={path('logo.svg')}
                alt="Клиника Здоровье+"
                sx={{ width: '100%', borderRadius: 'var(--border-radius)' }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={4} sx={{ mt: { xs: 4, md: 8 } }}>
            {[
              { value: '1999', label: 'год открытия' },
              { value: 'УЗИ', label: 'для взрослых и детей' },
              { value: '1', label: 'собственная лаборатория' },
              { value: '6', label: 'дней в неделю' },
            ].map(item => (
              <Grid size={{ xs: 6, md: 3 }} key={item.label}>
                <Box sx={{ textAlign: 'center', p: 3, border: '1px solid rgba(133,150,167,0.3)', borderRadius: 'var(--border-radius)', height: '100%' }}>
                  <Typography variant="h3" color="primary" sx={{ fontWeight: 700 }}>
                    {item.value}
                  </Typography>
                  <Typography sx={{ mt: 1, color: '#585858' }}>
                    {item.label}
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

export default themed(AboutPage);
