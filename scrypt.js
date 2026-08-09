const slider = document.querySelector("[data-slider]");
const sliderImage = document.querySelector("[data-image]");
const movebalBox = document.querySelector("#box");

const handleSlider = () => {
  console.log(slider.value);
  sliderImage.style.width = `${slider.value * 4}px`;
};

const debouncedHandler = _.debounce(handleSlider, 300);

slider.addEventListener("input", debouncedHandler);

// -----------------------------------

const moveBox = (event) => {
  console.log(event.clientX);
  console.log(event.clientY);
  movebalBox.style.left = `${event.clientX}px`;
  movebalBox.style.top = `${event.clientY}px`;
};

const debouncedMoveBox = _.debounce(moveBox, 100);
document.addEventListener("mousemove", debouncedMoveBox);
