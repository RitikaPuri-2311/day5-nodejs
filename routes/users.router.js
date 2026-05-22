






const express =
  require("express");

const router =
  express.Router();

let users = [

  {
    id: "1",
    name: "Ritika",
    email: "ritika@gmail.com",
    role: "admin",
  },

  {
    id: "2",
    name: "Aman",
    email: "aman@gmail.com",
    role: "user",
  },
];

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: Users fetched successfully
 */

// GET ALL USERS

router.get("/", (req, res) => {

  res.status(200).json(users);
});

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 * 
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 * 
 *         schema:
 *           type: string
 * 
 *     responses:
 *       200:
 *         description: User fetched successfully
 * 
 *       404:
 *         description: User not found
 */


// GET USER BY ID

router.get("/:id", (req, res) => {

  const user = users.find(
    (u) => u.id === req.params.id
  );

  if (!user) {

    return res.status(404).json({

      error: "User not found",
    });
  }

  res.status(200).json(user);
});

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create user
 * 
 *     requestBody:
 *       required: true
 * 
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 * 
 *     responses:
 *       201:
 *         description: User created successfully
 */

// CREATE USER

router.post("/", (req, res) => {

  const newUser = {

    id:
      String(users.length + 1),

    ...req.body,
  };

  users.push(newUser);

  res.status(201).json(newUser);
});


// UPDATE USER

router.put("/:id", (req, res) => {

  const user = users.find(
    (u) => u.id === req.params.id
  );

  if (!user) {

    return res.status(404).json({

      error: "User not found",
    });
  }

  user.name =
    req.body.name || user.name;

  user.email =
    req.body.email || user.email;

  user.role =
    req.body.role || user.role;

  res.status(200).json(user);
});


// DELETE USER

router.delete("/:id", (req, res) => {

  const userIndex = users.findIndex(
    (u) => u.id === req.params.id
  );

  if (userIndex === -1) {

    return res.status(404).json({

      error: "User not found",
    });
  }

  users.splice(userIndex, 1);

  res.status(200).json({

    message:
      "User deleted successfully",
  });
});

module.exports = router;