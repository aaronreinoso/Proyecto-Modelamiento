import { PartialType } from '@nestjs/mapped-types';
import { CreateClienteSeguroDto } from './create-cliente-seguro.dto';

export class UpdateClienteSeguroDto extends PartialType(CreateClienteSeguroDto) {}
