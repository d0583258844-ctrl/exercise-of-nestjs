import { IsNotEmpty, IsString } from "class-validator";
import { enumtask } from "src/enum/objectenum";

export class CreateTaskDto {
    
    @IsNotEmpty()
    @IsString()
    title: string

    @IsString()
    description: string

    status: enumtask

}
