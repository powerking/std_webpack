import _ from 'lodash';
import { numToWord } from './ref.json';

export default function numToWord(num) {
  return _.reduce(
    numToWord,
    (accum, ref) => {
      return ref.num === num ? ref.word : accum;
    },
    ''
  );
}

export function wordToNum(word) {
  return _.reduce(
    numToWord,
    (accum, ref) => {
      return ref.word === word && word.toLowerCase() ? ref.num : accum;
    },
    -1
  );
}
