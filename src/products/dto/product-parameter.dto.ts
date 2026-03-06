export class ProductParameterDto{
    id: number;
    name: string;
    type: 'dropdown' | 'input' | 'checkbox';
    values: ProductParameterValueDto[];
}

export class ProductParameterValueDto{
    id: number;
    value: string;
}