function demoSubmit(event, message) {
  event.preventDefault();
  const output = event.target.querySelector('.form-message');
  if (output) output.textContent = message;
  return false;
}
