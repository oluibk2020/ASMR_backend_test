const express = require("express");
const router = express.Router();

//import prisma
const prisma = require("../lib/prisma");

//get auth middleware
const authProtect = require("../middleware/auth");
const authAdmin = require("../middleware/authAdmin");

//create a project
router.post("/create", authProtect, async (req, res, next) => {
  try {
    const { title, description, price } = req.body;
    const { sub, email } = req.user;

    console.log(title, description, price, sub);

    //create a project on database
    const project = await prisma.project.create({
      data: {
        title: title,
        description: description,
        price: price,
        user: {
          connect: {
            id: Number(sub),
          },
        },
      },
    });

    if (!project) {
      return res.status(400).json({
        message: "project not created",
      });
    }

    //send back response
    return res.status(200).json({
      message: "project created successfully",
    });
  } catch (error) {
    next(error);
  }
});

//get all projects for a user
router.get("/all", authProtect, async (req, res, next) => {
  try {
    const { sub } = req.user;
    const projects = await prisma.project.findMany({
      where: {
        userId: Number(sub),
      },
    });

    if (!projects) {
      return res.status(400).json({
        message: "no projects found",
      });
    }

    return res.status(200).json({
      message: "projects fetched successfully",
      projects,
    });
  } catch (error) {
    next(error);
  }
});

//get all projects - admin only
router.get("/admin/all", [authProtect, authAdmin], async (req, res, next) => {
try {
  
  const projects = await prisma.project.findMany({});
  if (!projects) {
    return res.status(400).json({
      message: "no projects found",
    });
  }

  return res.status(200).json({
    message: "projects fetched successfully",
    projects,
  });
} catch (error) {
  next(error);
}
})

//update a project
router.put(
  "/update/:projectId",
  [authProtect, authAdmin],
  async (req, res, next) => {
    try {
      const { status } = req.body;
      const { projectId } = req.params;

      const project = await prisma.project.findFirst({
        where: {
          id: Number(projectId)
        },
      });

      if (!project) {
        return res.status(400).json({
          message: "project not found",
        });
      }

      const updatedproject = await prisma.project.update({
        where: {
          id: Number(projectId),
        },
        data: {
          status: status,
        },
      });

      if (!updatedproject) {
        return res.status(400).json({
          message: "project not updated",
        });
      }

      return res.status(203).json({
        message: "project updated successfully",
        updatedproject,
      });
    } catch (error) {
      next(error);
    }
  }
);

//get a single project by id
router.get("/:projectId", authProtect, async (req, res, next) => {
  try {
    const { projectId } = req.params;

    const project = await prisma.project.findFirst({
      where: {
        id: Number(projectId),
      },
      include: {
        user: {
          select: {
            email: true,
            profile: {
              select: {
                fullName: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      return res.status(400).json({
        message: "project not found",
      });
    }

    return res.status(200).json({
      message: "project fetched successfully",
      project,
    });
  } catch (error) {
    next(error);
  }
})

module.exports = router;
