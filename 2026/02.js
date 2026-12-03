import { withInputChars } from "../utilities/with-input.js"

let program = withInputChars()
  .map( i => ({ 'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5 })[ i ])

let position = 0
let moved = 0
program.forEach( next => {
  let diff = next - position
  if (diff <= 0) diff += 6
  moved += diff
  position = next
})

console.log('part 1:', moved)
console.log('part 2: ', program.length * 6 - 5)
