import { helper } from '@ember/component/helper';

export default helper(function range([start, end]) {
  const s = Number(start) || 1;
  const e = Number(end) || 1;
  const arr = [];
  for (let i = s; i <= e; i++) arr.push(i);
  return arr;
});
