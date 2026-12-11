import QrScanner from "qr-scanner";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Button } from "../../Components/Button.jsx";
import { Input } from "../../Components/Form/Input.jsx";
import * as masks from "../../functions/form/masks";
import { validate } from "../../functions/form/validation";
import api from "../../services/api.js";
import Container from "../Container.jsx";

export const CupomForm = () => {
  const navigate = useNavigate();
  const [chaveAcesso, setChaveAcesso] = useState("");
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";

  const preencherPincodeDemo = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let randomSuffix = "";
    for (let i = 0; i < 11; i++) {
      randomSuffix += letters[Math.floor(Math.random() * letters.length)];
    }
    setChaveAcesso(masks["pincode"](`SUPERA${randomSuffix}`));
  };

  const loadQR = async () => {
    Swal.fire({
      html: '<video width="100%" height="400px" id="videoElem"></video>',
      showCancelButton: true,
      cancelButtonColor: "primary",
      showConfirmButton: false,
      cancelButtonText: "Digitar Manualmente",
    })
      .then(() => {
        qrScanner.stop();
        Swal.close();
      })
      .then(() => {
        document.getElementById("chaveAcesso").focus();
      });

    const qrScanner = new QrScanner(
      videoElem,
      ({ data }) => {
        const codigo = data.split("|")[0].replace(/\D/g, "");
        setChaveAcesso(
          codigo.replace(
            /^(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4}).*/,
            "$1 $2 $3 $4 $5 $6 $7 $8 $9 $10 $11"
          )
        );
        Swal.close();
        qrScanner.stop();
      },
      { highlightScanRegion: true }
    );

    qrScanner.start();
  };

  async function submitEvent(e) {
    e.preventDefault();
    const validacao = await validate("pincode", chaveAcesso);

    if (validacao !== true) {
      document.getElementById("pincode").focus();
      return;
    }

    await handleSubmit();
  }

  async function handleSubmit() {
    const formData = chaveAcesso.replaceAll(" ", "");

    const loading = Swal.fire({


      background: 'rgba(255,255,255,0.9)',
      color: '#fff',
      html: `<div> <h3 class="text-secondary-500 text-3xl font-black"> Aguarde...</h3> <p> </p>  <div>`,
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading()
      }
    })

    try {
      await api.post("/coupon", { codigo: formData });
      const result = await Swal.fire({
        icon: "success",
        title: "Cupom cadastrado com sucesso!",
        showCloseButton: true,
        confirmButtonColor: "#007900",
        confirmButtonText: "Ver Cupons",
        showConfirmButton: true,
      });
      if (result.isConfirmed) {
        navigate("/meus-cupons/");
      }
    } catch (err) {
      console.error("Erro ao enviar:", err);
    }
  }

  return (
    <div className='flex flex-col gap-6 text-secondary-500  max-w-5xl'>
      <Container secondary className="" >
        <form onSubmit={submitEvent} className="flex flex-col gap-8 md:w-full items-center justify-center w-full">
          <div className="flex flex-col gap-4 w-full">
            {/* <p>Informe abaixo a chave de acesso do seu cupom fiscal</p> */}
            <p className="text-lg md:text-xl w-full md:w-auto -mt-2 text-center font-black text-secondary-500">
              Digite o <span className="text-secondary-300">Pin-code</span>  da sua nota fiscal:
            </p>
            <Input
              name="pincode"
              type="text"
              label="Pincode"
              onInput={(e) => setChaveAcesso(masks["pincode"](e.target.value))}
              value={chaveAcesso}
            />
          </div>

          {isDemoMode && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full rounded-xl border-2 border-dashed border-secondary-300 bg-secondary-50/60 px-4 py-3 text-sm">
              <span className="font-semibold text-secondary-700 text-center sm:text-left">
                Modo Portfólio: gere um Pin-code válido (17 letras) para testar o cadastro.
              </span>
              <button
                type="button"
                onClick={preencherPincodeDemo}
                className="cursor-pointer shrink-0 rounded-lg bg-secondary-500 px-3 py-2 text-xs font-black uppercase text-white transition hover:bg-secondary-600"
              >
                Preencher Pin-code demo
              </button>
            </div>
          )}

          <Button title="" type="submit">CADASTRAR CUPOM</Button>

          {/* <Button
            title="ESCANEAR QR CODE"
            className="lg:hidden"
            onClick={loadQR}
            fill="outline"
          >ESCANEAR QR CODE</Button> */}
          <p><b>*Apenas compras maiores que R$150,00 serão considerados para promoção.</b></p>

        </form>

      </Container>

    </div>
  );
};
