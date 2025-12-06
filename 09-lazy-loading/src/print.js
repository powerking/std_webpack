console.log('Print module loaded!');

export default function print() {
  console.log('Button Clicked: Here\'s "some text"!');
  alert('This module was loaded lazily!');
}
