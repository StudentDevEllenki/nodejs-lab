function validate() {
  const name = document.getElementById('name'); // only on the register page
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  let error = '';

  if (name && name.value === '') error = 'Enter your name';
  else if (!/^\S+@\S+\.\S+$/.test(email)) error = 'Enter a valid email';
  else if (password.length < 6) error = 'Password must have 6 or more characters';

  document.getElementById('error').textContent = error;
  return error === '';
}
