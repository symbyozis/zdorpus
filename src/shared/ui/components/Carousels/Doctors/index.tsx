import {path} from '@/data/site';
import React from 'react';
import Slider, { type SliderInstance } from "../../Slider";

import Doctor, { type IDoctor } from "../../Cards/Doctor";

export const CarouselDoctors: React.FC = () => {
    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        speed: 400,
        autoplay: false,
        responsive: [
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    dots: true
                }
            }
        ],
    };

    const slides: IDoctor[] = [
        {
            id: 1,
            image: 'https://placehold.co/900', // TODO: фото врача
            name: 'Муйез Хадиджа',
            description: 'Ведёт приём по терапии и гинекологии. Многолетний опыт работы в клинике «Здоровье+» — внимательный подход к каждому пациенту.',
            link: 'doctors',
            position: 'Терапевт, Гинеколог',
        },
        {
            id: 2,
            image: path('images/u_muhammad.png'),
            name: 'Ужахов Магомед Мусаевич',
            description: 'Уролог-андролог, член Европейской ассоциации урологов (EAU). Выпускник СПбГМУ им. И. П. Павлова. Проводит УЗИ мочеполовой системы. Стаж — 15 лет.',
            position: 'Уролог-андролог',
            link: 'doctors',
        },
        {
            id: 3,
            image: path('images/h_zaira.png'),
            name: 'Хачукаева Заира Казбековна',
            description: 'Врач-лаборант со стажем 26 лет. Специализации в РГМУ, РМАПО и ВПО. Проводит общеклинические и специальные лабораторные исследования.',
            position: 'Врач-лаборант',
            link: 'doctors',
        }
    ]
    return (
        <Slider {...settings}>
            {slides.map(slide => (
                <Doctor key={slide.id} {...slide} />
            ))}
        </Slider>
    );
}

