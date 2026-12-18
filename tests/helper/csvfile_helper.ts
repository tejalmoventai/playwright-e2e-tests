import fs from 'fs';
import { parse } from 'csv-parse/sync';

export default function readCSV( filePath :string): any []{
    const csvDataStr = fs.readFileSync(filePath, {encoding: "utf-8"});
    const csvDataArr = parse(csvDataStr, { // setting up the rule to access the data
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
    return csvDataArr;
}