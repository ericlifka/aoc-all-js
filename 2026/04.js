import { withInputLines } from "../utilities/with-input.js"

let barcodes = withInputLines()
  .map( barcode => barcode.split('') )

const filters = {
  not: f => (...args) => !f(...args),
  allQuestionMarks: barcode => barcode.every( l => l == '?'),
  onlyOneNonWildChar: barcode => {
    let letters = barcode.reduce((letters, l) => {
      letters[l] = (letters[l] || 0) + 1
      return letters
    }, {})
    if (Object.keys(letters).length == 2 && letters.hasOwnProperty('?')) {
      return true
    }
    return false
  }
}

let allWild = barcodes.filter( filters.allQuestionMarks )
barcodes = barcodes.filter( filters.not(filters.allQuestionMarks) )

let oneCharType = barcodes.filter( filters.onlyOneNonWildChar )
barcodes = barcodes.filter( filters.not(filters.onlyOneNonWildChar) )

console.log(barcodes)
