export function saveLink(data) {
  const links = JSON.parse(localStorage.getItem('shortLinks') || '[]');
  links.push(data);
  localStorage.setItem('shortLinks', JSON.stringify(links));
}

export function getAllLinks() {
  return JSON.parse(localStorage.getItem('shortLinks') || '[]');
}

export function updateLink(shortcode, updateFn) {
  const links = getAllLinks();
  const index = links.findIndex(link => link.shortcode === shortcode);
  if (index !== -1) {
    links[index] = updateFn(links[index]);
    localStorage.setItem('shortLinks', JSON.stringify(links));
  }
}