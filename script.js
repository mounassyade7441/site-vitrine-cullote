const productForm = document.querySelector('#product-form');
const sizeSelect = document.querySelector('#size');
const colorSelect = document.querySelector('#color');
const formNote = document.querySelector('#form-note');

productForm.addEventListener('submit', (event) => {
	event.preventDefault();

	if (!sizeSelect.value) {
		formNote.textContent = 'Choisissez votre taille pour continuer.';
		return;
	}

	formNote.textContent = `Parfait, taille ${sizeSelect.value} en ${colorSelect.value.toLowerCase()}. Écrivez-nous pour finaliser votre commande.`;
});
