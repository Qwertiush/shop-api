import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Menu } from "./menu.entity";
import { Repository } from "typeorm";
import { MenuDto } from "./dto/menu.dto";
import { MenuMapper } from "./mappers/menu.mapper";

@Injectable()
export class MenuService{
    constructor(
        @InjectRepository(Menu)
        private repo: Repository<Menu>,
    ){}

    async findAll(): Promise<MenuDto[]>{
        const menus = await this.repo.find({
            relations:{
                dropdownElements: {
                    typeParameters: {
                        parameter: {
                            values: true
                        }
                    }
                }
            }
        });

        return menus.map(menu=> MenuMapper.toDto(menu));
    }
}