export default function Button() {
  const button = document.createElement('button');
  button.style.cssText = `
    padding: 15px 30px;
    margin: 20px;
    font-size: 18px;
    background: #4caf50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  `;
  button.textContent = 'Button Component (Remote)';
  button.onclick = () => {
    alert('Button from Remote App clicked!');
  };
  return button;
}
