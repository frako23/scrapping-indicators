import axios from "axios";
import * as cheerio from "cheerio";
import https from "https";

const agent = new https.Agent({ rejectUnauthorized: false });
const URL = { PDVSA: "http://www.pdvsa.com/", BCV: "https://www.bcv.org.ve/" };

/* ----------------------- OBTIENE PRECIO DEL PETRÓLEO ---------------------- */
async function scrapeOilPrice() {
  try {
    const { data } = await axios.get(URL.PDVSA);
    const $ = cheerio.load(data);

    // Extraer el texto dentro del span con clase "icon-right-dir"
    const rawPrice = $(".precio2 .icon-right-dir").text();
    const cleanPrice = rawPrice.trim().replace(/[^0-9.,]/g, "");

    console.log("Precio del petróleo:", cleanPrice);
  } catch (error) {
    console.error("Error al obtener el precio del petróleo:", error.message);
  }
}

/* ------------------------- OBTIENE TASAS DE CAMBIO ------------------------ */
async function scrapeBCVRates() {
  try {
    const { data } = await axios.get(URL.BCV, { httpsAgent: agent });

    const $ = cheerio.load(data);

    const dollarRaw = $("#dolar .centrado strong").text();
    const euroRaw = $("#euro .centrado strong").text();

    const dollar = dollarRaw.trim().replace(/[^0-9.,]/g, "");
    const euro = euroRaw.trim().replace(/[^0-9.,]/g, "");

    console.log("💵 Dólar BCV:", dollar);
    console.log("💶 Euro BCV:", euro);
  } catch (error) {
    console.error("Error al obtener tasas del BCV:", error.message);
  }
}

/* -------------------- OBTIENE RESERVAS INTERNACIONALES -------------------- */
async function scrapeReservasInternacionales() {
  try {
    const { data } = await axios.get(URL.BCV, { httpsAgent: agent });

    const $ = cheerio.load(data);

    const fecha = $(
      ".views-field-field-fecha-reservas-int .date-display-single"
    )
      .text()
      .trim();
    const bcv = $(".views-field-field-reserva-internacional-bcv .field-content")
      .text()
      .trim();
    const fem = $(".views-field-field-reserva-internacional-fem .field-content")
      .text()
      .trim();
    const total = $(
      ".views-field-field-reserva-internacional-tota .field-content"
    )
      .text()
      .trim();

    console.log("📅 Fecha:", fecha);
    console.log("🏦 BCV:", bcv);
    console.log("🏛️ FEM:", fem);
    console.log("💰 Total Reservas Internacionales:", total);
  } catch (error) {
    console.error("Error al obtener reservas internacionales:", error.message);
  }
}

/* ----------------------- OBTIENE VARIACIÓN DEL PIB ----------------------- */
async function scrapePIBVariations() {
  try {
    const { data } = await axios.get(URL.BCV, { httpsAgent: agent });

    const $ = cheerio.load(data);

    const pibQ2 = $(".views-field-field-ind-2-nuevo .field-content span")
      .last()
      .text()
      .trim();
    const pibQ1 = $(".views-field-field-ind-3-nuevo .field-content span")
      .last()
      .text()
      .trim();

    console.log("📊 PIB II Trim (2024 vs 2023):", pibQ2);
    console.log("📊 PIB I Trim (2024 vs 2023):", pibQ1);
  } catch (error) {
    console.error("Error al obtener variaciones del PIB:", error.message);
  }
}

/* ----------------------------- OBTIENE EL INPC ---------------------------- */
async function scrapeINPC() {
  try {
    const { data } = await axios.get(URL.BCV, { httpsAgent: agent });

    const $ = cheerio.load(data);

    const fecha = $(
      ".views-field-field-fecha-del-indicador .date-display-single"
    )
      .text()
      .trim();
    const varMensual = $(".views-field-field-var-porcentual .field-content")
      .text()
      .trim();
    const varAcumulada = $(".views-field-field-var-acumulada .field-content")
      .text()
      .trim();
    const indice = $(".views-field-field-indic .field-content").text().trim();

    console.log("📅 Fecha:", fecha);
    console.log("📈 Variación mensual (%):", varMensual);
    console.log("📊 Variación acumulada (%):", varAcumulada);
    console.log("🔢 INPC:", indice);
  } catch (error) {
    console.error("Error al obtener el INPC:", error.message);
  }
}

scrapeINPC();
scrapePIBVariations();
scrapeOilPrice();
scrapeBCVRates();
scrapeReservasInternacionales();
