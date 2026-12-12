const ROMAN_NUMERALS: [value: number, numeral: string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I']
];

export const toRomanNumeral = (value: number): string => {
  let rest = value;
  let result = '';

  for (const [numeralValue, numeral] of ROMAN_NUMERALS) {
    while (rest >= numeralValue) {
      result += numeral;
      rest -= numeralValue;
    }
  }

  return result;
};
