export interface User {
id: number;
name: string;
email: string;
avatar?: string;
}
export interface UpdateUserForm {
name: string;
email: string;
password: string;
}