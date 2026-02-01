function updatePrice(selectElement) {
  const value = selectElement.value;
  const priceElement = selectElement.nextElementSibling;
  priceElement.textContent = `₼ ${value}`;
}