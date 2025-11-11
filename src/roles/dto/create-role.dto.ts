import { IsNotEmpty, IsString } from "class-validator";

export class CreateRoleDto {
    @IsString({message: "Role Name Must Be String"})
    @IsNotEmpty({message: "Role Name Is Required!"})
    roleName: string
}


