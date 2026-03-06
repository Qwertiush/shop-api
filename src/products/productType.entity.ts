import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Product } from './product.entity';
import { Menu } from 'src/menu/menu.entity';
import { ProductParameter } from './productParameter.entity';
import { ProductTypeParameter } from './ProductTypeParameter.entity';

@Entity('product_types')
export class ProductType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable: true})
  key: string;

  @Column({nullable: true})
  title: string;

  @Column({nullable: true})
  menu_id: number;

  @OneToMany(() => Product, (product) => product.productType)
  products: Product[];

  @ManyToOne(() => Menu, (menu) => menu.dropdownElements)
  @JoinColumn({ name: 'menu_id' })
  menu: Menu;

  @OneToMany(
    () => ProductTypeParameter,
    (tp) => tp.productType
  )
  typeParameters: ProductTypeParameter[];

}
