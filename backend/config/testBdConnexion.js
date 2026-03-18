import sequelize from "./orm_config.js";




(async () => {

    try{
    
    await sequelize.authenticate();
    console.log('connnexion a Mysql reussie avec succes  !');
    
    
    }catch(error){
    
        console.log('Imposssile de se conneceter')
    }
    
    
    
    })();
    
    