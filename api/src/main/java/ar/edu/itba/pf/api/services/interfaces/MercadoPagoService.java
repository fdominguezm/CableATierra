package ar.edu.itba.pf.api.services.interfaces;

import com.mercadopago.exceptions.MPApiException;
import com.mercadopago.exceptions.MPException;

import java.math.BigDecimal;

public interface MercadoPagoService {
    String getMercadoPagoSandbox(String paymentId, String currency, BigDecimal amount) throws MPException, MPApiException ;
}
