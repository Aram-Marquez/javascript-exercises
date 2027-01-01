const findTheOldest = function (people) {
  const currentYear = new Date().getFullYear();
  const getAge = (p) => (p.yearOfDeath ?? currentYear) - p.yearOfBirth;

  return people.reduce((oldestSoFar , person) =>
    getAge(person) > getAge(oldestSoFar ) ? person : oldestSoFar ,
  );
};

// Do not edit below this line
module.exports = findTheOldest;
