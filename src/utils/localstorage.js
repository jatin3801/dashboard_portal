export function setItemToLocal(key, value) {
  if (!key && !value) {
    throw new Error("Key and Value is required!");
  }

  localStorage.setItem(key, value);
}

export function getItemFromLocal(key, value) {
  if (!key && !value) {
    throw new Error("Key and Value is required!");
  }

  localStorage.getItem(key, value);
}

export function clearLocalStorage() {
  localStorage.clear();
}
