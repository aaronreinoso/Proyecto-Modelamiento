import { Injectable, Logger } from '@nestjs/common';
import { CreateClienteSeguroDto } from './dto/create-cliente-seguro.dto';
import { UpdateClienteSeguroDto } from './dto/update-cliente-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ClienteSeguro } from './entities/cliente-seguro.entity';
import { Repository } from 'typeorm';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class ClienteSegurosService {
  
  private readonly logger = new Logger(ClienteSegurosService.name);

  constructor(
    @InjectRepository(ClienteSeguro)
    private readonly clienteSeguroRepository: Repository<ClienteSeguro>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
    @InjectRepository(Seguro)
    private readonly seguroRepository: Repository<Seguro>,
){}
  
  async asignarSeguroACliente(createClienteSeguroDto: CreateClienteSeguroDto) {
    try{
      // busqueda de cliente y seguro 
      const {idCliente, idSeguro} = createClienteSeguroDto;
      const cliente = await this.clienteRepository.findOne({
        where: { id: idCliente },
      })
      if (!cliente) {
        throw new Error('Cliente no encontrado');
      }

      const seguro = await this.seguroRepository.findOne({
        where: { id: idSeguro },
      })
      if(!seguro){
        throw new Error('seguro no Encontrado')
      }

      // crear clienteSeguro
      const clienteSeguro =this.clienteSeguroRepository.create({
        cliente,
        seguro,
        beneficiarios: createClienteSeguroDto.beneficiarios,
        preexistenciaMedica: createClienteSeguroDto.preexistenciaMedica,
        pago: createClienteSeguroDto.pago,
        fechaFinContrato: createClienteSeguroDto.fechaFinContrato,
        fechaInicioContrato: createClienteSeguroDto.fechaInicioContrato,
        fechaProximoPago: createClienteSeguroDto.fechaProximoPago,
      });

      // guardar clienteSeguro
      
    return this.clienteSeguroRepository.save(clienteSeguro);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  findAll() {
    return `This action returns all clienteSeguros`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clienteSeguro`;
  }

  update(id: number, updateClienteSeguroDto: UpdateClienteSeguroDto) {
    return `This action updates a #${id} clienteSeguro`;
  }

async remove(id: string) {
    try{
      const clienteSeguro = await this.clienteSeguroRepository.findOne({
        where: {id}
      });
    
    if (!clienteSeguro) {
      throw new Error(`ClienteSeguro con ID ${id} no encontrado`);
    }
    await this.clienteSeguroRepository.remove(clienteSeguro);
    return {
      message: `Cliente con ID ${id} eliminado exitosamente`
    };
    }catch(error){
      handleError(error, this.logger);
    }
  }
}
