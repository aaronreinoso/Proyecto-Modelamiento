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
      const { tipoSeguro, coberturas, beneficios, ...rest } = createSeguroDto;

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
      return await this.SeguroServiceRepository.find({
        relations: ['tipoSeguro', 'coberturas', 'beneficios'],
      });
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} seguro`;
  }

  update(id: number, updateSeguroDto: UpdateSeguroDto) {
    return `This action updates a #${id} seguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} seguro`;
  }
}
