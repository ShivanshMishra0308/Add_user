import {User} from '../module/user.js';

export const getAllUsers = async (req, res) => {
    const data = await User.find({});
    res.render('index', {users: data});
}

export const RenderNewUser = async (req, res) => {
   res.render('new');
};

export const createUser = async (req, res) => {
    const {name, email, age, address} = req.body;
    await User.create({name, email, age, address});
    res.redirect('/users');
}

export const showUser = async (req, res) => {
    const id = req.params.id;
    const data = await User.findById(id);
    res.render('show', {user: data});
}

export const renderUpdateUser = async (req , res) => {
    let id = req.params.id;
    let data = await User.findById(id);
    res.render('edit', {user: data});
}

export const updateUser = async (req , res) => {
    let id = req.params.id;
    const {_id,name, email, age, address} = req.body;
    await User.findByIdAndUpdate(
        id, 
        {_id,name, email, age, address},
        {new: true , runValidators: true}
    );
    res.redirect('/users');
}

export const destroy = async (req , res) => {
    let {id} = req.params;
    await User.findByIdAndDelete(id);
    res.redirect('/users')
}

export const search = async (req, res) => {
    const { searchQuery } = req.query;

    if (!searchQuery) {
        return res.redirect('/users'); 
    }

    const users = await User.find({
        name: {
            $regex: searchQuery,
            $options: "i"
        }
    });

    res.render('index', { users });
};