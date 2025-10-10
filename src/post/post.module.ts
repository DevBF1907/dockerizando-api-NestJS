import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { UserModule } from '../user/user.module'; // Importar UserModule para usar UserService

@Module({
  imports: [UserModule], // Importar UserModule para acessar UserService
  controllers: [PostController],
  providers: [PostService],
  exports: [PostService], // Exportar o serviço para uso em outros módulos
})
export class PostModule {}
