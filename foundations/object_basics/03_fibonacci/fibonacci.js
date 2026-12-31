const fibonacci = function (n) {
  if (!Number.isInteger(n) || n < 1) return "OOPS";
  let series = new Array(n);

  series[0] = 1;
  series[1] = 1;

  for (let i = 2; i < n; i++) series[i] = series[i - 1] + series[i - 2];
  return series[n - 1];
};

// Do not edit below this line
module.exports = fibonacci;
