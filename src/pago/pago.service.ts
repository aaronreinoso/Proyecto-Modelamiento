import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';
import { Pago } from './entities/pago.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { ClienteSeguro} from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class PagoService {
  private readonly logger = new Logger(PagoService.name);

  constructor(
    @InjectRepository(Pago)
    private readonly pagoRepository: Repository<Pago>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(ClienteSeguro)
    private readonly clienteSeguroRepository: Repository<ClienteSeguro>,
  ) {}

  async crearPago(createPagoDto: CreatePagoDto) {
    try {
      const { idCliente, idClienteSeguro, fecha } = createPagoDto;

      const cliente = await this.clienteRepository.findOne({
        where: { id: idCliente },
      });
      if (!cliente) {
        throw new Error('Cliente no encontrado');
      }

      const clienteSeguro = await this.clienteSeguroRepository.findOne({
        where: { id: idClienteSeguro },
      });
      if (!clienteSeguro) {
        throw new Error('ClienteSeguro no encontrado');
      }

      const nuevoPago = this.pagoRepository.create({
        idCliente,
        idClienteSeguro,
        fecha,
      });

      return await this.pagoRepository.save(nuevoPago);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerTodos() {
    try {
      return await this.pagoRepository.find({ relations: ['cliente', 'clienteSeguro'] });
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerUno(id: number) {
   
  }

  async actualizar(id: number, updatePagoDto: UpdatePagoDto) {
    
  }

  async eliminar(id: number) {
  }
}