import { Injectable } from '@nestjs/common';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Seguro } from './entities/seguro.entity';
import { Logger } from '@nestjs/common';
import { handleError } from 'src/utils/handleError';
import { Beneficio } from 'src/beneficios/entities/beneficio.entity';
import { Cobertura } from 'src/cobertura/entities/cobertura.entity';
import { TipoSeguro } from 'src/tipo-seguro/entities/tipo-seguro.entity';

@Injectable()
export class SeguroService {
  private readonly logger = new Logger(SeguroService.name);
  constructor(
    @InjectRepository(Seguro)
    private readonly SeguroServiceRepository: Repository<Seguro>,
    @InjectRepository(Beneficio)
    private readonly BeneficioRepository: Repository<Beneficio>,
    @InjectRepository(Cobertura)
    private readonly CoberturaRepository: Repository<Cobertura>,
    @InjectRepository(TipoSeguro)
    private readonly TipoSeguroRepository: Repository<TipoSeguro>,
  ) {}

  async crearSeguro(createSeguroDto: CreateSeguroDto) {
    try {
      const {
        tipoSeguro,
        coberturas,
        beneficios,
        valoraPagar,
        valorCobertura,
        duracion,
        ...rest
      } = createSeguroDto;
      // Buscar la entidad TipoSeguro
      const tipoSeguroEntity = await this.TipoSeguroRepository.findOne({
        where: { id: tipoSeguro },
      });

      // Buscar las coberturas por sus UUIDs
      const coberturasEntities = await this.CoberturaRepository.find({
        where: { id: In(coberturas) },
      });

      // Buscar los beneficios por sus UUIDs
      const beneficiosEntities = await this.BeneficioRepository.find({
        where: { id: In(beneficios) },
      });

      // Validar que tipoSeguroEntity no sea null
      if (!tipoSeguroEntity) {
        throw new Error('TipoSeguro no encontrado');
      }

      // Crear el seguro con las relaciones
      const seguro = this.SeguroServiceRepository.create({
        ...rest,
        valoraPagar,
        valorCobertura: valorCobertura,
        duracion,
        tipoSeguro: tipoSeguroEntity,
        coberturas: coberturasEntities,
        beneficios: beneficiosEntities,
      });

      return await this.SeguroServiceRepository.save(seguro);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerSeguro() {
    try {
      const seguros = await this.SeguroServiceRepository.find({
        relations: ['tipoSeguro', 'coberturas', 'beneficios', 'clientesSeguro'],
      });

      if (!seguros) {
        throw new Error('No se encontraron seguros');
      }

      return seguros;
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async encontrarSeguroPorId(id: string) {
    try {
      const seguro = await this.SeguroServiceRepository.findOne({
        where: { id },
        relations: ['tipoSeguro', 'coberturas', 'beneficios', 'clientesSeguro'],
      });
      if (!seguro) {
        throw new Error(`Seguro con ID ${id} no encontrado`);
      }
      return seguro;
    } catch (error) {
      handleError(error, this.logger);
    }
  }

async actualizarSeguro(id: string, updateSeguroDto: UpdateSeguroDto) {
  try {
    // Buscar el seguro con sus relaciones, incluyendo clientes
    const seguro = await this.SeguroServiceRepository.findOne({
      where: { id },
      relations: ['tipoSeguro', 'coberturas', 'beneficios', 'clientesSeguro', 'clientesSeguro.cliente'],
    });

    if (!seguro) {
      throw new Error('Seguro no encontrado');
    }

    // Verificar si hay clientes asociados a este seguro
    if (seguro.clientesSeguro && seguro.clientesSeguro.length > 0) {
      throw new Error('No se puede actualizar el seguro porque tiene clientes asociados');
    }

    // Actualizar datos básicos
    const { coberturas, beneficios, valoraPagar, valorCobertura, ...rest } = updateSeguroDto;
    Object.assign(seguro, rest);

    // Actualizar coberturas si se proporcionan
    if (coberturas) {
      const coberturasAc = await this.CoberturaRepository.find({
        where: { id: In(coberturas) },
      });
      seguro.coberturas = coberturasAc;
    }

    // Actualizar beneficios si se proporcionan
    if (beneficios) {
      const beneficiosAc = await this.BeneficioRepository.find({
        where: { id: In(beneficios) },
      });
      seguro.beneficios = beneficiosAc;
    }

    if(valoraPagar !== undefined){
      seguro.valoraPagar = valoraPagar;
    }

    if(valorCobertura !== undefined){
      seguro.valorCobertura = valorCobertura;
    }

    return await this.SeguroServiceRepository.save(seguro);
  } catch (error) {
    handleError(error, this.logger);
    throw error; // Re-lanzar el error para que el controlador lo maneje
  }
}

  async eliminarSeguro(id: string) {
    try {
      const seguro = await this.SeguroServiceRepository.findOne({
        where: { id },
        relations: ['tipoSeguro', 'coberturas', 'beneficios', 'clientesSeguro'],
      });

      if (!seguro) {
        throw Error('seguro no encontrado');
      }

      //verificar que no haya contratos con este seguro
      if (seguro.clientesSeguro.length > 0) {
        throw Error('no se puede eliminar un seguro con contratos asociados');
      }

      //limpiar las relaciones
      seguro.clientesSeguro = [];
      seguro.coberturas = [];
      seguro.beneficios = [];

      await this.SeguroServiceRepository.save(seguro);
      await this.SeguroServiceRepository.remove(seguro);

      return {
        message: 'seguro eliminado correctamente',
        id: id,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }
}
