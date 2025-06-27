import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { ReembolzosService } from './reembolzos.service';
import { CreateReembolzoDto } from './dto/create-reembolzo.dto';
import { UpdateReembolzoDto } from './dto/update-reembolzo.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@Controller('reembolzos')
export class ReembolzosController {
  constructor(private readonly reembolzosService: ReembolzosService) { }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'archivos', maxCount: 10 }, // Cambia el nombre y el número según tu frontend
    ]),
  )
  solicitarReembolso(
    @Body() createReembolsoDto: CreateReembolzoDto,
    @UploadedFiles() files: { archivos?: Express.Multer.File[] },
  ) {
    // files.archivos puede ser undefined si no se envían archivos
    return this.reembolzosService.solicitarReembolso(
      createReembolsoDto,
      files.archivos ?? [],
    );
  }

  @Get()
  listarReembolsosDetallado() {
    return this.reembolzosService.listarReembolsos();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reembolzosService.reembolzoPorId(id);
  }

  @Get('/reembolsosCliente/:idClienteSeguro')
  reembolsosClienteSeguro(
    @Param('idClienteSeguro') idClienteSeguro: string,) {
    return this.reembolzosService.listarReembolsosCliente(idClienteSeguro);
  }


  @Patch('/actualizarEstado/:idReembolso')
  actualizarEstado(@Param('idReembolso') idReembolso: string, @Body() body: { estado: string }) {
    return this.reembolzosService.actualizarEstadoReembolso(idReembolso, body.estado);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateReembolzoDto: UpdateReembolzoDto,
  ) {
    return this.reembolzosService.update(+id, updateReembolzoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reembolzosService.remove(+id);
  }
}
