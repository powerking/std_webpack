export default function() {
  console.log('Dynamic module loaded!');
  console.log('Loaded from:', __webpack_public_path__);
  alert('Dynamic module loaded successfully!');
}
