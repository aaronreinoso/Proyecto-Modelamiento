import { PartialType } from '@nestjs/mapped-types';
import { CreateArchivoReembolzoDto } from './create-archivo-reembolzo.dto';

export class UpdateArchivoReembolzoDto extends PartialType(CreateArchivoReembolzoDto) {}
