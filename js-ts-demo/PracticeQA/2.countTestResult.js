
function countStatuses(results) {
  let passCount = 0,
    failcount = 0,
    skipCount = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i] === "passed") {
      passCount++;
      
    } else if (results[i] === "failed") {
      failcount++;
    } else  {
        skipCount++;
  }
}
  console.log(`Passed:${passCount} , Failed:${failcount}, Skipped:${skipCount}`);
}
countStatuses(["passed", "failed", "passed", "skipped"])
countStatuses(["passed", "passed"])
countStatuses([])
