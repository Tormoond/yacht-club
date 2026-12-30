// Wraps every word in a mask so it can slide up from behind an edge.
// Screen readers get the whole text from aria-label.
export const splitWords = elementRef => {
  const text = elementRef.textContent.trim().replace(/\s+/g, ' ');
  elementRef.setAttribute('aria-label', text);
  elementRef.textContent = '';

  return text.split(' ').map((word, i) => {
    const maskRef = document.createElement('span');
    const wordRef = document.createElement('span');
    maskRef.className = 'word-mask';
    maskRef.setAttribute('aria-hidden', 'true');
    wordRef.className = 'word';
    wordRef.textContent = word;
    maskRef.append(wordRef);
    elementRef.append(i > 0 ? ' ' : '', maskRef);
    return wordRef;
  });
};
