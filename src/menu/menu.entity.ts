import { ProductType } from "src/products/productType.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'menu'})
export class Menu{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @OneToMany(()=> ProductType, (type)=> type.menu)
    dropdownElements: ProductType[];
}