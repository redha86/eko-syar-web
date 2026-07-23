import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class LeaderboardService{

    constructor(
        private readonly prisma:PrismaService
    ){}

    async findAll(){

        const totalModules = await this.prisma.module.count({
            where:{
                deletedAt:null,
                status:"PUBLISHED"
            }
        });

        const students = await this.prisma.user.findMany({

            where:{
                role:"STUDENT",
                deletedAt:null,
                status:"ACTIVE"
            },

            include:{
                studentProfile:{
                    include:{
                        package:true,
                        certificates:true
                    }
                }
            }

        });

        const leaderboard = students.map(student=>{

            const progress =
                student.studentProfile?.progress ?? 0;

            const completedModules =
                totalModules===0
                ?0
                :Math.round(progress/100*totalModules);

            return{

                id:student.id,

                name:student.name,

                email:student.email,

                packageName:
                    student.studentProfile?.package?.name ??
                    "Gratis",

                progress,

                completedModules,

                totalModules,

                certificates:
                    student.studentProfile?.certificates.length ?? 0,

                points:progress

            };

        });

        leaderboard.sort((a,b)=>{

            if(b.points!==a.points){

                return b.points-a.points;

            }

            return a.name.localeCompare(b.name);

        });

        const items = leaderboard.map((student,index)=>({

            rank:index+1,

            ...student

        }));

        return{

            success:true,

            items

        };

    }

}