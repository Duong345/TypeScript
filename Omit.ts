interface User5 {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

function getUserFromDB(): User5 {
  return {
    id: 1,
    name: "Duong",
    email: "thaiduong040404@gmail.com",
    password: "123456",
    role: "USER",
  };
}

type SafeUser = Omit<User5, "password">;

function getSafeUser(): SafeUser {
  const user = getUserFromDB();
  const { password, ...safeUser } = user;
  return safeUser;
}
