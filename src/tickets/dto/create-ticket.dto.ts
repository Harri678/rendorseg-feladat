import { IsBoolean, IsInt, IsOptional, IsPositive, Matches, Min } from "class-validator";

export class CreateTicketDto {

  @Matches(/^[A-Z]{2}-[A-Z]{2}-[0-9]{3}$/)
  licensPlate: string;

  @IsInt()
  @IsPositive()
  speed: number

  @IsInt()
  @Min(0)
  fine: number

  @IsOptional()
  @IsBoolean()
  active?: boolean
}
