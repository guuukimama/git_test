const obj = {
  name: "unti",
  age: 20,
};

const add = (...p) => {
  const [name, age] = p;
  console.log(`${name}は${age}歳です`);
};
add(obj?.name, obj?.age);
