import { useState } from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import PersonOutline from '@mui/icons-material/PersonOutline';
import Slider, { type SliderInstance } from '../../Slider';

const reviews = [
  { department: 'Терапия', text: 'На приёме врач выслушал мои вопросы и объяснил, какие обследования пройти.' },
  { department: 'Гинекология', text: 'Удалось получить консультацию и сделать УЗИ в один день.' },
  { department: 'УЗИ', text: 'Во время исследования врач объяснял, что смотрит и когда будет готово заключение.' },
  { department: 'Лаборатория', text: 'Заранее уточнили, как подготовиться к анализам и когда забрать результаты.' },
  { department: 'Урология', text: 'После консультации было понятно, какие анализы сдать перед повторным визитом.' },
  { department: 'Запись', text: 'Администратор помог подобрать время приёма и подсказал, как найти клинику.' },
];

const CarouselReviews = () => {
  const [textSlider, setTextSlider] = useState<SliderInstance | null>(null);
  const [categorySlider, setCategorySlider] = useState<SliderInstance | null>(null);

  return (
    <Grid container spacing={3} alignItems="center">
      <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 0, md: 1 }, pb: { xs: '50px', md: 0 } }}>
        <Slider ref={setCategorySlider} asNavFor={textSlider ?? undefined} speed={400} slidesToShow={5} autoplay
          responsive={[
            { breakpoint: 1201, settings: { slidesToShow: 3 } },
            { breakpoint: 900, settings: { slidesToShow: 2 } },
            { breakpoint: 600, settings: { slidesToShow: 1, arrows: false, dots: true } },
          ]}
        >
          {reviews.map((review, index) => (
            <Box key={review.department} sx={{ px: 0.5 }}>
              <Button fullWidth aria-label={`Показать отзыв: ${review.department}`} onClick={() => categorySlider?.slickGoTo(index)}
                sx={{ height: { xs: 300, md: 420 }, borderRadius: 'var(--border-radius)', bgcolor: '#edf2f4', color: '#8596A7' }}>
                <PersonOutline aria-hidden="true" sx={{ fontSize: 56 }} />
              </Button>
            </Box>
          ))}
        </Slider>
      </Grid>
      <Grid size={{ xs: 12, md: 5 }}>
        <Slider ref={setTextSlider} asNavFor={categorySlider ?? undefined} speed={400} arrows={false}>
          {reviews.map(review => (
            <Box key={review.department} sx={{ textAlign: { xs: 'center', md: 'right' }, px: { xs: 2, md: 0 } }}>
              <Typography variant="h6">{review.department}</Typography>
              <Typography component="blockquote" sx={{ m: 0, mt: 2 }}>{review.text}</Typography>
            </Box>
          ))}
        </Slider>
      </Grid>
    </Grid>
  );
};

export default CarouselReviews;
