import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductSpecifications } from "./productSpecification.entity";
import { ProductParameterValues } from "./productParametersValues";
import { ProductType } from "./productType.entity";
import { ProductTypeParameter } from "./ProductTypeParameter.entity";

@Entity('product_parameters')
export class ProductParameter {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable: true})
  key: string;

  @Column({nullable: true})
  title: string;

  @Column({nullable: true})
  type: string;

  @OneToOne(() => ProductSpecifications, (spec) => spec.parameter)
  specification: ProductSpecifications;

  @OneToMany(() => ProductParameterValues, (value) => value.parameter)
  values: ProductParameterValues[];

  @OneToMany(
    () => ProductTypeParameter,
    (tp) => tp.parameter
  )
  typeParameters: ProductTypeParameter[];

}