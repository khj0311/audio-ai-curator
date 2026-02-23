export const toTw = (prefix: string, value: string | number) => {
  if (typeof value === 'number') return `${prefix}-${value}`;
  return `${prefix}-[${value}]`;
};

export const toStyle = (value: string | number) => {
  if (typeof value === 'number') return `${0.25 * value}rem`;
  return value;
};
