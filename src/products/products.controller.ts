import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAll() {
    return this.productsService.findAll();
  }

  @Get('/high')
  getHighlighted() {
    return this.productsService.getHighlightedProducts();
  }

  @Get('/findwithparams')
  getAllWithParameters(
    @Query('type') type: string,
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query() query: Record<string, string | string[]>
  ){
    const {type: _, page: __, limit: ___, ...params} = query;

    return this.productsService.findAllWithParameters(type, params, Number(page), Number(limit));
  }

  @Get('/types/:key')
  getTypeByKey(@Param('key') key: string){
    return this.productsService.findTypeByKey(key);
  }

  @Get('/types/key/:key')
  getAllByTypeName(@Param('key') key: string){
    return this.productsService.findAllByTypeKey(key);
  }

  @Get('/phrase/:phrase')
  getAllByPhrase (@Param('phrase') phrase: string){
    return this.productsService.findAllByPhrase(phrase);
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @Get('/params/:id')
  getParameter(@Param('id') id: string){
    return this.productsService.findParameterById(+id);
  }

}
