const express = require("express");
const router = express.Router();

//import prisma
const prisma = require("../lib/prisma");

//get all categeories
router.get("/all", async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany();

    return res.status(200).json({
      message: "categories fetched successfully",
      categories,
    });
  } catch (error) {
    next(error);
  }
});

//get one category
router.get("/:categoryId", async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const category = await prisma.category.findFirst({
      where: {
        id: Number(categoryId),
      },
    });

    if (!category) {
      return res.status(400).json({
        message: "category not found",
      });
    }

    return res.status(200).json({
      message: "category fetched successfully",
      category,
    });
  } catch (error) {
    next(error);
  }
});

//create category
router.post("/create", async (req, res, next) => {
  try {
    const { categoryName } = req.body;

    const category = await prisma.category.create({
      data: {
        name: categoryName,
      },
    });

    if (!category) {
      return res.status(400).json({
        message: "category not created",
      });
    }

    return res.status(200).json({
      message: "category created successfully",
    });
  } catch (error) {
    next(error);
  }
});

//delete a category
router.delete("/delete", async (req, res, next) => {
 try {
  const { categoryId } = req.body;

  const category = await prisma.category.delete({
    where: {
      id: Number(categoryId),
    },
  });

  if (!category) {
    return res.status(400).json({
      message: "category not deleted",
    });
  }

  return res.status(200).json({
    message: "category deleted successfully",
  });
 } catch (error) {
  next(error);
 }
});

//update a category
router.put("/update", async (req, res, next) => {
  try {
    const { categoryId, categoryName } = req.body;

    const category = await prisma.category.update({
      where: {
        id: Number(categoryId),
      },
      data: {
        name: categoryName,
      },
    });

    if (!category) {
      return res.status(400).json({
        message: "category not updated",
      });
    }

    return res.status(200).json({
      message: "category updated successfully",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
