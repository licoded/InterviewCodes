function multNumsSum_PlanCount_inner(arr, sum, l = 0, r = arr.length-1, mustLargeThan = 0) {
    if (sum === 0) {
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
        ans += multNumsSum_PlanCount_inner(arr, sum-arr[i], i+1, r, arr[i]);
    }

    console.log(arr.slice(l, r+1), sum, l, r, ans);
    return ans;
}

function multNumsSum_PlanCount(arr, sum) {
    const ans = multNumsSum_PlanCount_inner(arr.sort(), sum);
    return ans;
}

console.log(multNumsSum_PlanCount([3,3,3], 4));
console.log(multNumsSum_PlanCount([2,5,4,5,3,7,1,4], 8));