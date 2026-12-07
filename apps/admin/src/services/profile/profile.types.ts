export interface ChangeEmailInput {
  currentEmail: string;
  currentPassword: string;
  newEmail: string;
}

export interface ChangePasswordInput {
  email: string;
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfileNameInput {
  userId: string;
  name: string;
}
