import Category from "../models/Category.js";
import Task from "../models/Task.js";


export const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            categoryId,
            status,
            dueDate
        } = req.body;

        const category = await Category.findById(categoryId);

        if (!category) {
            return res.status(404).json({
                message : "Category not found!"
            });
        }

        const task = new Task({
            title,
            description,
            categoryId,
            status,
            dueDate
        });

        await task.save();

        return res.status(200).json({
            message: "Task has been created",
            data : task
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


export const getTasks = async (req, res) => {
    try {
        const {
            status,
            categoryId,
            page = 1,
            pageSize = 10
        } = req.query;

        const filter = {
            isDeleted: false
        };

        if (status) {
            filter.status = status;
        }

        if (categoryId) {
            filter.categoryId = categoryId;
        }

        const tasks = await Task.find(filter)
        .populate("categoryId", "name")
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize));

        return res.status(200).json({
            message: "Get Task Successfully",
            data: tasks
        })



    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}


export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id)
            .populate("categoryId", "name");

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task retrieved successfully",
            data: task
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            categoryId,
            status,
            dueDate
        } = req.body;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const category = await Category.findById(categoryId);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        task.title = title;
        task.description = description;
        task.categoryId = categoryId;
        task.status = status;
        task.dueDate = dueDate;
        task.updatedAt = new Date();

        await task.save();

        return res.status(200).json({
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.status = status;
        task.updatedAt = new Date();

        await task.save();

        return res.status(200).json({
            message: "Task status updated successfully",
            data: task
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.isDeleted = true;

        await task.save();

        return res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};