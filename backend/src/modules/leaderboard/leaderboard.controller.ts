import {
  Controller,
  Get,
  UseGuards,
} from "@nestjs/common";

import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";

import { Role } from "@prisma/client";

import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../../auth/guards/roles.guard";
import { Roles } from "../../auth/decorators/roles.decorator";

import { LeaderboardService } from "./leaderboard.service";

@ApiTags("Leaderboard")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard,RolesGuard)
@Controller("leaderboard")
export class LeaderboardController{

    constructor(
        private readonly leaderboardService:LeaderboardService
    ){}

    @Get()
    @Roles(Role.ADMIN,Role.STUDENT)
    @ApiOperation({
        summary:"Get Leaderboard"
    })
    @ApiResponse({
        status:200
    })
    async findAll(){

        return this.leaderboardService.findAll();

    }

}