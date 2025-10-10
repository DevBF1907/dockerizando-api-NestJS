import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }

  // Exemplo de uso do Prisma
  async getUsers() {
    return this.prisma.user.findMany();
  }

  async createUser(data: { email: string; name?: string }) {
    return this.prisma.user.create({
      data,
    });
  }
}
