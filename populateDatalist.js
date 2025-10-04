function populateDatalist(id, values) {
  const list = document.getElementById(id);
  list.innerHTML = '';
  values.forEach(val => {
    const option = document.createElement('option');
    option.value = val;
    list.appendChild(option);
  });
}
