import { withInput } from "../utilities/with-input.js"
import { sum } from "../utilities/reducers.js"

const preventOverflow = (initial, answer) =>
  answer > 9999 ? initial : answer

const buttonTypes = {
  append: digit => display => preventOverflow(display, display * 10 + digit),
  multiply: digit => display => preventOverflow(display, display * digit),
  divide: digit => display => preventOverflow(display, Math.floor(display / digit)),
  swap: (from, to) => display => preventOverflow(display, Number(`${display}`.replaceAll(from, to))),
  octal: () => display => preventOverflow(display, Number(display.toString(8))),
  backspace: () => display => preventOverflow(display, Math.floor(display / 10))
}

// [oct] [*7] [4] [0->3] [9] [*6] [1->9] [/3] [bksp]
let buttons = withInput()
  .split(' ')
  .map( button => {
    if (/\[\d\]/.test(button)) return buttonTypes.append(Number(button.slice(1, 2)))
    if (/\[\*\d\]/.test(button)) return buttonTypes.multiply(Number(button.slice(2, 3)))
    if (/\[\/\d\]/.test(button)) return buttonTypes.divide(Number(button.slice(2, 3)))
    if (/\[\d->\d\]/.test(button)) return buttonTypes.swap(Number(button.slice(1, 2)), Number(button.slice(4, 5)))
    if (/\[oct\]/.test(button)) return buttonTypes.octal()
    if (/\[bksp\]/.test(button)) return buttonTypes.backspace()
  })

let possibleNumbers = new Set([ 0 ])
for ( let i = 0, lastCount = 0; lastCount !== possibleNumbers.size; i++ ) {
  lastCount = possibleNumbers.size;
  ([...possibleNumbers]).forEach( display => {
    buttons.forEach( button => {
      possibleNumbers.add(button(display))
    })
  })
  if (i == 2) {
    console.log('part 1:', [...possibleNumbers].reduce(sum))
  }
}

console.log('part 2:', [...possibleNumbers].reduce(sum))
