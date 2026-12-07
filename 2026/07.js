import { withInputLines } from "../utilities/with-input.js"
import { vecAdd, vecSub } from "../utilities/vectors.js"

let locationInstructions = withInputLines()
  .map(line => {
    if (line.includes("is at")) {
      // CFFNGF is at 15809,15125
      let [location, coords] = line.split(" is at ")
      coords = coords.split(',').map(Number)
      return {
        type: 'direct',
        complete: false,
        location,
        coords
      }
    }
    else if (line.includes("is between")) {
      // RHHTS is between BG and GQ
      let [location, betweenLocations] = line.split(" is between ")
      betweenLocations = betweenLocations.split(" and ")
      return {
        type: 'between',
        complete: false,
        location,
        betweenLocations
      }
    }
    else {
      // PVMC is -29,-191 from DM
      let [location, rest] = line.split(" is ")
      let [vector, relativeLocation] = rest.split(" from ")
      vector = vector.split(',').map(Number)
      return {
        type: 'relative',
        complete: false,
        location,
        relativeLocation,
        vector
      }
    }
  })

let map = { }
let madeChange = true
let pass = 1
while (madeChange) {
  console.log('pass:', pass++)
  console.log('remaining:',
    locationInstructions
      .filter( i => !i.complete )
      .length
    )

  madeChange = false
  locationInstructions.forEach( instruction => {
    if (instruction.complete) return

    switch(instruction.type) {
      case 'direct': {
        let { location, coords } = instruction
        map[location] = coords
        instruction.complete = true
        madeChange = true
        break
      }
      case 'relative': {
        let { location, relativeLocation, vector } = instruction
        let relativeLocationCoords = map[relativeLocation]
        if (relativeLocationCoords) {
          map[location] = vecAdd(relativeLocationCoords, vector)
          instruction.complete = true
          madeChange = true
        }
        else if (map[location]) {
          map[relativeLocation] = vecSub(map[location], vector)
          instruction.complete = true
          madeChange = true
        }
        break
      }
      case 'between': {
        let { location, betweenLocations } = instruction
        let left = map[ betweenLocations[0] ]
        let right = map[ betweenLocations[1] ]
        if (left && right) {
          map[location] = [
            (left[0] + right[0]) / 2,
            (left[1] + right[1]) / 2
          ]
          instruction.complete = true
          madeChange = true
        }
        else if (map[location] && (left || right)) {
          console.log('doing a reverse between')
          let midPoint = map[location]
          let known = left ? betweenLocations[0] : betweenLocations[1]
          let unknown = !left ? betweenLocations[0] : betweenLocations[1]
          let vec = vecSub(midPoint, map[known])
          map[unknown] = vecAdd(midPoint, vec)
          instruction.complete = true
          madeChange = true
        }
        break
      }
    }
  })
}

console.log(`part 1: ${map.SHOVEL.join(',')}`)
// console.log(`part 2: ${map.X.join(',')}`)
// Object.keys(map).forEach(l => console.log(l))

// console.log('X:', map['X'])
if (true)
locationInstructions
  .filter( i => !i.complete )
  .forEach((i, _i) => {
    console.log(_i, ':', i)
    switch(i.type) {
      case 'direct':
        console.log('SHOULDNT HAPPEN')
      break
      case 'relative':
        console.log(i.location, '-', map[i.location])
        console.log(i.relativeLocation, '-', map[i.relativeLocation], '\n')
      break
      case 'between':
        console.log(i.location, '-', map[i.location])
        console.log(i.betweenLocations[0], '-', map[i.betweenLocations[0]])
        console.log(i.betweenLocations[1], '-', map[i.betweenLocations[1]], '\n')
      break
    }
  })
  // .filter( i => i.type == 'between')
  // .filter( i => map[i.location] && (map[i.betweenLocations[0]] || map[i.betweenLocations[1]]))
  // .forEach((i, _i) => {
  //   console.log(_i, ':', i)
  //   console.log(i.location, '-', map[i.location])
  //   console.log(i.betweenLocations[0], '-', map[i.betweenLocations[0]])
  //   console.log(i.betweenLocations[1], '-', map[i.betweenLocations[1]], '\n')
  // })
  // .filter( i => i.type == 'relative' )
  // .filter( i => map[i.location] )
  // .forEach((i, _i) => {
  //   console.log(_i, ':', i)
  //   console.log(i.location, '-', map[i.location])
  // })

console.log('remaining:',
locationInstructions
  .filter( i => !i.complete )
  .length
)
