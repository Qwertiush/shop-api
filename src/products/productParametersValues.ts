import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductParameter } from "./productParameter.entity";

@Entity({name: 'product_parameter_values'})
export class ProductParameterValues{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    parameter_id: number;

    @Column({nullable: true})
    value: string;

    @ManyToOne(()=> ProductParameter, (product) => product.values)
    @JoinColumn({name: 'parameter_id'})
    parameter: ProductParameter;
}