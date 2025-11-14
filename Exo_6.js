function mostFrequent(arr) { 
const index = {};
  let maxcount = 0;
  let mostfrequentvalue = 0;

    for (let i of arr) {
        number[i] = (index[i] || 0 ) + 1;

        if (index[i] >  maxcount) {
            maxcount = index[i];
            mostfrequentvalue = i;
        }
    }
     return mostfrequentvalue
}

