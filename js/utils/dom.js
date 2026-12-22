export const createTextElement = (tag, text, className) => {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
};

export const fillSelect = (select, options, selectedValue) => {
  select.append(...options.map(([value, label]) => new Option(label, value, false, value === selectedValue)));
};