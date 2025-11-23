const express = require("express");
const multer = require("multer");
const path = require("path");
const DenunciaController = require("../src/controllers/DenunciaController"); // ajuste o caminho conforme sua estrutura

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });


router.post("/", upload.single("foto_denuncia"), (req, res) => {
  
  req.body.fk_id_usuario = req.session.usuarioId;   
  req.body.fk_id_regiao = req.session.regiaoId;     
  req.body.foto_denuncia = req.file ? `/uploads/${req.file.filename}` : null;

  console.log("Body recebido no backend:", req.body);

  DenunciaController.criar(req, res);
});


router.get("/", (req, res) => DenunciaController.listar(req, res));


router.get("/:id", (req, res) => DenunciaController.buscarPorId(req, res));


router.put("/:id", upload.single("foto_denuncia"), (req, res) => {
  if (req.file) {
    req.body.foto_denuncia = `/uploads/${req.file.filename}`;
  }
  DenunciaController.atualizar(req, res);
});


router.delete("/:id", (req, res) => DenunciaController.excluir(req, res));
router.post("/:id/resposta", DenunciaController.responder);


module.exports = router;
