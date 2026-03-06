import { ProductTypeDTO } from "src/products/dto/product-type.dto";


export class MenuDto{
    id: number;
    title: string;

    dropdownElements: ProductTypeDTO[];
}