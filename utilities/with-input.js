import fs from "node:fs"
import path from "node:path"

let script = process.argv[1]
let processDay = path.basename(path.basename(script, path.extname(script)))
let processYear = path.basename(path.dirname(script))

const filename = () => `input/${processYear}-${processDay}.txt`

export const withInput = () => fs.readFileSync(filename(), "utf-8").trim()
export const withInputSegments = (divider) => withInput().split(divider)
export const withInputLines = () => withInputSegments('\n')
export const withInputChars = () => withInputSegments('')
export const withInputGrid = (split = '', process = n => n) => withInputLines().map( line => line.split(split).map(process) )
