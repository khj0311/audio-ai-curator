export const toUpperCaseFirstLetter = (letter: string) => {
  const splitLetter = letter.split('');
  const restLetters = splitLetter.splice(1, splitLetter.length - 1).join('');
  const resultLetter = `${splitLetter[0].toUpperCase()}${restLetters}`;
  return resultLetter;
};

export const encodeTextareaText = (text: string): string => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;')
    .replace(/ /g, '&nbsp;')
    .replace(/\r\n|\r|\n/g, '<br/>');
};

export const decodeTextareaText = (html: string): string => {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
};
