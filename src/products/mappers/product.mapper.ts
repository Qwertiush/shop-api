import { ProductParameterDto, ProductParameterValueDto } from "../dto/product-parameter.dto";
import { ProductSpecificationDto } from "../dto/product-specification.dto";
import { ProductTypeDTO } from "../dto/product-type.dto";
import { ProductDto } from "../dto/product.dto";
import { Product } from "../product.entity";

export class ProductMapper{
    static toDto(product: Product): ProductDto{
        return{
            id: product.id,
            title: product.title,
            price: product.price ? Number(product.price) : 0,
            oldPrice: product.old_price ? Number(product.old_price) : -1,
            currency: product.currency,
            description: product.description ? String(product.description) : "",
            image: product.image,

            productType: this.toProductTypeDto(product.productType),

            specifications: product.specifications.map((spec)=>{
                return this.toProductSpecificationDto(spec);
            }) ?? [],
        };
    }

    public static toProductTypeDto(type: any): ProductTypeDTO{
        return{
            id: type.id,
            key: type.key,
            title: type.title,
            parameters: (type.typeParameters ?? []).map(tp =>
                this.toProductParameterDto(tp.parameter),
            ),
        };
    }

    private static toProductSpecificationDto(spec: any): ProductSpecificationDto{
        return{
            id: spec.parameter.id,
            title: spec.parameter.title,
            value: spec.value
        };
    }

    public static toProductParameterDto(param: any): ProductParameterDto{
        return{
            id: param.id,
            name: param.title,
            type: param.type,
            values: param.values.map((val)=>{
                return this.toProductParameterValueDto(val);
            })
        };
    }

    private static toProductParameterValueDto(val: any): ProductParameterValueDto{
        return{
            id: val.id,
            value: val.value
        }
    }
}