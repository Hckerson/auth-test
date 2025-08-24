import { LoginDto } from "./loginDto";
import { PartialType } from "@nestjs/mapped-types";

export class SignUpDto extends PartialType(LoginDto) {
  // Add any additional properties specific to sign-up here
  
} 