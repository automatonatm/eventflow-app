export interface IUser {
  id: string;
  email: string;
  name;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAuthUser extends Pick<IUser, 'id' | 'email'> {
  roles: string[];
}
