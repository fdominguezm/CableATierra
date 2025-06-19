package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.services.interfaces.MercadoPagoService;
import com.mercadopago.MercadoPagoConfig;
import com.mercadopago.client.preference.PreferenceBackUrlsRequest;
import com.mercadopago.client.preference.PreferenceClient;
import com.mercadopago.client.preference.PreferenceItemRequest;
import com.mercadopago.client.preference.PreferenceRequest;
import com.mercadopago.exceptions.MPApiException;
import com.mercadopago.exceptions.MPException;
import com.mercadopago.resources.preference.Preference;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
public class MercadoPagoServiceImpl implements MercadoPagoService {
    public String getMercadoPagoSandbox(String paymentId, String currency, BigDecimal amount) throws MPException, MPApiException {
        MercadoPagoConfig.setAccessToken("APP_USR-4218205577194798-051916-ac104a15848d8b08c09517d637159485-2441458565");

        PreferenceItemRequest itemRequest = PreferenceItemRequest
                .builder()
                .id(paymentId)
                .title("Collaboration")
                .description("Mercado Pago Collaboration")
                .categoryId("Collaboration")
                .quantity(1)
                .currencyId(currency)
                .unitPrice(amount)
                .build();

        PreferenceBackUrlsRequest backUrls =
                PreferenceBackUrlsRequest.builder()
                        .success("https://www.seu-site/success")
                        .pending("https://www.seu-site/pending")
                        .failure("https://www.seu-site/failure")
                        .build();


        List<PreferenceItemRequest> items = new ArrayList<>();

        items.add(itemRequest);

        PreferenceRequest preferenceRequest = PreferenceRequest.builder()
                .items(items).backUrls(backUrls).build();

        PreferenceClient client = new PreferenceClient();

        Preference preference = client.create(preferenceRequest);

        return preference.getSandboxInitPoint();
    }
}
