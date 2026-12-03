import { withInputLines } from "../utilities/with-input.js"

const counts = { }
withInputLines().forEach( id => {
  counts[ id ] ??= 0
  counts[ id ] += 1
})

let orderedCounts = Object.keys(counts)
  .map( id => [ id, counts[ id ] ])
  .sort((a, b) => b[1] - a[1])

let len = orderedCounts.length

console.log('part 1:', orderedCounts[0][0] * orderedCounts[1][0] * orderedCounts[2][0])
console.log('part 2:', orderedCounts[len -1][0] * orderedCounts[len -2][0] * orderedCounts[len -3][0])
