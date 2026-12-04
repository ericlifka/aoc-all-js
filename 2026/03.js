import { withInputGrid } from "../utilities/with-input.js"
import { map2d } from "../utilities/vectors.js"

let forest = map2d(withInputGrid(), tree => tree == '#')
let trees = [ ]
let p1Squares = 0
let p2Squares = 0

const isTree = ({x, y}) => (
  forest[y] &&
  forest[y][x])

const calcSide = (p1, p2) => ({
  x: p2.x - p1.x,
  y: p2.y - p1.y
})

const rotateSide = (side) => ({
  x: side.y * -1,
  y: side.x
})

const traverseSide = (corner, side) => ({
  x: corner.x + side.x,
  y: corner.y + side.y
})

for (let y = 0; y < forest[0].length ; y++) {
  for (let x = 0; x < forest.length; x++) {
    if (isTree({x, y})) {
      trees.push({ x, y })
    }
  }
}

const isSquare = (firstCorner, secondCorner) => {
  let side = rotateSide(calcSide(secondCorner, firstCorner))
  let thirdCorner = traverseSide(secondCorner, side)
  let fourthCorner = traverseSide(firstCorner, side)

  return isTree(thirdCorner) && isTree(fourthCorner)
}

for (let t = 0; t < trees.length - 1; t++) {
  let firstCorner = trees[ t ]
  for (let _t = t + 1; _t < trees.length; _t++) {
    let secondCorner = trees[ _t ]
    if (isSquare(firstCorner, secondCorner)) {
      p2Squares++
      if (firstCorner.x == secondCorner.x) {
        p1Squares++
      }
    }
  }
}

console.log('part 1:', p1Squares)
console.log('part 2:', p2Squares / 2)
