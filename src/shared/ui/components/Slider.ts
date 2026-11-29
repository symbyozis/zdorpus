import Slick from 'react-slick';
// react-slick exposes the constructor under default in its CommonJS build.
const Slider: typeof Slick = (Slick as unknown as {default?: typeof Slick}).default ?? Slick;
export type SliderInstance = Slick;
export default Slider;
