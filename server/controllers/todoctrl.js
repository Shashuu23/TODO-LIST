const todoModule = require("../model/todo");


const createtodo = async (req, res) => {
    const { message } = req.body;
    if (req.body.message ==="") {
        return res.status(401).json({ errormesssage: "message cannot be empty"});
    }

    //validation: check if message is empty or does not meet the lengh requirements
    if (!message || message.length < 4 || message.length > 20){
        return res
        .status (400)
        .json({ errormesssage: "message must be between 4 and 20 characters."});
    }
    try {
        const addtodo = await todoModule.create({ message });
        res.status(200).json({ success: "created",data: addtodo});
    } catch (error) {
      console.log(error); 
      res.status(500).json({ error: "internal server error"}); 
    }
};

const getalltodo = async (req, res) => {
    try {
        const gettodo = await todoModule.find({});
        res.status(200).json({ data: gettodo});
    } catch (error) {
        console.log(error);
    }
};

// when you see an empty {} object to the find() method, 
// it means that the function is requesting all the documents from the collection.

const deletetodo = async (req, res) => {
    try {
        const deleted = await todoModule.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: "deleted", data: deleted });
    } catch (error) {
        console.log(error);
    }
};
//findbyiddelete(): this is a mongoose method that performs two actions is one step:
// find a document by its id field.
//delete the document from the collection.

//re.params.id refers to the id of the todo item that you want to delet, which is passed in the url. for example, if the route is /delete/:id, req.params.id will
// contain the value of the id.

// A client makes a request to an endpoint like:
// delete /todo/12346abcdf
// where 1234abcdef is the id of the todo item to be deleted

// roye handler:
// the id (12345abcdef) hets assaigned to req.params.id.

//mongoose operation:
//findbyiddelete ( req.params.id) ryns and looks for the document with id:1234abcdef

// deletion outcome:
// if found, the document is deleted and returned to the deleted variable.
// if not found, deleted will be null.



const updatetodo = async (req, res) => {
    try {
        const updatetodo = await todoModule.findByIdAndUpdate(
            req.params.id,
            {
                message: req.body.message,
            },
            {new: true }
        );

        if (updatetodo) {
            res.json({ success: "updated", data: updatetodo});
        } else{
            res.status(400).json({ error: "todo not found"});
        }
    } catch (error) {
        res.status(400).json({ error: error.message});
    }

};

//{ new: true}: this opetion tells mongoose to return the updated document instead of the old one. without { new: true},
// mongoose would return the document as it was before the update.

// this ensures that the newly updated version of the document is returned

module.exports = {
    createtodo,     //if you want to export all the functions. then you have to use brackets.
    getalltodo,
    updatetodo,
    deletetodo,

};
