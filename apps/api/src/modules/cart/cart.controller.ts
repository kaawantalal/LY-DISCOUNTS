import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getCart(@Request() req) {
    return this.cartService.getCart(req.user.id);
  }

  @Post('items')
  @UseGuards(JwtAuthGuard)
  async addToCart(@Body() addToCartDto: AddToCartDto, @Request() req) {
    return this.cartService.addToCart(
      req.user.id,
      addToCartDto.offerId,
      addToCartDto.variantId,
      addToCartDto.quantity,
    );
  }

  @Put('items/:itemId')
  @UseGuards(JwtAuthGuard)
  async updateCartItem(
    @Param('itemId') itemId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
    @Request() req,
  ) {
    return this.cartService.updateCartItem(req.user.id, itemId, updateCartItemDto.quantity);
  }

  @Delete('items/:itemId')
  @UseGuards(JwtAuthGuard)
  async removeFromCart(@Param('itemId') itemId: string, @Request() req) {
    return this.cartService.removeFromCart(req.user.id, itemId);
  }

  @Delete()
  @UseGuards(JwtAuthGuard)
  async clearCart(@Request() req) {
    return this.cartService.clearCart(req.user.id);
  }
}




