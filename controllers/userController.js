import db from "../config/db.js";

export const getUsers = (req, res, next) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return next(err);
    res.json(result);
  });
};

export const createUser = (req, res, next) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return next(err);
      res.json({ message: "User Created" });
    }
  );
};

export const updateUser = (req, res, next) => {
  const { id } = req.params;
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, id],
    (err) => {
      if (err) return next(err);
      res.json({ message: "User Updated" });
    }
  );
};

export const deleteUser = (req, res, next) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE id=?", [id], (err) => {
    if (err) return next(err);
    res.json({ message: "User Deleted" });
  });
};
