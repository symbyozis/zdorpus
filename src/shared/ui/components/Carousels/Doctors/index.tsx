import { clinic, path } from '@/data/site';
import Doctor from '../../Cards/Doctor';
import Slider from '../../Slider';

const settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    speed: 400,
    responsive: [
        { breakpoint: 600, settings: { arrows: false, dots: true } },
    ],
};

export function CarouselDoctors() {
    return (
        <Slider {...settings}>
            {clinic.doctors.map(doctor => (
                <Doctor key={doctor.id} name={doctor.name} position={doctor.role} description={doctor.description}
                    image={doctor.image && path('images/' + doctor.image)} link="doctors" />
            ))}
        </Slider>
    );
}
