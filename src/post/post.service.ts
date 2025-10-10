import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto) {
    // Verificar se o autor existe
    const author = await this.prisma.user.findUnique({
      where: { id: createPostDto.authorId },
    });

    if (!author) {
      throw new NotFoundException(`Author with ID ${createPostDto.authorId} not found`);
    }

    return this.prisma.post.create({
      data: createPostDto,
      include: {
        author: true,
      },
    });
  }

  async findAll(published?: boolean) {
    const where = published !== undefined ? { published } : {};
    
    return this.prisma.post.findMany({
      where,
      include: {
        author: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: true,
      },
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
    const post = await this.prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    // Se estiver atualizando o authorId, verificar se o autor existe
    if (updatePostDto.authorId) {
      const author = await this.prisma.user.findUnique({
        where: { id: updatePostDto.authorId },
      });

      if (!author) {
        throw new NotFoundException(`Author with ID ${updatePostDto.authorId} not found`);
      }
    }

    return this.prisma.post.update({
      where: { id },
      data: updatePostDto,
      include: {
        author: true,
      },
    });
  }

  async remove(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return this.prisma.post.delete({
      where: { id },
    });
  }
}
