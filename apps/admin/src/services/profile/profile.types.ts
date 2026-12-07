export interface ChangePasswordInput {
  email: string;
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfileNameInput {
  userId: string;
  name: string;
}
