import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Repository } from 'typeorm';
import { CreateArchivosSeguroDto } from './dto/create-archivos-seguro.dto';
import { UpdateArchivosSeguroDto } from './dto/update-archivos-seguro.dto';
import { ArchivosSeguro } from './entities/archivos-seguro.entity';

@Injectable()
export class ArchivosSeguroService {
  constructor(
    @InjectRepository(ArchivosSeguro)
    private readonly archivosSeguroRepository: Repository<ArchivosSeguro>,
    @InjectRepository(ClienteSeguro)
    private readonly clienteSeguroRepository: Repository<ClienteSeguro>,
  ) {}

  async guardarInfoArchivo(createArchivosSeguroDto: CreateArchivosSeguroDto) {
    const { clienteSeguroId } = createArchivosSeguroDto;
    const clienteSeguro = await this.clienteSeguroRepository.findOne({
      where: { id: clienteSeguroId },
      relations: ['archivosSeguros'],
    });

    if (!clienteSeguro) {
      throw new Error(`ClienteSeguro con ID ${clienteSeguroId} no encontrado`);
    }

    const nuevoArchivo = this.archivosSeguroRepository.create(
      createArchivosSeguroDto,
    );
    nuevoArchivo.clienteSeguro = clienteSeguro;

    return await this.archivosSeguroRepository.save(nuevoArchivo);
  }

  findAll() {
    return `This action returns all archivosSeguro`;
  }

  findOne(id: number) {
    return `This action returns a #${id} archivosSeguro`;
  }

  update(id: number, updateArchivosSeguroDto: UpdateArchivosSeguroDto) {
    return `This action updates a #${id} archivosSeguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} archivosSeguro`;
  }
}
