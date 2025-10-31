import { User } from '../models/user.model.js';

export const getAllUsers = async (req, res) => {
	const users = await User.findAll();
	res.send(users);
};

export const getOneUser = async (req, res) => {
    const {id} = req.params;
    const userById = await User.findByPk(id);
    res.send({message:'user found', user: userById});
};

export const createUser = async (req, res) => {
	const { first_name, last_name, email, birthday, password } = req.body;
	const newUser = await User.create({
		first_name,
		last_name,
		email,
		birthday,
		password
	});
	res.send({ message: 'user created', user: newUser });
};

export const updateUser = async (req, res) => {
    const {id} = req.params;
	const { first_name, last_name, email, birthday } = req.body;
    const newUser = await User.update({first_name, last_name, email, birthday}, {where:{id}, returning:true})
    res.send({message:'user updated', user:newUser[1][0]})
};

export const deleteUser = async (req, res) => {
    const {id} = req.params;
    await User.destroy({where:{id}})
    res.send({message:'user deleted'})
};
