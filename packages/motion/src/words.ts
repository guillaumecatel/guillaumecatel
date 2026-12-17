const RTL = /[\p{Script=Arabic}\p{Script=Hebrew}]/u
const LTR = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]/u

/**
 * Whether the text holds words of the other direction: once apart, they would
 * no longer follow each other in their own order.
 */
export const isMixed = (text: string, direction: string) =>
  (direction === 'rtl' ? LTR : RTL).test(text)

/** The words and the spaces between them; a no-break space stays in its word. */
export const wordsOf = (text: string) =>
  text.split(/([ \t\n\r]+)/).filter(Boolean)

/** The line of each word, from where it stands. */
export function linesOf(boxes: { top: number; height: number }[]): number[] {
  let line = 0
  let first = boxes[0]
  return boxes.map((box) => {
    if (first && box.top > first.top + first.height / 2) {
      line += 1
      first = box
    }
    return line
  })
}
