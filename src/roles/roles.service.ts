import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}
  async create(createRoleDto: CreateRoleDto) {
    const { roleName } = createRoleDto;
    // Cari Dulu apakah role Sudah Ada
    const isExists = await this.prisma.role.findUnique({
      where: { roleName: roleName },
    });

    if (isExists) {
      throw new ConflictException(
        `Role with name '${roleName}' already exists.`,
      );
    }

    const createRole = await this.prisma.role.create({
      data: {
        roleName: roleName,
      },
    });

    return createRole
  }

  async findAll() {
    return await this.prisma.role.findMany()
  }

 async findOne(id: number) {
    return await this.prisma.role.findFirst({
      where:{ id: id}
    });
  }

 async update(id: number, updateRoleDto: UpdateRoleDto) {
    const existingRole = await this.findOne(id)
     if (!existingRole) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return await this.prisma.role.update({
      where: {id},
      data: updateRoleDto
    })
  }

  async remove(id: number) {
    return await this.prisma.role.delete({
      where: {id}
    });
  }
}
