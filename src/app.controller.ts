import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('/suma')
  sumar(@Body() body: { num1: number; num2: number }): number {
    return this.appService.getSuma(body.num1, body.num2);  
  }

  @Get()
  getHello2(): string {
    return'asfasdf'
  }

  @Get()
  getHello3(): string {
    return 'ahd'
  }

  @Get()
  getHello4(): string {
    return 'asdhjdfhjsdfhjsdfhjsdfhjsdfhjsdfhjsdfhjsdfhjsdfhjsdfhjsdfhj';
  }
}
