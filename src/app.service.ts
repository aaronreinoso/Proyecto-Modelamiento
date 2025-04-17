import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello ajksfkasdg!';
  }

  getSuma(num1, num2): number {
    return num1 + num2;
  }
}

