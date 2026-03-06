import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./product.entity";
import { ProductParameter } from "./productParameter.entity";

@Entity('product_specifications')
export class ProductSpecifications {

    @PrimaryColumn()
    product_id: number;

    @PrimaryColumn()
    parameter_id: number;

    @Column({nullable: true})
    value: string;

    @ManyToOne(() => Product, (product) => product.specifications)
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @OneToOne(() => ProductParameter, (param) => param.specification, {eager: true})
    @JoinColumn({name: 'parameter_id'})
    parameter: ProductParameter;
}