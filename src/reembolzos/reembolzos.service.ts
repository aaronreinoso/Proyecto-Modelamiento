import { Injectable, Logger } from '@nestjs/common';
import { CreateReembolzoDto } from './dto/create-reembolzo.dto';
import { UpdateReembolzoDto } from './dto/update-reembolzo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Reembolzo } from './entities/reembolzo.entity';
import { Repository } from 'typeorm';
import { ArchivoReembolzo } from 'src/archivo-reembolzos/entities/archivo-reembolzo.entity';
import { cloudinary } from 'src/cloudinary/cloudinary.config';
import { handleError } from 'src/utils/handleError';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';

@Injectable()
export class ReembolzosService {
  private readonly logger = new Logger(ReembolzosService.name);

  constructor(
    @InjectRepository(Reembolzo)
    private readonly reembolzoRepository: Repository<Reembolzo>,

    @InjectRepository(ArchivoReembolzo)
    private readonly archivoReembolzoRepository: Repository<ArchivoReembolzo>,

    @InjectRepository(ClienteSeguro)
    private readonly ClienteSeguroRepository: Repository<ClienteSeguro>,
  ) {}

  async solicitarReembolso(
    dto: CreateReembolzoDto,
    archivos: Express.Multer.File[],
  ) {
    try {
      // 1. Subir todos los archivos a Cloudinary en paralelo
      const resultados = await Promise.all(
        archivos.map(
          (archivo) =>
            new Promise<{ secure_url: string }>((resolve, reject) => {
              const upload = cloudinary.uploader.upload_stream(
                { resource_type: 'auto', folder: 'reembolsos' },
                (error, result) => {
                  if (error) return reject(error);
                  resolve(result as { secure_url: string });
                },
              );
              upload.end(archivo.buffer);
            }),
        ),
      );

      // 2. Crear el reembolso en la base de datos
      const clienteSeguro = await this.ClienteSeguroRepository.findOneByOrFail({
        id: dto.idClienteSeguro,
      });

      const reembolso = this.reembolzoRepository.create({
        ...dto,
        estado: 'Pendiente',
        idClienteSeguro: clienteSeguro, // Relación, no solo el UUID
      });
      await this.reembolzoRepository.save(reembolso);

      // 3. Guardar referencias de los archivos en la base de datos en paralelo, incluyendo el nombre real
      const archivosGuardados = await Promise.all(
        archivos.map((archivo, idx) => {
          const archivoReembolso = this.archivoReembolzoRepository.create({
            url: resultados[idx].secure_url,
            nombreArchivo: archivo.originalname, // Guardar el nombre real
            reembolso: reembolso,
          });
          return this.archivoReembolzoRepository.save(archivoReembolso);
        }),
      );

      // 4. Retornar la información
      return {
        ...reembolso,
        archivos: archivosGuardados,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async listarReembolsos() {
    try {
      const reembolsos = await this.reembolzoRepository.find({
        relations: [
          'idClienteSeguro',
          'idClienteSeguro.cliente',
          'idClienteSeguro.seguro',
          'archivosReembolzo',
        ],
      });

      // Mapear para obtener los datos requeridos
      return reembolsos.map((reembolso) => ({
        id: reembolso.id,
        motivo: reembolso.motivo,
        monto: reembolso.monto,
        descripcion: reembolso.descripcion,
        estado: reembolso.estado,
        archivos: reembolso.archivosReembolzo.map((archivo) => ({
          id: archivo.id,
          nombreArchivo: archivo.nombreArchivo, // Usar el nombre real guardado
          url: archivo.url,
        })),
        nombreCompletoCliente:
          reembolso.idClienteSeguro?.cliente?.nombreCompleto,
        correoCliente: reembolso.idClienteSeguro?.cliente?.usuario.correo,
        nombreSeguro: reembolso.idClienteSeguro?.seguro?.nombre,
      }));
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async reembolzoPorId(idReembolso: string) {
    try {
      const reembolso = await this.reembolzoRepository.findOne({
        where: { id: idReembolso },
        relations: [
          'idClienteSeguro',
          'idClienteSeguro.cliente',
          'idClienteSeguro.seguro',
          'archivosReembolzo',
        ],
      });

      if (!reembolso) return null;
      // Retornar el reembolso con los nombres reales de los archivos
      return {
        ...reembolso,
        archivos: reembolso.archivosReembolzo?.map((archivo) => ({
          id: archivo.id,
          nombreArchivo: archivo.nombreArchivo,
          url: archivo.url,
        })) || [],
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  update(id: number, updateReembolzoDto: UpdateReembolzoDto) {
    return `This action updates a #${id} reembolzo`;
  }

  async actualizarEstadoReembolso(idReembolso: string, estado: string) {
    try {
      const reembolso = await this.reembolzoRepository.findOne({
        where: { id: idReembolso },
      });
      if (!reembolso) throw new Error('Reembolso no encontrado');

      if (estado !== 'Aprobado' && estado !== 'Rechazado') {
        throw new Error('Estado de reembolso inválido');
      }

      reembolso.estado = estado;
      await this.reembolzoRepository.save(reembolso);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async listarReembolsosCliente(idClienteSeguro: string){
    try{
      return await this.reembolzoRepository.find({
        where: { idClienteSeguro: { id: idClienteSeguro } },
        relations: ['idClienteSeguro', 'idClienteSeguro.cliente', 'idClienteSeguro.seguro', 'archivosReembolzo'],
      })
    }catch(error){
      handleError(error, this.logger)
    }
  }

  remove(id: number) {
    return `This action removes a #${id} reembolzo`;
  }
}
