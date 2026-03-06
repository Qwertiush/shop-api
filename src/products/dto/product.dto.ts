import { ProductSpecificationDto } from "./product-specification.dto";
import { ProductTypeDTO } from "./product-type.dto";

export class ProductDto{
    id: number;
    title: string;
    price: number;
    oldPrice: number;
    currency: string;
    description: string;
    image?: string;

    productType: ProductTypeDTO;
    specifications: ProductSpecificationDto[];
}