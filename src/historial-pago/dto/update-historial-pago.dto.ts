import { PartialType } from '@nestjs/mapped-types';
import { CreateHistorialPagoDto } from './create-historial-pago.dto';

export class UpdateHistorialPagoDto extends PartialType(CreateHistorialPagoDto) {}
