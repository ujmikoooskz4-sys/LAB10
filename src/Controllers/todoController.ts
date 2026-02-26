import { Request, Response } from "express";
import { todoItems, addTodo, deleteTodo } from "../data/seed";

export function showTodos(req: Request, res: Response) {
  res.render("list", {
    listTitle: "Today",
    items: todoItems,
    username: req.session.username,
  });
}

export function addItem(req: Request, res: Response) {
  const name = (req.body.newItem ?? "").toString().trim();

  if (name) {
    addTodo(name);
  }

  res.redirect("/todos");
}

export function deleteItem(req: Request, res: Response) {
  const id = Number(req.body.checkbox);

  if (!Number.isNaN(id)) {
    deleteTodo(id);
  }

  res.redirect("/todos");
}