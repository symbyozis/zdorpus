import { themed } from './theme';

import { Grid } from '@mui/material';
import { SectionLayout, Checkup, type ICheckup } from "@/shared/ui";


const checkups: ICheckup[] = [
  {
    image: 'https://placehold.co/900', // TODO: фото для чекапа
    name: 'Базовый',
    price: null, // TODO: уточнить цену
    points: ['Приём терапевта', 'Общий анализ крови', 'Общий анализ мочи', 'Консультация по результатам'],
    link: 'services'
  },
  {
    image: 'https://placehold.co/900', // TODO: фото для чекапа
    name: 'Женское здоровье',
    price: null, // TODO: уточнить цену
    points: ['Приём гинеколога', 'УЗИ органов малого таза', 'Лабораторные анализы', 'Консультация по результатам'],
    link: 'services'
  },
  {
    image: 'https://placehold.co/900', // TODO: фото для чекапа
    name: 'Комплексный',
    price: null, // TODO: уточнить цену
    points: ['Терапевт + Гинеколог', 'УЗИ-диагностика', 'Лабораторные анализы', 'Полная консультация'],
    link: 'services'
  },
]

function Checkups() {

return (
      <SectionLayout title="Наши чекапы">
        <Grid container spacing={3} alignItems={"center"}>
          {checkups.map((checkup, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={checkup.name} sx={{
              '&:nth-of-type(2)': {
                transform: { xs: 'none', md: 'scaleY(1.1)' }
              },
            }}>
              <Checkup {...checkup} />
            </Grid>
          ))}
        </Grid>
      </SectionLayout>
);
}
export default themed(Checkups);
