import { connect } from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const mongoConnect = async () => {
  try {
    console.log("Conectando ao mongo....");
    //primeiro parametro e a url de conexão
    //Segundo: opções especificas
    await connect(process.env.MONGO_URL as string);
    console.log("Mongo db conectado com sucesso");
  } catch (err) {
    console.log("Erro Conexão MongoDB:", err);
  }
};
