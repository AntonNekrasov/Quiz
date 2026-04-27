import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CandidateService } from './candidate.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@UseGuards(JwtAuthGuard)
@Controller('candidate')
export class CandidateController {
  constructor(private candidate: CandidateService) {}

  @Get('profile')
  getProfile(@Request() req) {
    return this.candidate.getProfile(req.user.id);
  }

  @Put('profile')
  updateProfile(@Request() req, @Body() dto: UpdateProfileDto) {
    return this.candidate.upsertProfile(req.user.id, dto);
  }
}
