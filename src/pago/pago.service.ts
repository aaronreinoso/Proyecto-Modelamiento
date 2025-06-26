import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';
import { Pago } from './entities/pago.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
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
  ) { }

  async realizarPago(createPagoDto: CreatePagoDto) {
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
        relations: ['seguro'],  //recuperar el seguro para acceder a la fechaFinContrato y frecuencia
      });
      if (!clienteSeguro) {
        throw new Error('ClienteSeguro no encontrado (no tiene contrato)');
      }

      // Cambiar la fecha proximoPago dependiendo del tipoPago
      if (clienteSeguro.seguro && clienteSeguro.seguro.tipoPago) {
        // Asegúrate de tener un campo proximoPago en el modelo clienteSeguro
        let proximoPago = clienteSeguro.fechaProximoPago ? new Date(clienteSeguro.fechaProximoPago) : new Date(fecha);
        switch (clienteSeguro.seguro.tipoPago) {
          case 'Anual':
            proximoPago.setFullYear(proximoPago.getFullYear() + 1);
            break;
          case 'Mensual':
            proximoPago.setMonth(proximoPago.getMonth() + 1);
            break;
          case 'Trimestral':
            proximoPago.setMonth(proximoPago.getMonth() + 3);
            break;
          default:
            // Si hay otro tipo, podrías lanzar un error o manejarlo aquí
            throw new Error(`Tipo de pago desconocido: ${clienteSeguro.seguro.tipoPago}`);
        }
        const fechaFinContrato = new Date(clienteSeguro.fechaFinContrato);
        if (proximoPago.getDate() <= fechaFinContrato.getDate()) {
          clienteSeguro.fechaProximoPago = proximoPago;
        } else {
          // Si el siguiente pago sería después de la fecha de fin de contrato, no actualizar (puedes poner null)
          clienteSeguro.fechaProximoPago = clienteSeguro.fechaProximoPago;
        }
      }

      clienteSeguro.pago = true;

      // Guardar los cambios en la base de datos
      await this.clienteSeguroRepository.save(clienteSeguro);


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