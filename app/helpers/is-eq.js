import { helper } from '@ember/component/helper';

export default helper(function isEq([a, b]) {
  return a === b;
});