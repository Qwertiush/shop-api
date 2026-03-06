import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { ProductParameter } from "./productParameter.entity";
import { ProductType } from "./productType.entity";

@Entity('product_type_parameters')
export class ProductTypeParameter {

  @PrimaryColumn()
  product_type_id: number;

  @PrimaryColumn()
  product_parameter_id: number;

  @ManyToOne(() => ProductType, (type) => type.typeParameters)
  @JoinColumn({ name: 'product_type_id' })
  productType: ProductType;

  @ManyToOne(() => ProductParameter, (param) => param.typeParameters)
  @JoinColumn({ name: 'product_parameter_id' })
  parameter: ProductParameter;
}
