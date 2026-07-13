import Category from "../models/Category.js";

export const createCategory = async (req, res) => {
    try{
        const { name } = req.body;

        const category = new Category({
            name
        });

        await category.save();

        return res.status(201).json({
            message: "Category Created",
            data: category
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const getCategory = async (req , res) => {
    try {
        const category = await Category.find();

        return res.status(200).json({
            message: "Successfully Found",
            data: category
        })
    } catch (error) {
        return res.status(500).json({
            message: "Not found!"
        });
    }
};