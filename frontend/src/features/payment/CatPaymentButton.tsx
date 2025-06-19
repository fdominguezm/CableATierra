import { initMercadoPago, Wallet } from '@mercadopago/sdk-react'
import { Button } from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react';
import { useApi } from 'src/services/useApi';

initMercadoPago('APP_USR-9860a445-d463-4ddd-b44f-a0453e4e47d6');

export default function CatPaymentButton() {

    const api = useApi();

    const createPreference = async () => {
        try {
            const response = await api.get("/payments/preference");
            const {id} = response.data;

            return id;
        }catch(error){
            console.log(error)
        }
    }

    const [id, setId] = useState(null);

    const handleBuy = async () => {
        const id = await createPreference();
        if (id) {
            setId(id);
        }
    }

    return (
        <div>
            <Button
                onClick={handleBuy}
            >
                Pagar
            </Button>
            {
                id && 
                <Wallet 
                    initialization={{ preferenceId: id}}
                />
            }
        </div>
    )
}


