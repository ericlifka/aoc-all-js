import { withInputLines } from "../utilities/with-input.js"
import { sum } from "../utilities/reducers.js"

let barcodes = withInputLines()

const chunkify = (barcode, size) => {
  let chunks = [ ]
  for (let i = 0; i < barcode.length; i += size) {
    chunks.push(barcode.slice(i, i + size))
  }
  while (chunks[ chunks.length - 1 ].length < size) {
    chunks[ chunks.length - 1 ] += "?"
  }
  return chunks
}

const assembleRule = (ruleChunks) => {
  let rule = Array(ruleChunks[0].length).fill('?')
  for (let i = 0; i < ruleChunks[0].length; i++) {
    ruleChunks.forEach( chunk => {
      rule[ i ] =
        rule[ i ] == '?' ? chunk[ i ] :
        chunk[ i ] == '?' ? rule[ i ] :
        rule[ i ] == chunk[ i ] ? rule[ i ] :
        'x'
    })
  }
  return rule.join('')
}

const testRule = (rule) =>
  !rule.includes('x')

const findShortestRule = (barcode) => {
  for (let i = 1; i < barcode.length; i++) {
    if (testRule(assembleRule(chunkify(barcode, i)))) {
      return i
    }
  }
  return barcode.length
}

console.log('part 1:', barcodes.map(findShortestRule).reduce(sum))
console.log('part 2:', findShortestRule(barcodes.join('')))
