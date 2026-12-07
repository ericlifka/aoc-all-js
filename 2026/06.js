import { withInputLines } from "../utilities/with-input.js"
import { intersection } from "../utilities/sets.js"
import { vecAdd, vecSub } from "../utilities/vectors.js"

let connections = withInputLines()
  .map( line => line.split('-'))
  .map(([source, dests]) => [source, dests.split(',')])

let grid = { }

// set up all nodes
connections.forEach(([source, dests]) => {
  grid[ source ] ??= [ ]
  dests.forEach( dest => {
    grid[ dest ] ??= [ ]
  })
})

// create links
connections.forEach(([source, dests]) => {
  dests.forEach( dest => {
    grid[ source ].push(dest)
    grid[ dest ].push(source)
  })
})

let corners = Object.keys(grid).filter( node => grid[ node ].length == 2)

let previous = corners.pop()
let current = grid[ previous ][ 0 ]
let placedNodes = new Set([ previous, current ])
let unfolded = [
  [ previous ],
  [ current ]
]

// build the first edge
while (grid[ current ].length != 2) {
  let next = grid[current ].find( n =>
    n != previous && grid[ n ].length < 4 )
  unfolded.push([ next ])
  placedNodes.add(next)

  previous = current
  current = next
}


while (true) {
  let currentColumn = unfolded[ 0 ].length
  let previousTop = unfolded[ 0 ][ currentColumn - 1 ]
  let top = grid[ previousTop ].find( n => !placedNodes.has(n) )
  if (!top) {
    break
  }

  unfolded[ 0 ][ currentColumn ] = top
  placedNodes.add(top)

  for (let currentRow = 1; currentRow < unfolded.length; currentRow++) {
    let above = unfolded[ currentRow - 1 ][ currentColumn ]
    let left = unfolded[ currentRow ][ currentColumn - 1]
    let jointConnection = [...intersection(new Set(grid[above]), new Set(grid[left]))].find( n => !placedNodes.has(n) )

    unfolded[ currentRow ][ currentColumn ] = jointConnection
    placedNodes.add(jointConnection)
  }
}

console.log(
  'part 1:',
  unfolded[ (unfolded.length -1) / 2 ][ (unfolded[0].length -1) / 2 ]
)

// The light with ID 1 goes at coordinates 47,30.
// The light with ID 2 goes at coordinates 29,59.
// The light with ID 3 goes at coordinates 56,35.

let idOneTarget = [ 47, 30 ]
let idTwoTarget = [ 29, 59 ]

const find = id => {
  for (let y = 0; y < unfolded.length; y++) {
    for (let x = 0; x < unfolded[0].length; x++) {
      if (unfolded[ y ][ x ] == id) {
        return [ x, y ]
      }
    }
  }
}

let changedSomething = true
while (changedSomething) {
  let idOneStart = find(1)
  let idTwoStart = find(2)

  let sideStart = vecSub(idTwoStart, idOneStart)
  let sideTarget = vecSub(idTwoTarget, idOneTarget)

  if (Math.abs(sideStart[0]) == Math.abs(sideTarget[1]) && Math.abs(sideStart[1]) == Math.abs(sideTarget[0])) {
    let newUnfolded = Array(unfolded[0].length).fill(null).map( () => [] )
    for (let y = 0; y < unfolded.length; y++) {
      for (let x = 0; x < unfolded[0].length; x++) {
        newUnfolded[ x ][ y ] = unfolded[ y ][ x ]
      }
    }
    unfolded = newUnfolded
  }
  else if (sideTarget[0] == -1 * sideStart[0]) {
    unfolded.forEach( row => {
      row.reverse()
    })
  }
  else if (sideTarget[1] == -1 * sideStart[1]) {
    unfolded.reverse()
  }
  else {
    changedSomething = false
  }
}

let translation = vecSub(idOneTarget, find(1))
let specialNodeCoords = vecAdd(find(2026), translation)
console.log(`part 2: ${specialNodeCoords[0]},${specialNodeCoords[1]}`)
