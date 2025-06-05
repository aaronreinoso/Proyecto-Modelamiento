import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

export function handleError(error: any, logger: any): string {
  console.log('🚀 ~ handleError ~ error:', error);
  // Aquí puedes personalizar el manejo de errores según tus necesidades
  if (error.code === '23505') {
    throw new BadRequestException(error.detail);
  }
  if (error.code === '23503') {
    throw new BadRequestException(error.detail);
  }

  logger.error(error?.message || error);
  throw new InternalServerErrorException(
    error?.message || 'Error inesperado. Revisa los logs.',
  );
}
