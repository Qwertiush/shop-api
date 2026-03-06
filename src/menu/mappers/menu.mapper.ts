import { title } from "process";
import { Menu } from "../menu.entity";
import { MenuDto } from "../dto/menu.dto";
import { ProductMapper } from "src/products/mappers/product.mapper";

export class MenuMapper{
    static toDto(menu: Menu): MenuDto{
        return{
            id: menu.id,
            title: menu.title,
            dropdownElements: (menu.dropdownElements ?? []).map((type)=>{
                return ProductMapper.toProductTypeDto(type);
            })
        }
    }
}