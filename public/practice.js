// console.log("Hy");

const obj = {
  email: "aliahmed@gmail.com",
  password: "12345",
  myMethod() {
    return this.email
  },
};

let result = obj.myMethod();
// console.log(result);
