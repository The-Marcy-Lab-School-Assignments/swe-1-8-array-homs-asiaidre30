// .find is like a lost and found box you can search through all items
// and when you find the first thing that matches what your looking for you stop and take it out.
const getUserById = (users, id) => {
  return users.find(user => user.id === id);
};

// findIndex- is like checking a line of lockers, you open each
// one until you find the first locker that holds what your looking for
const getIndexOfApple = (fruit) => {
  return fruit.findIndex(function (fruit) {
    return fruit.name === "apple";
  });
};

// reduce goes through an array and keeps combining all
// the values into one single result.
const getSquaredTotal = (numbers) => {
  return numbers.reduce(function (total, num) {
    return total + num * num;
  }, 0);
};

// every checks if all items in an array passes a test(a condition
// you give it)
const hasOnlyEvenNumbers = (numbers) => {
  return numbers.every(num => num % 2 === 0);
};

// .some checks if atleast one item in an array passes a test
// returns true and if it does- otherwise it returns false
const anyGreaterThan10 = (numbers) => {
  return numbers.some(num => num > 10);
};

// Use your judgement to decide which array method to use!
// for this were gonna use .map because it will transform every 
// element in an array into something new, without changing the original array
const roundAll = (numbers) => {
  return numbers.map(num => Math.round(num));
};
// here were using .filter because it goes through each item
// and only keepsthe one that passes a test.
const onlyStrings = (values) => {
  return values.filter(value => typeof value === "string")
};

const stringsToLength = (strings) => {
  return strings.map(str => str.length);
};
// we r gonna use .reduce() because we need to combine all
//values into one total
const totalGreaterThanGiven = (numbers, givenNumber) => {
  const total = numbers.reduce((sum, num) => sum + num, 0);
  return total > givenNumber;
};

const numberOfLongWords = (words) => {
  const longWords = words.filter(word => word.length > 4);
  return longWords.length;
};

const numberOfCharacters = (str) => {
  const counts = {};

  for (let char of str) {
    if (counts[char]) {
      counts[char]++;
    } else {
      counts[char] = 1;
    }
  }
  return counts;
};

const removeJerkFromCompany = (people) => {
  const i = people.findIndex(p => p.personality === "jerk");
  if (i !== -1) people.splice(i, 1);
};

const chosenCoordinates = (coordinates, target) => {
  return coordinates.find(pair => pair[0] + pair[1] === target);
}

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort()
}

const sortNumbers = (nums, isDescending = false) => {
  return [...nums].sort((a, b) => {
    return isDescending ? b - a : a - b;
  });
}

const sortNumbersBetter = (nums, isDescending = false) => {
  return [...nums].sort((a, b) => {
    return isDescending ? b - a : a - b;
  });
};


const sortUsersByOrder = (users) => {
  return [...users].sort((a, b) => a.order - b.order);
};

const sortUsersByName = (users) =>
  users.slice().sort((a, b) => a.name.localeCompare(b.name));

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
