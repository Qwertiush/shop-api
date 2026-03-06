import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { Brackets, ILike, Like, Repository } from "typeorm";
import { ProductMapper } from "./mappers/product.mapper";
import { ProductDto } from "./dto/product.dto";
import { ProductTypeDTO } from "./dto/product-type.dto";
import { ProductType } from "./productType.entity";
import { ProductParameterDto } from "./dto/product-parameter.dto";
import { ProductParameter } from "./productParameter.entity";
import { log } from "console";

@Injectable()
export class ProductsService{
    constructor(
        @InjectRepository(Product)
        private repo: Repository<Product>,

        @InjectRepository(ProductType)
        private repo_type: Repository<ProductType>,

        @InjectRepository(ProductParameter)
        private repo_params: Repository<ProductParameter>,
    ) {}

    async findAll(): Promise<ProductDto[]>{
        const products = await this.repo.find({
            relations: {
                productType: true,
                specifications: {
                    parameter: true,
                },
            },
        })

        return products.map(product => ProductMapper.toDto(product));
    }

    async findAllWithParameters(
        typeKey: string, 
        filters: Record<string, string | string[]>,
        page: number = 1,
        limit: number = 5
    ):Promise<{
        data: ProductDto[]
        total: number;
        page: number;
        lastPage: number;
    }>{

        const safePage = Math.max(page, 1);
        const safeLimit = Math.min(Math.max(limit, 1), 100);
        const skip = (safePage - 1) * safeLimit;

        console.log('FILTERS: ', filters);

        const qb = this.repo
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.productType', 'type')
            .leftJoinAndSelect('product.specifications', 'spec')
            .leftJoinAndSelect('spec.parameter', 'param');

        console.log(typeKey);
        const searchPhrase = typeKey?.trim();
        const type = await this.findTypeByKey(searchPhrase);
        console.log(type.key);
        if (type.key !== 'default') {
            qb.where('type.key = :typeKey', { typeKey: type.key });
        }
        else{
            qb.where(
                new Brackets(qb => {
                    qb.where('product.title ILIKE :phrase',{phrase: `%${searchPhrase}%`,})
                    .orWhere('type.title ILIKE :phrase', {phrase: `%${searchPhrase}%`})
                })
            )
        }

        //Filtering
        Object.entries(filters).forEach(([paramId, rawValue], index) => {

            // min / max price — special exception
            if (paramId === '6') {
                qb.andWhere('product.price >= :minPrice', {
                minPrice: Number(rawValue),
                });
                return;
            }

            if (paramId === '7') {
                qb.andWhere('product.price <= :maxPrice', {
                    maxPrice: Number(rawValue),
                });
                return;
            }

            // regular parameters
            const values = Array.isArray(rawValue)
                ? rawValue
                : [rawValue];

            qb.andWhere(
            `
            EXISTS (
                SELECT 1
                FROM product_specifications ps${index}
                WHERE ps${index}.product_id = product.id
                    AND ps${index}.parameter_id = :paramId${index}
                    AND ps${index}.value IN (:...values${index})
            )
            `,
            {
                [`paramId${index}`]: Number(paramId),
                [`values${index}`]: values,
            }
            );
        });

        qb.orderBy('product.price', 'ASC');

        qb.skip(skip).take(safeLimit);

        const [products, total] = await qb.getManyAndCount();

        return {
                data: products.map(product => ProductMapper.toDto(product)),
                total,
                page: safePage,
                lastPage: Math.ceil(total / safeLimit)
            };
    }


    async findTypeByKey(key: string): Promise<ProductTypeDTO>{
        const type = await this.repo_type.findOne({
            where: { key },
            relations:{
                typeParameters:{
                    parameter:{
                        values: true
                    }
                }
            }
        });

        if (!type) {
            return await this.findTypeById(1);
        }

        return ProductMapper.toProductTypeDto(type);
    }

    async findTypeById(id: number): Promise<ProductTypeDTO>{
        const type = await this.repo_type.findOne({
            where: {id},
            relations:{
                typeParameters:{
                    parameter:{
                        values: true
                    }
                }
            }
        });
        return ProductMapper.toProductTypeDto(type);
    }

    async findAllByType(product_type_id): Promise<ProductDto[]>{
        const products = await this.repo.find({
            where: {product_type_id},
            relations:{
                productType: true,
                specifications: {
                    parameter: true,
                }
            }
        })

         return products.map(product => ProductMapper.toDto(product));
    }

    async findAllByTypeKey(key: string): Promise<ProductDto[]> {
        const type = await this.repo_type.findOne({
            where: { key },
        });

        if (!type) return this.findAllByPhrase(key);

        const products = await this.repo.find({
            where: {
            productType: { id: type.id },
            },
            relations: {
                productType: true,
                specifications: {
                    parameter: true,
                },
            },
            order: {
                price: 'ASC'
            }
        });

        return products.map(product => ProductMapper.toDto(product));
    }

    async findAllByPhrase(phrase: string): Promise<ProductDto[]>{
        const products = await this.repo.find({
            where:{
                title: ILike(`%${phrase}%`),
            },
            relations:{
                productType: true,
                specifications:{
                    parameter: true
                }
            }
        })

        return products.map(product => ProductMapper.toDto(product));
    }


    async findOne(id: number): Promise<ProductDto | null>{
        const product = await this.repo.findOne({
            where: {id},
            relations:  ['specifications', 'specifications.parameter', 'productType'],
        });

        return product ? ProductMapper.toDto(product) : null;
    }

    async findParameterById(id: number): Promise<ProductParameterDto | null>{
        const param = await this.repo_params.findOne({
            where: {id},
            relations:{
                values: true
            }
        })

        return param ? ProductMapper.toProductParameterDto(param) : null;
    }

    async getHighlightedProducts(){
        const p1 = await this.findOne(Number(13));
        const p2 = await this.findOne(Number(12));
        const p3 = await this.findOne(Number(15));

        if (!p1 || !p2 || !p3) {
            throw new Error("Highlighted product not found");
        }

        return [p1,p2,p3];
    }
}