const userDatabase = require('../models/dataModels')

const getWorldData = async () => {
    try 
    {
        const world = await userDatabase.find()
        return world
    }
    catch (error)
    {
        throw error
    }
}
module.exports = {
    getWorldData
}
