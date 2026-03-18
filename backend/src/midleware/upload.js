import {mkdir} from "node:fs/promises"
import {existsSync} from "node:fs"
import {extname} from "node:path"
import multer from "multer"
import {Sequelize} from "sequelize"
import FileTypeModel from "../model/fileTypeModel.js";




const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        const model = "users"
        const context = "profile"
        const uploadDir = ["public","uploads",model,context].join('/')
        if (!existsSync(uploadDir)) {
            await mkdir(uploadDir, {recursive: true})
        }

        cb(null, `${uploadDir}/`);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + extname(file.originalname))
    }
});






const fileFilter = async (req, file, cb) => {
    try {
        // 📂 Extraire l'extension du fichier uploadé
        const fileExtension = extname(file.originalname).toLowerCase().replace(".", "")

        // 🔍 Rechercher un `FileType` dont l'extension est dans la liste des extensions en base
        const fileType = await FileTypeModel.findOne({
            where: Sequelize.literal(`JSON_CONTAINS(extensions, '"${fileExtension}"')`)
        });

        if (!fileType) {
            return cb(new Error(`Extension '${fileExtension}' non autorisée`), false);
        }

        // ✅ Associer `fileTypeId` dynamiquement au `req`
        req.fileType = fileType.id;
        cb(null, true);

    } catch (error) {
        cb(error, false);
    }
}





// 📦 Initialiser Multer
const upload = multer({
    storage,
   // fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 📏 Max 5MB
})

export default upload