export const formatPrice = (cost) => `${cost.toLocaleString('sv-SE')} kr`;

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });