const ansArr = [];
const ansIdxArr = [];

function multNumsSum_PlanCount_inner(arr, sum, l = 0, r = arr.length-1, preArr = [], idxArr = [], mustLargeThan = 0) {
    if (sum === 0) {
        // console.log(11);
        ansArr.push([...preArr]);
        ansIdxArr.push([...idxArr]);
        return 1;
    }
    if (l > r) {
        return 0;
    }
    if (arr[l] > sum) {
        return 0;
    }

    let ans = 0;
    for (let i = l; i <= r; i++) {
        if (arr[i] <= mustLargeThan) {
            continue;
        }
        preArr.push(arr[i]);
        idxArr.push(i);
        ans += multNumsSum_PlanCount_inner(arr, sum-arr[i], i+1, r, preArr, idxArr, arr[i]);
        preArr.pop();
        idxArr.pop();
    }

    console.log(arr.slice(l, r+1), sum, l, r, ans);
    return ans;
}

function multNumsSum_PlanCount(arr, sum) {
    console.log(arr.sort());
    const ans = multNumsSum_PlanCount_inner(arr.sort(), sum);
    console.log(ansArr);
    console.log(ansIdxArr);
    return ans;
}

console.log(multNumsSum_PlanCount([3,3,3], 4));
console.log(multNumsSum_PlanCount([2,5,4,5,3,7,1,4], 8));
// console.log(multNumsSum_PlanCount([2,5,4,5,3,7,4], 8));
// 1, 2, 3, 4, 4, 5, 5, 7