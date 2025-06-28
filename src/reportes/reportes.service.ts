import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { CreateReporteDto } from './dto/create-reporte.dto';
import { UpdateReporteDto } from './dto/update-reporte.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Reembolzo } from 'src/reembolzos/entities/reembolzo.entity';
import { Repository } from 'typeorm';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class ReportesService {
  private readonly logger = new Logger(ReportesService.name);

  constructor(
    @InjectRepository(Reembolzo)
    private readonly reembolzoRepository: Repository<Reembolzo>,

    @InjectRepository(ClienteSeguro)
    private readonly ClienteSeguroRepository: Repository<ClienteSeguro>,

    @InjectRepository(Seguro)
    private readonly SeguroRepository: Repository<Seguro>,
  ) { }

  // Contratos (clienteSeguro)
  async obtenerContratos(estado: string = 'todo') {
    try {
      let whereClause = {};
      if (estado === 'pagados') {
        whereClause = { pago: true };
      } else if (estado === 'impagos') {
        whereClause = { pago: false };
      }
      return await this.ClienteSeguroRepository.find({
        where: whereClause,
        relations: ['cliente', 'seguro'],
      });
    } catch (error) {
      handleError(error, this.logger);
      throw new HttpException('Error al obtener contratos', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Seguros
  async obtenerSeguros(estado: string = 'todo') {
    try {
      return await this.SeguroRepository.find(
        {
          relations: ['tipoSeguro'],
        });
    } catch (error) {
      handleError(error, this.logger);
      throw new HttpException('Error al obtener seguros', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Reembolsos
  async obtenerReembolsos(estado: string = 'todo') {
    try {
      let whereClause = {};
      if (estado === 'aprobado') {
        whereClause = { estado: 'Aprobado' };
      } else if (estado === 'rechazados') {
        whereClause = { estado: 'Rechazado' };
      } else if (estado === 'pendiente') {
        whereClause = { estado: 'Pendiente' };
      }
      return await this.reembolzoRepository.find({
        where: whereClause,
        relations: ['idClienteSeguro', 'idClienteSeguro.cliente', 'idClienteSeguro.seguro'],
      });
    } catch (error) {
      handleError(error, this.logger);
      throw new HttpException('Error al obtener reembolsos', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Reporte General
  async obtenerReporteGeneral() {
    try {
      const contratos = await this.obtenerContratos('todo');
      const seguros = await this.obtenerSeguros('todo');
      const reembolsos = await this.obtenerReembolsos('todo');
      return {
        contratos,
        seguros,
        reembolsos,
      };
    } catch (error) {
      handleError(error, this.logger);
      throw new HttpException('Error al generar el reporte general', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  create(createReporteDto: CreateReporteDto) {
    return 'This action adds a new reporte';
  }

  findAll() {
    return `This action returns all reportes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reporte`;
  }

  update(id: number, updateReporteDto: UpdateReporteDto) {
    return `This action updates a #${id} reporte`;
  }

  remove(id: number) {
    return `This action removes a #${id} reporte`;
  }
}