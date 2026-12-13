/* ==========================================================================
   Practice — formatting helpers
   --------------------------------------------------------------------------
   The exercise copy is written with {placeholders} so the same text can be
   formatted with numbers. Numbers use the visitor's locale; the exercise
   copy itself stays in English, as in the reference.
   ========================================================================== */

const numberFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 2,
});

/** Replace {name} placeholders in a sentence. */
export function format(text, vars) {
  if (!vars) return text;
  return String(text).replace(/\{(\w+)\}/g, (match, key) =>
    vars[key] == null ? match : String(vars[key]),
  );
}

/** Format a number for reading: 1234.5 -> 1,234.5 */
export function num(value) {
  return numberFormat.format(value);
}
