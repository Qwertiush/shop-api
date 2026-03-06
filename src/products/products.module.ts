import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";
import { ProductType } from "./productType.entity";
import { ProductSpecifications } from "./productSpecification.entity";
import { ProductParameter } from "./productParameter.entity";
import { ProductParameterValues } from "./productParametersValues";
import { ProductTypeParameter } from "./ProductTypeParameter.entity";


@Module({
    imports: [TypeOrmModule.forFeature([Product, ProductType, ProductSpecifications, ProductParameter, ProductParameterValues, ProductTypeParameter])],
    controllers: [ProductsController],
    providers: [ProductsService],
})
export class ProductModule {}