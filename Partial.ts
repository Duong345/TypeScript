interface User {
  name: string;
  age: number;
  email: string;
}
function updateUser(user: Partial<User>) {}

const update = updateUser({ name: "An" });
