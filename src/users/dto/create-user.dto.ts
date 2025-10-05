import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({ required: true, example: 'usuario@empresa.com' })
    email: string;

    @ApiProperty({ required: true, example: 'Michael Jackson' })
    name: string;

    username?: string;

    @ApiProperty({ required: true, example: 'contra1234' })
    password: string;

    @ApiProperty({ required: false, example: 1, description: 'ID del tenant' })
    tenatID: number;
}
