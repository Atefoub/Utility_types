type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

// Sans id, sans dates — name, email et password obligatoires
type CreateUser = Omit<User, "id" | "createdAt" | "updatedAt">;

// id obligatoire, le reste optionnel
type UpdateUser =
  Pick<User, "id">
  & Partial<Omit<User, "id">>;

// id immuable, dates obligatoires, sans password, reste optionnel
type UserDTO =
  Readonly<Pick<User, "id">>
  & Pick<User, "createdAt" | "updatedAt">
  & Partial<Pick<User, "name" | "email">>;