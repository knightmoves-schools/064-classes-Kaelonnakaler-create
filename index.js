class Person{
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName= lastName;

  }
}
const guests = [
  new Person("Bob", "Jones"),
  new Person("John", "Smith"),
  new Person("Tom", "Banks"),
  ];

console.log(guests);
