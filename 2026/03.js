import { withInputGrid } from "../utilities/with-input.js"

let forest = withInputGrid()
let height = forest.length
let width = forest[0].length

const isSquare = (x, y, side) =>
  forest[y][x] == '#' &&
  forest[y + side][x] == '#' &&
  forest[y][x + side] == '#' &&
  forest[y + side][x + side] == '#'


let squaresCount = 0
for (let x = 0; x < width - 1; x++) {
  for (let y = 0; y < height - 1; y++) {
    if (forest[y][x] == '#') {
      for (let side = 1; side + x < width && side + y < height; side++) {
        if (isSquare(x, y, side)) {
          squaresCount++
        }
      }
    }
  }
}

console.log('part 1:', squaresCount)
