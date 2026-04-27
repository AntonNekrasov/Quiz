import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class CandidateService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    return this.prisma.candidateProfile.findUnique({ where: { userId } });
  }

  async upsertProfile(userId: string, dto: UpdateProfileDto) {
    return this.prisma.candidateProfile.upsert({
      where: { userId },
      create: { userId, ...dto },
      update: { ...dto },
    });
  }
}
