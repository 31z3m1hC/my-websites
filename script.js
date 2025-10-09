document.addEventListener('DOMContentLoaded', () => {
  const images = [
    'images/cosmos1.jpg',
    'images/cosmos2.jpg',
    'images/cosmos3.jpg',
    'images/cosmos4.jpg',
    'images/cosmos5.jpg',
    'images/cosmos6.jpg',
    'images/cosmos7.jpg',
    'images/cosmos8.jpg',
    'images/cosmos9.jpg',
    'images/cosmos10.jpg'
  ];

  let position = 0;
  const headerImage = document.getElementById('header-image');

  if (!headerImage) {
    console.warn('Element with ID "header-image" not found.');
    return;
  }

  function changeHeaderImage() {
    position = (position + 1) % images.length;
    headerImage.src = images[position];
  }

  headerImage.src = images[position];

  setInterval(changeHeaderImage, 1000);
});
