const isNumber = (n) => /^-?[\d.]+(?:e-?\d+)?$/.test(n);

module.exports = { isNumber };
