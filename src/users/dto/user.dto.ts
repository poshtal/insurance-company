// dto для отправки клиенту
import { Role } from '../enums/role.enum';

export class UsersDto {
  id: number;
  name: string;
  role: Role;
}