import { PartialType } from '@nestjs/mapped-types';
import { CreateArchivosSeguroDto } from './create-archivos-seguro.dto';

export class UpdateArchivosSeguroDto extends PartialType(CreateArchivosSeguroDto) {}
