import { PartialType } from '@nestjs/mapped-types';
import { CreateReembolzoDto } from './create-reembolzo.dto';

export class UpdateReembolzoDto extends PartialType(CreateReembolzoDto) {}
