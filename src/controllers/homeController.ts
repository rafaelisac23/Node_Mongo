// import { Request, Response } from "express";

// import { Product } from "../models/Product";
// import User from "../models/User";

// export const home = async (req: Request, res: Response) => {
//   //inserindo usuario2
//   let newUser = new User();

//   newUser.name = { firstName: "Andre", midName: "Soares" };
//   newUser.email = "andre@hotmail.com";
//   newUser.age = 35;
//   newUser.interests = ["programação", "skate"];

//   let result = await newUser.save();
//   console.log("NewUser : ", result);

//   //inserindo dados
//   // let newUser = await User.create({
//   //   name: { firstName: "Monaliza", midName: "Fernandes" },
//   //   email: "mona@paris.org",
//   //   age: 200,
//   //   interests: ["arte", "pizza"],
//   // });

//   // console.log("NewUser : ", newUser);

//   //Pegar dados com o mongo

//   // let usuarios = await User.find({
//   //   age: { $gte: 18, $lt: 60 },
//   // });

//   //filtros
//   // let usuarios = await User.find({
//   //   age: { $gt: 18 },
//   // }).sort({ "name.firstName": 1, age: -1 });

//   //paginação

//   let usuarios = await User.find({
//     age: { $gt: 18 },
//   })
//     .skip(2)
//     .limit(2);

//   /*
//   gt=greater than
//   gte = greather than or equal
//   lt = lower than
//   lte = lower than or equal
//    */

//   // console.log("Usuarios aqui:", usuarios);

//   let age: number = 90;
//   let showOld: boolean = false;

//   if (age > 50) {
//     showOld = true;
//   }

//   let list = Product.getAll();
//   let expensiveList = Product.getFromPriceAfter(12);

//   res.render("pages/home", {
//     name: "Bonieky",
//     lastName: "Lacerda",
//     showOld,
//     products: list,
//     expensives: expensiveList,
//     frasesDoDia: [],
//   });
// };

/*Exercicio */

import { Request, Response } from "express";

import User from "../models/User";

export const home = async (req: Request, res: Response) => {
  //atualizando varios de uma vez
  //primeiro parametro - condições que quer achar para alterar
  //segundo parametro - o valor q ao campo que voce quer alterar
  // await User.updateMany({ age: { $lte: 18 } }, { age: 18 });

  //alterar apenas 1 usuario
  //await User.updateOne({ email: "paulo@hotmail.com" }, { age: 46 });

  // let paulo = await User.findOne({ email: "paulo@hotmail.com" });

  // if (paulo) {
  //   paulo.name.midName = "Silva";
  //   paulo.age = 47;
  //   await paulo.save();
  // }

  // let user = await User.findOneAndUpdate();

  //remover
  //await User.findOneAndDelete({ email: "mona@paris.org" });

  //quando tem o usuario em mãos
  let paulo = await User.findOne({ email: "paulo@hotmail.com" });

  if (paulo) {
    await paulo.deleteOne();
  }

  let users = await User.find().sort({ "name.firstName": 1 });

  res.render("pages/home", { users });
};
