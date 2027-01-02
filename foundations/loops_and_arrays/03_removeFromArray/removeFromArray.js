const removeFromArray = function(arr) {
    const args = Array.from(arguments).slice(1);
    return arr.filter(item => !args.includes(item));
};

// Do not edit below this line
module.exports = removeFromArray;
