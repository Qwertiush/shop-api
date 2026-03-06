import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProductType } from "./productType.entity";
import { ProductSpecifications } from "./productSpecification.entity";

@Entity({ name: 'product' })
export class Product{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: true})
    title: string;

    @Column('decimal', { nullable: true })
    price?: number;

    @Column('decimal', { nullable: true })
    old_price?: number;

    @Column({nullable: true})
    currency: string;

    @Column({ nullable: true })
    description?: string;

    @Column({ nullable: true })
    image?: string;

    @Column()
    product_type_id: number;

    @ManyToOne(() => ProductType, (type) => type.products, { eager: true })
    @JoinColumn({ name: 'product_type_id' })
    productType: ProductType;

    @OneToMany(() => ProductSpecifications, (spec) => spec.product, { eager: true })
    specifications: ProductSpecifications[];
}