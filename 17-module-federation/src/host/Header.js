export default function Header() {
  const header = document.createElement('div');
  header.style.cssText = `
    padding: 20px;
    background: #2196f3;
    color: white;
    font-size: 24px;
    font-weight: bold;
  `;
  header.textContent = 'Header Component (Local)';
  return header;
}
