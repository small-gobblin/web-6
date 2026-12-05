const isVrPersonDataValid = require("../validators/isVrPersonDataValid");

const {
  getVrPersonDataModel,
  postVrPersonDataModel,
} = require("../model/files/vrPersonDataModel");

const getVrPersonData = (req, res, next) => {
  try {
    const data = getVrPersonDataModel();

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

const postVrPersonData = (req, res, next) => {
  try {
    const data = req.body;

   
    isVrPersonDataValid(data);

    
    postVrPersonDataModel(JSON.stringify(data));
    res.status(200).json({
      message: "Данные успешно обновлены",
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

module.exports = { getVrPersonData, postVrPersonData };