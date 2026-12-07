/* URL /exec do Google Apps Script da planilha "Leads Akoma".
   Preencha quando o script for publicado. Vazia = nada é enviado por aqui (só aviso no console).
   Este repositório não tem servidor. O bloqueio de e-mail pessoal e temporário
   roda no navegador, em assets/js/email-corporativo.js, antes deste envio. */
const LEADS_ENDPOINT = "";

/* RD Station Marketing: envio de conversão com o token PÚBLICO da conta
   (feito para uso no front-end, aparece no código da página por definição).
   Testado em 07/12/2026: o endpoint da API 2.0
   (POST https://api.rd.services/platform/conversions?api_key=...) recusa este token
   com HTTP 401 "Unauthorized api_key", porque ele espera uma chave de API gerada
   num App da App Store. O token público funciona na API 1.3:
   POST https://www.rdstation.com.br/api/1.3/conversions
   { "token_rdstation": "...", "identificador": "...", "email": "...", "nome": "...", "tags": [...] }
   Resposta de sucesso: {"result":"success","msg":"Lead conversion saved."}
   Com RD_PUBLIC_TOKEN vazio, o envio ao RD fica desligado. */
const RD_CONVERSIONS_URL = "https://www.rdstation.com.br/api/1.3/conversions";
const RD_PUBLIC_TOKEN = "e30cc2e62a8e8f9d78e00236b08cc9c5";
const RD_CONVERSION_IDENTIFIER = "ebook-tendencias-2027";

/* Meta Pixel (Pixel AkomaLab). O código base fica no <head> da página. */
const META_PIXEL_ID = "1980885982625175";
