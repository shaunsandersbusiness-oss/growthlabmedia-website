import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// One word in a headline that changes every couple of seconds ("New clients." → "New patients." → "New customers.").
// Two of these with the same number of words change together, so their words pair up line by line.
// The first word is what is in the page's HTML, so it is what search engines and screen readers get.
// People whose device asks for less motion just see the first word.
const RotatingWord: React.FC<{ words: string[]; every?: number }> = ({ words, every = 2400 }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setI(0); return; }
    const t = setInterval(() => setI(n => (n + 1) % words.length), every);
    return () => clearInterval(t);
  }, [words.length, every]);
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={words[i]} className="inline-block" initial={{ y: '0.6em', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-0.6em', opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
export default RotatingWord;
