import { ProductParameterDto } from "./product-parameter.dto";

export class ProductTypeDTO{
    id: number;
    key: string;
    title: string;
    parameters: ProductParameterDto[]
}