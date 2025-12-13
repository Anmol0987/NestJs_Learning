import {  BadRequestException, Injectable, RequestTimeoutException, UnauthorizedException } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "../user.entity";
import { InjectRepository } from "@nestjs/typeorm";


@Injectable()
export class FindOneUserByEmailProvider{
    constructor(
        @InjectRepository(User)
        private readonly userRepository:Repository<User>
    ){}


    public async findOneUserByEmail(email:string){

        let user: User| undefined=undefined;

        try{
            user = await this.userRepository.findOneBy({email})
        }
        catch(error){
            throw new RequestTimeoutException(error)
        }

        if(!user)
            throw new UnauthorizedException('No user with this email')

        return user;
    }
}