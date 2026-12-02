import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { QrCodeDto } from './dto/qr-code.dto';
import { PagamentoService } from './pagamento.service';

@Controller('pagamento')
export class PagamentoController {
  constructor(private readonly pagamentoService: PagamentoService) {}

  @Get('qrcode')
  @ApiOkResponse({
    type: QrCodeDto,
  })
  async generate() {
    return await this.pagamentoService.generateQRCode();
  }
}
