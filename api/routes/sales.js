var express = require('express');
var router = express.Router();

router.post("/", function (request, response) {
    //mostrar perfiles
    console.log("*");
    let db = request.app.locals.db;
    let toInsert = request.body;
    db.collection("sales").insertOne(toInsert, function (err, datos) {
        if (err != undefined) {
            console.log(err);
            request.send({ mensaje: "error: db no cargada" });
        } else {
            // console.log(datos);
            console.log("pedido mostrados");
            response.send({
                mensaje: "Pedido registrado correctamente",
            });
        }
    });
});

module.exports = router;
