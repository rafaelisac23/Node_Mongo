import { Request, Response } from "express";
import User from "../models/User";

export const nome = (req: Request, res: Response) => {
  let nome: string = req.query.nome as string;
  let idade: string = req.query.idade as string;

  res.render("pages/nome", {
    nome,
    idade,
  });
};

export const idadeForm = (req: Request, res: Response) => {
  res.render("pages/idade");
};

export const idadeAction = (req: Request, res: Response) => {
  let mostrarIdade: boolean = false;
  let idade: number = 0;

  if (req.body.ano) {
    let anoNascimento: number = parseInt(req.body.ano as string);
    let anoAtual: number = new Date().getFullYear();
    idade = anoAtual - anoNascimento;
    mostrarIdade = true;
  }

  res.render("pages/idade", {
    idade,
    mostrarIdade,
  });
};

export const addUserAction = async (req: Request, res: Response) => {
  try {
    const { firstName, midName, email, age, interests } = req.body;

    let interestsData = [];

    if (interests && interests !== "") {
      interestsData = interests.split(",");
    } else {
      interestsData = [];
    }

    let newUser = await User.create({
      name: { firstName: firstName, midName: midName },
      email: email,
      age: age,
      interests: interestsData,
    });

    res.json({ result: newUser });
  } catch (err) {
    console.log("Error:", err);
  }
};

export const incrementAgeAction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let user = await User.findById(id);
    if (!user) {
      return res
        .status(404)
        .json({ error: "Falha ao encontrar o id desse usuário" });
    }

    let age = user.age + 1;

    user.age = age;
    await user.save();

    res.redirect("/");
  } catch (err) {
    if (err instanceof Error) {
      res.status(400).json({ error: err.message });
    } else {
      res.status(500).json({ error: "Erro inesperado" });
    }
  }
};
